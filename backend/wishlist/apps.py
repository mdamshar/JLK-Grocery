"""App configuration for wishlist."""

from django.apps import AppConfig


class WishlistConfig(AppConfig):
    """Configuration for wishlist app."""
    
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'wishlist'
    verbose_name = 'Wishlist'
