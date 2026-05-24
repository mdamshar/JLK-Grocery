"""Admin configuration for accounts app."""

from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User, UserAddress, UserPreferences, EmailVerification, PasswordReset, UserActivity


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    """Admin interface for User model."""
    
    fieldsets = (
        (None, {'fields': ('email', 'password')}),
        ('Personal Info', {'fields': ('first_name', 'last_name', 'phone_number', 'date_of_birth', 'gender', 'profile_image', 'bio')}),
        ('Permissions', {'fields': ('is_active', 'is_staff', 'is_superuser', 'is_seller', 'is_verified', 'groups', 'user_permissions')}),
        ('Important dates', {'fields': ('last_login', 'last_login_at', 'created_at', 'updated_at')}),
    )
    
    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('email', 'password1', 'password2'),
        }),
    )
    
    list_display = ('email', 'first_name', 'last_name', 'is_seller', 'is_verified', 'is_active', 'created_at')
    list_filter = ('is_staff', 'is_superuser', 'is_seller', 'is_verified', 'is_active', 'created_at')
    search_fields = ('email', 'first_name', 'last_name', 'phone_number')
    ordering = ('-created_at',)
    readonly_fields = ('created_at', 'updated_at', 'last_login_at')


@admin.register(UserAddress)
class UserAddressAdmin(admin.ModelAdmin):
    """Admin interface for UserAddress model."""
    
    list_display = ('recipient_name', 'user', 'address_type', 'city', 'state', 'is_default', 'created_at')
    list_filter = ('address_type', 'is_default', 'created_at', 'state')
    search_fields = ('user__email', 'recipient_name', 'city', 'postal_code')
    readonly_fields = ('created_at', 'updated_at')
    date_hierarchy = 'created_at'


@admin.register(UserPreferences)
class UserPreferencesAdmin(admin.ModelAdmin):
    """Admin interface for UserPreferences model."""
    
    list_display = ('user', 'newsletter_subscribed', 'promotional_emails', 'order_notifications', 'two_factor_enabled')
    list_filter = ('newsletter_subscribed', 'promotional_emails', 'order_notifications', 'two_factor_enabled')
    search_fields = ('user__email',)
    readonly_fields = ('created_at', 'updated_at')


@admin.register(EmailVerification)
class EmailVerificationAdmin(admin.ModelAdmin):
    """Admin interface for EmailVerification model."""
    
    list_display = ('user', 'is_verified', 'created_at', 'expires_at')
    list_filter = ('is_verified', 'created_at')
    search_fields = ('user__email',)
    readonly_fields = ('token', 'created_at')
    date_hierarchy = 'created_at'


@admin.register(PasswordReset)
class PasswordResetAdmin(admin.ModelAdmin):
    """Admin interface for PasswordReset model."""
    
    list_display = ('user', 'is_used', 'created_at', 'expires_at')
    list_filter = ('is_used', 'created_at')
    search_fields = ('user__email',)
    readonly_fields = ('token', 'created_at')
    date_hierarchy = 'created_at'


@admin.register(UserActivity)
class UserActivityAdmin(admin.ModelAdmin):
    """Admin interface for UserActivity model."""
    
    list_display = ('user', 'activity_type', 'created_at', 'ip_address')
    list_filter = ('activity_type', 'created_at')
    search_fields = ('user__email', 'description', 'ip_address')
    readonly_fields = ('created_at', 'user', 'activity_type', 'description', 'ip_address', 'user_agent')
    date_hierarchy = 'created_at'
    
    def has_add_permission(self, request):
        return False
    
    def has_delete_permission(self, request, obj=None):
        return False
