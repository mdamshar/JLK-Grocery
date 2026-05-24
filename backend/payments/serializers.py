"""Serializers for payments app."""

from rest_framework import serializers
from .models import Payment, Refund


class PaymentSerializer(serializers.ModelSerializer):
    """Serializer for Payment model."""
    
    payment_method_display = serializers.CharField(source='get_payment_method_display', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    
    class Meta:
        model = Payment
        fields = [
            'id', 'order', 'amount', 'payment_method', 'payment_method_display',
            'status', 'status_display', 'transaction_id', 'reference_id',
            'created_at', 'completed_at'
        ]
        read_only_fields = ['id', 'created_at', 'completed_at']


class RefundSerializer(serializers.ModelSerializer):
    """Serializer for Refund model."""
    
    reason_display = serializers.CharField(source='get_reason_display', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    payment_info = PaymentSerializer(source='payment', read_only=True)
    
    class Meta:
        model = Refund
        fields = [
            'id', 'payment_info', 'amount', 'reason', 'reason_display',
            'description', 'status', 'status_display', 'gateway_refund_id',
            'created_at', 'processed_at'
        ]
        read_only_fields = ['id', 'gateway_refund_id', 'created_at', 'processed_at']
