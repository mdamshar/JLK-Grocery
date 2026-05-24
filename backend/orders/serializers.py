"""Serializers for orders app."""

from rest_framework import serializers
from .models import Order, OrderItem, OrderAddress, OrderStatusHistory
from products.serializers import ProductListSerializer


class OrderItemSerializer(serializers.ModelSerializer):
    """Serializer for OrderItem model."""
    
    product = ProductListSerializer(read_only=True)
    product_id = serializers.IntegerField(write_only=True)
    
    class Meta:
        model = OrderItem
        fields = ['id', 'product', 'product_id', 'quantity', 'unit_price', 'discount_percent', 'item_total']


class OrderAddressSerializer(serializers.ModelSerializer):
    """Serializer for OrderAddress model."""
    
    class Meta:
        model = OrderAddress
        fields = ['street_address', 'city', 'state', 'country', 'postal_code']


class OrderStatusHistorySerializer(serializers.ModelSerializer):
    """Serializer for OrderStatusHistory model."""
    
    changed_by_name = serializers.CharField(source='changed_by.get_full_name', read_only=True)
    
    class Meta:
        model = OrderStatusHistory
        fields = ['from_status', 'to_status', 'changed_by_name', 'reason', 'created_at']


class OrderListSerializer(serializers.ModelSerializer):
    """Serializer for order list view."""
    
    items_count = serializers.SerializerMethodField()
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    
    class Meta:
        model = Order
        fields = [
            'id', 'order_number', 'status', 'status_display', 'total_amount',
            'items_count', 'created_at', 'updated_at'
        ]
    
    def get_items_count(self, obj):
        return obj.items.count()


class OrderDetailSerializer(serializers.ModelSerializer):
    """Serializer for order detail view."""
    
    items = OrderItemSerializer(many=True, read_only=True)
    address = OrderAddressSerializer(read_only=True)
    status_history = OrderStatusHistorySerializer(many=True, read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    payment_status_display = serializers.CharField(source='get_payment_status_display', read_only=True)
    
    class Meta:
        model = Order
        fields = [
            'id', 'order_number', 'status', 'status_display', 'payment_status',
            'payment_status_display', 'created_at', 'updated_at', 'confirmed_at',
            'shipped_at', 'delivered_at', 'cancelled_at', 'delivery_address',
            'recipient_name', 'recipient_phone', 'recipient_email', 'subtotal',
            'tax_amount', 'shipping_charge', 'discount_amount', 'total_amount',
            'notes', 'coupon_code', 'tracking_number', 'items', 'address',
            'status_history'
        ]
        read_only_fields = fields
