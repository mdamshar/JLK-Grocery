"""Analytics app serializers."""

from rest_framework import serializers


class SalesAnalyticsSerializer(serializers.Serializer):
    """Serializer for sales analytics."""
    
    total_sales = serializers.DecimalField(max_digits=10, decimal_places=2)
    total_orders = serializers.IntegerField()
    average_order_value = serializers.DecimalField(max_digits=10, decimal_places=2)
    total_revenue = serializers.DecimalField(max_digits=10, decimal_places=2)


class ProductAnalyticsSerializer(serializers.Serializer):
    """Serializer for product analytics."""
    
    product_name = serializers.CharField()
    total_sold = serializers.IntegerField()
    revenue = serializers.DecimalField(max_digits=10, decimal_places=2)
    rating = serializers.DecimalField(max_digits=3, decimal_places=2)


class UserAnalyticsSerializer(serializers.Serializer):
    """Serializer for user analytics."""
    
    total_users = serializers.IntegerField()
    active_users = serializers.IntegerField()
    new_users = serializers.IntegerField()
    returning_customers = serializers.IntegerField()


class OrderAnalyticsSerializer(serializers.Serializer):
    """Serializer for order analytics."""
    
    total_orders = serializers.IntegerField()
    completed_orders = serializers.IntegerField()
    cancelled_orders = serializers.IntegerField()
    average_order_value = serializers.DecimalField(max_digits=10, decimal_places=2)
