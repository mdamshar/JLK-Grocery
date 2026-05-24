"""Views for coupons app."""

from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from django.db import transaction

from .models import Coupon, CouponUsage
from .serializers import CouponSerializer, CouponUsageSerializer


class CouponViewSet(viewsets.ReadOnlyModelViewSet):
    """Coupon management viewset."""
    
    queryset = Coupon.objects.filter(is_active=True)
    serializer_class = CouponSerializer
    permission_classes = [AllowAny]
    
    @action(detail=False, methods=['post'], permission_classes=[IsAuthenticated])
    def validate_coupon(self, request):
        """Validate and apply coupon code."""
        code = request.data.get('code', '').upper()
        amount = request.data.get('amount')
        
        if not code or amount is None:
            return Response(
                {'detail': 'code and amount are required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        try:
            amount = float(amount)
        except (ValueError, TypeError):
            return Response(
                {'detail': 'Invalid amount'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        try:
            coupon = Coupon.objects.get(code=code)
        except Coupon.DoesNotExist:
            return Response(
                {'detail': 'Invalid coupon code'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        if not coupon.can_be_used():
            return Response(
                {'detail': 'Coupon is not valid or has expired'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        if amount < coupon.min_order_amount:
            return Response({
                'detail': f'Minimum order amount {coupon.min_order_amount} required',
                'min_order_amount': coupon.min_order_amount
            }, status=status.HTTP_400_BAD_REQUEST)
        
        # Check user usage limit
        usage = CouponUsage.objects.filter(coupon=coupon, user=request.user).first()
        if usage and usage.times_used >= coupon.usage_per_customer:
            return Response(
                {'detail': 'You have already used this coupon maximum times'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        discount_amount = coupon.calculate_discount(amount)
        final_amount = amount - discount_amount
        
        return Response({
            'code': coupon.code,
            'original_amount': amount,
            'discount_amount': discount_amount,
            'final_amount': final_amount,
            'coupon_type': coupon.coupon_type,
            'description': coupon.description,
        })
    
    @action(detail=False, methods=['get'])
    def active_coupons(self, request):
        """Get all active coupons."""
        coupons = self.get_queryset()
        serializer = self.get_serializer(coupons, many=True)
        return Response(serializer.data)
