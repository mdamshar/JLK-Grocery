"""Admin configuration for coupons app."""

from django.contrib import admin
from .models import Coupon, CouponUsage


@admin.register(Coupon)
class CouponAdmin(admin.ModelAdmin):
    """Admin interface for Coupon model."""
    
    list_display = ('code', 'coupon_type', 'discount_value', 'is_active', 'times_used', 'usage_limit', 'start_date', 'end_date')
    list_filter = ('coupon_type', 'is_active', 'start_date', 'end_date')
    search_fields = ('code', 'description')
    readonly_fields = ('times_used', 'created_at', 'updated_at')
    fieldsets = (
        ('Coupon Information', {
            'fields': ('code', 'coupon_type', 'discount_value', 'max_discount', 'description')
        }),
        ('Eligibility', {
            'fields': ('min_order_amount', 'start_date', 'end_date')
        }),
        ('Usage', {
            'fields': ('usage_limit', 'times_used', 'usage_per_customer')
        }),
        ('Status', {
            'fields': ('is_active',)
        }),
        ('Metadata', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
    date_hierarchy = 'created_at'


@admin.register(CouponUsage)
class CouponUsageAdmin(admin.ModelAdmin):
    """Admin interface for CouponUsage model."""
    
    list_display = ('coupon', 'user', 'times_used', 'used_at')
    list_filter = ('coupon', 'used_at')
    search_fields = ('coupon__code', 'user__email')
    readonly_fields = ('used_at',)
