"""Serializers for coupons app."""

from rest_framework import serializers
from .models import Coupon, CouponUsage


class CouponSerializer(serializers.ModelSerializer):
    """Serializer for Coupon model."""
    
    coupon_type_display = serializers.CharField(source='get_coupon_type_display', read_only=True)
    is_valid_now = serializers.SerializerMethodField()
    can_be_used = serializers.SerializerMethodField()
    
    class Meta:
        model = Coupon
        fields = [
            'id', 'code', 'coupon_type', 'coupon_type_display', 'discount_value',
            'max_discount', 'min_order_amount', 'start_date', 'end_date',
            'usage_limit', 'times_used', 'is_active', 'description',
            'is_valid_now', 'can_be_used'
        ]
        read_only_fields = ['id', 'times_used', 'is_valid_now', 'can_be_used']
    
    def get_is_valid_now(self, obj):
        return obj.is_valid()
    
    def get_can_be_used(self, obj):
        return obj.can_be_used()


class CouponUsageSerializer(serializers.ModelSerializer):
    """Serializer for CouponUsage model."""
    
    coupon_code = serializers.CharField(source='coupon.code', read_only=True)
    
    class Meta:
        model = CouponUsage
        fields = ['id', 'coupon_code', 'times_used', 'used_at']
        read_only_fields = fields
