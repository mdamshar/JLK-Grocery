"""Admin configuration for orders app."""

from django.contrib import admin
from .models import Order, OrderItem, OrderAddress, OrderStatusHistory


class OrderItemInline(admin.TabularInline):
    """Inline admin for order items."""
    model = OrderItem
    extra = 0
    readonly_fields = ('created_at',)


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    """Admin interface for Order model."""
    
    list_display = ('order_number', 'user', 'status', 'payment_status', 'total_amount', 'created_at')
    list_filter = ('status', 'payment_status', 'created_at')
    search_fields = ('order_number', 'user__email', 'recipient_name', 'recipient_phone')
    readonly_fields = ('order_number', 'created_at', 'updated_at', 'confirmed_at', 'shipped_at', 'delivered_at', 'cancelled_at')
    inlines = [OrderItemInline]
    fieldsets = (
        ('Order Information', {
            'fields': ('order_number', 'user', 'status', 'payment_status')
        }),
        ('Dates', {
            'fields': ('created_at', 'updated_at', 'confirmed_at', 'shipped_at', 'delivered_at', 'cancelled_at'),
            'classes': ('collapse',)
        }),
        ('Delivery Information', {
            'fields': ('delivery_address', 'recipient_name', 'recipient_phone', 'recipient_email')
        }),
        ('Pricing', {
            'fields': ('subtotal', 'tax_amount', 'shipping_charge', 'discount_amount', 'total_amount')
        }),
        ('Additional Information', {
            'fields': ('notes', 'coupon_code', 'tracking_number'),
            'classes': ('collapse',)
        }),
    )
    date_hierarchy = 'created_at'


@admin.register(OrderItem)
class OrderItemAdmin(admin.ModelAdmin):
    """Admin interface for OrderItem model."""
    
    list_display = ('order', 'product', 'quantity', 'unit_price', 'item_total', 'created_at')
    list_filter = ('created_at', 'order__status')
    search_fields = ('order__order_number', 'product__name')
    readonly_fields = ('created_at',)


@admin.register(OrderAddress)
class OrderAddressAdmin(admin.ModelAdmin):
    """Admin interface for OrderAddress model."""
    
    list_display = ('order', 'city', 'state', 'country')
    search_fields = ('order__order_number', 'city')
    readonly_fields = ('order',)


@admin.register(OrderStatusHistory)
class OrderStatusHistoryAdmin(admin.ModelAdmin):
    """Admin interface for OrderStatusHistory model."""
    
    list_display = ('order', 'from_status', 'to_status', 'changed_by', 'created_at')
    list_filter = ('from_status', 'to_status', 'created_at')
    search_fields = ('order__order_number',)
    readonly_fields = ('order', 'from_status', 'to_status', 'changed_by', 'reason', 'created_at')
    date_hierarchy = 'created_at'
    
    def has_add_permission(self, request):
        return False
