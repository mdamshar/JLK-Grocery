"""Admin configuration for payments app."""

from django.contrib import admin
from .models import Payment, Refund


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    """Admin interface for Payment model."""
    
    list_display = ('transaction_id', 'order', 'user', 'amount', 'payment_method', 'status', 'created_at')
    list_filter = ('payment_method', 'status', 'created_at')
    search_fields = ('transaction_id', 'reference_id', 'user__email', 'order__order_number')
    readonly_fields = ('transaction_id', 'created_at', 'updated_at', 'completed_at', 'gateway_response')
    fieldsets = (
        ('Payment Information', {
            'fields': ('order', 'user', 'amount', 'payment_method', 'status')
        }),
        ('Transaction Details', {
            'fields': ('transaction_id', 'reference_id', 'gateway_response')
        }),
        ('Error Information', {
            'fields': ('error_message',),
            'classes': ('collapse',)
        }),
        ('Dates', {
            'fields': ('created_at', 'updated_at', 'completed_at'),
            'classes': ('collapse',)
        }),
    )
    date_hierarchy = 'created_at'


@admin.register(Refund)
class RefundAdmin(admin.ModelAdmin):
    """Admin interface for Refund model."""
    
    list_display = ('payment', 'user', 'amount', 'reason', 'status', 'created_at')
    list_filter = ('reason', 'status', 'created_at')
    search_fields = ('payment__transaction_id', 'user__email', 'description')
    readonly_fields = ('created_at', 'processed_at')
    fieldsets = (
        ('Refund Information', {
            'fields': ('payment', 'user', 'amount', 'reason', 'description')
        }),
        ('Status', {
            'fields': ('status', 'gateway_refund_id')
        }),
        ('Dates', {
            'fields': ('created_at', 'processed_at'),
            'classes': ('collapse',)
        }),
    )
    date_hierarchy = 'created_at'
