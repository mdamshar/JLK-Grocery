"""Coupons app models."""

from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator
from django.utils import timezone


class Coupon(models.Model):
    """Coupon code model for discounts."""
    
    COUPON_TYPES = [
        ('percentage', 'Percentage Discount'),
        ('fixed', 'Fixed Amount'),
        ('free_shipping', 'Free Shipping'),
    ]
    
    code = models.CharField(max_length=50, unique=True, db_index=True)
    coupon_type = models.CharField(max_length=20, choices=COUPON_TYPES)
    discount_value = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(0)])
    
    max_discount = models.DecimalField(
        max_digits=10, decimal_places=2,
        null=True,
        blank=True,
        validators=[MinValueValidator(0)]
    )
    
    min_order_amount = models.DecimalField(
        max_digits=10, decimal_places=2,
        default=0,
        validators=[MinValueValidator(0)]
    )
    
    start_date = models.DateTimeField()
    end_date = models.DateTimeField()
    
    usage_limit = models.IntegerField(null=True, blank=True)
    times_used = models.IntegerField(default=0)
    
    usage_per_customer = models.IntegerField(default=1)
    
    is_active = models.BooleanField(default=True, db_index=True)
    
    description = models.TextField(blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return self.code
    
    def is_valid(self):
        """Check if coupon is currently valid."""
        now = timezone.now()
        return self.is_active and self.start_date <= now <= self.end_date
    
    def can_be_used(self):
        """Check if coupon can still be used."""
        if not self.is_valid():
            return False
        if self.usage_limit and self.times_used >= self.usage_limit:
            return False
        return True
    
    def calculate_discount(self, amount):
        """Calculate discount amount."""
        if self.coupon_type == 'percentage':
            discount = amount * (self.discount_value / 100)
            if self.max_discount:
                discount = min(discount, self.max_discount)
        elif self.coupon_type == 'fixed':
            discount = min(self.discount_value, amount)
        elif self.coupon_type == 'free_shipping':
            discount = 0
        return discount


class CouponUsage(models.Model):
    """Track coupon usage by users."""
    
    coupon = models.ForeignKey(Coupon, on_delete=models.CASCADE, related_name='usages')
    user = models.ForeignKey('accounts.User', on_delete=models.CASCADE, related_name='coupon_usages')
    
    times_used = models.IntegerField(default=1)
    used_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        unique_together = ['coupon', 'user']
