"""Views for orders app."""

from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db import transaction
from django.utils import timezone

from .models import Order, OrderItem, OrderStatusHistory
from .serializers import OrderListSerializer, OrderDetailSerializer
from core.permissions import CanManageOrders


class OrderViewSet(viewsets.ModelViewSet):
    """Order management viewset."""
    
    serializer_class = OrderListSerializer
    permission_classes = [IsAuthenticated, CanManageOrders]
    
    def get_serializer_class(self):
        if self.action == 'retrieve':
            return OrderDetailSerializer
        return OrderListSerializer
    
    def get_queryset(self):
        """Return orders for current user or all if admin."""
        if self.request.user.is_staff:
            return Order.objects.all()
        return Order.objects.filter(user=self.request.user)
    
    def list(self, request, *args, **kwargs):
        """List orders with optional filters."""
        queryset = self.get_queryset()
        
        status_filter = request.query_params.get('status')
        if status_filter:
            queryset = queryset.filter(status=status_filter)
        
        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)
    
    @action(detail=True, methods=['post'])
    def cancel(self, request, pk=None):
        """Cancel an order."""
        order = self.get_object()
        
        if order.status in ['shipped', 'delivered', 'cancelled']:
            return Response(
                {'detail': f'Cannot cancel order with status {order.status}'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        with transaction.atomic():
            # Restore product stock
            for item in order.items.all():
                if item.product:
                    item.product.stock_quantity += item.quantity
                    item.product.save(update_fields=['stock_quantity'])
            
            order.status = 'cancelled'
            order.cancelled_at = timezone.now()
            order.payment_status = 'refunded'
            order.save()
            
            OrderStatusHistory.objects.create(
                order=order,
                from_status=order.status,
                to_status='cancelled',
                changed_by=request.user,
                reason=request.data.get('reason', '')
            )
        
        return Response(
            OrderDetailSerializer(order).data,
            status=status.HTTP_200_OK
        )
    
    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def mark_received(self, request, pk=None):
        """Mark order as received by customer."""
        order = self.get_object()
        
        if order.status != 'shipped':
            return Response(
                {'detail': 'Only shipped orders can be marked as received'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        order.status = 'delivered'
        order.delivered_at = timezone.now()
        order.save()
        
        return Response(
            OrderDetailSerializer(order).data,
            status=status.HTTP_200_OK
        )
    
    @action(detail=False, methods=['get'])
    def my_orders(self, request):
        """Get current user's orders."""
        orders = self.get_queryset().filter(user=request.user)
        serializer = self.get_serializer(orders, many=True)
        return Response(serializer.data)
