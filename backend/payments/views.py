"""Views for payments app."""

from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.conf import settings
from django.db import transaction
from django.utils import timezone

from .models import Payment, Refund
from .serializers import PaymentSerializer, RefundSerializer
from orders.models import Order
from core.permissions import CanManageOrders


class PaymentViewSet(viewsets.ModelViewSet):
    """Payment management viewset."""
    
    serializer_class = PaymentSerializer
    permission_classes = [IsAuthenticated, CanManageOrders]
    http_method_names = ['get', 'post']
    
    def get_queryset(self):
        """Return payments for current user or all if admin."""
        if self.request.user.is_staff:
            return Payment.objects.all()
        return Payment.objects.filter(user=self.request.user)
    
    @action(detail=False, methods=['post'])
    def initiate_razorpay(self, request):
        """Initiate Razorpay payment."""
        order_id = request.data.get('order_id')
        
        try:
            order = Order.objects.get(id=order_id, user=request.user)
        except Order.DoesNotExist:
            return Response(
                {'detail': 'Order not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        if Payment.objects.filter(order=order, status__in=['pending', 'processing']).exists():
            return Response(
                {'detail': 'Payment already in progress for this order'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Create payment record
        try:
            import razorpay
            client = razorpay.Client(
                auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_SECRET_KEY)
            )
            
            # Create Razorpay order
            razorpay_order = client.order.create({
                'amount': int(order.total_amount * 100),
                'currency': 'INR',
                'receipt': order.order_number,
            })
            
            payment = Payment.objects.create(
                order=order,
                user=request.user,
                amount=order.total_amount,
                payment_method='razorpay',
                status='pending',
                transaction_id=razorpay_order['id'],
                gateway_response=razorpay_order
            )
            
            return Response({
                'payment_id': payment.id,
                'razorpay_order_id': razorpay_order['id'],
                'razorpay_key': settings.RAZORPAY_KEY_ID,
                'amount': int(order.total_amount * 100),
            })
        except Exception as e:
            return Response(
                {'detail': f'Payment initiation failed: {str(e)}'},
                status=status.HTTP_400_BAD_REQUEST
            )
    
    @action(detail=False, methods=['post'])
    def verify_razorpay(self, request):
        """Verify Razorpay payment."""
        payment_id = request.data.get('payment_id')
        razorpay_payment_id = request.data.get('razorpay_payment_id')
        razorpay_signature = request.data.get('razorpay_signature')
        
        try:
            payment = Payment.objects.get(id=payment_id, user=request.user)
        except Payment.DoesNotExist:
            return Response(
                {'detail': 'Payment not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        try:
            import razorpay
            client = razorpay.Client(
                auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_SECRET_KEY)
            )
            
            # Verify signature
            client.utility.verify_payment_signature({
                'razorpay_order_id': payment.transaction_id,
                'razorpay_payment_id': razorpay_payment_id,
                'razorpay_signature': razorpay_signature
            })
            
            with transaction.atomic():
                payment.status = 'completed'
                payment.reference_id = razorpay_payment_id
                payment.completed_at = timezone.now()
                payment.save()
                
                order = payment.order
                order.payment_status = 'completed'
                order.status = 'confirmed'
                order.confirmed_at = timezone.now()
                order.save()
            
            serializer = self.get_serializer(payment)
            return Response(serializer.data)
        
        except Exception as e:
            payment.status = 'failed'
            payment.error_message = str(e)
            payment.save()
            
            return Response(
                {'detail': f'Payment verification failed: {str(e)}'},
                status=status.HTTP_400_BAD_REQUEST
            )
    
    @action(detail=False, methods=['post'])
    def create_refund(self, request):
        """Create refund for payment."""
        payment_id = request.data.get('payment_id')
        reason = request.data.get('reason')
        description = request.data.get('description', '')
        
        try:
            payment = Payment.objects.get(id=payment_id)
        except Payment.DoesNotExist:
            return Response(
                {'detail': 'Payment not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        if payment.status != 'completed':
            return Response(
                {'detail': 'Can only refund completed payments'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        if Refund.objects.filter(payment=payment).exists():
            return Response(
                {'detail': 'Refund already exists for this payment'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        refund = Refund.objects.create(
            payment=payment,
            user=request.user,
            amount=payment.amount,
            reason=reason,
            description=description,
            status='pending'
        )
        
        serializer = RefundSerializer(refund)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
