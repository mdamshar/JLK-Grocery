"""Serializers for notifications app."""

from rest_framework import serializers
from .models import Notification, EmailTemplate


class NotificationSerializer(serializers.ModelSerializer):
    """Serializer for Notification model."""
    
    notification_type_display = serializers.CharField(source='get_notification_type_display', read_only=True)
    order_number = serializers.CharField(source='related_order.order_number', read_only=True, allow_null=True)
    product_name = serializers.CharField(source='related_product.name', read_only=True, allow_null=True)
    
    class Meta:
        model = Notification
        fields = [
            'id', 'notification_type', 'notification_type_display', 'title', 'message',
            'order_number', 'product_name', 'is_read', 'image_url', 'action_url',
            'created_at', 'read_at'
        ]
        read_only_fields = ['id', 'created_at', 'read_at']


class EmailTemplateSerializer(serializers.ModelSerializer):
    """Serializer for EmailTemplate model."""
    
    template_type_display = serializers.CharField(source='get_template_type_display', read_only=True)
    
    class Meta:
        model = EmailTemplate
        fields = [
            'id', 'name', 'template_type', 'template_type_display', 'subject',
            'body', 'is_active', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']
