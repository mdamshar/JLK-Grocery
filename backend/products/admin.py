"""Admin configuration for products app."""

from django.contrib import admin
from .models import Category, Product, ProductImage, ProductReview, ReviewImage, Offer


class ProductImageInline(admin.TabularInline):
    """Inline admin for product images."""
    model = ProductImage
    extra = 1


class ProductReviewInline(admin.TabularInline):
    """Inline admin for product reviews."""
    model = ProductReview
    extra = 0
    fields = ('user', 'rating', 'title', 'is_verified_purchase', 'created_at')
    readonly_fields = ('user', 'is_verified_purchase', 'created_at')
    can_delete = False


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    """Admin interface for Category model."""
    
    list_display = ('name', 'slug', 'parent', 'is_active', 'display_order', 'created_at')
    list_filter = ('is_active', 'created_at')
    search_fields = ('name',)
    prepopulated_fields = {'slug': ('name',)}
    readonly_fields = ('created_at', 'updated_at')
    date_hierarchy = 'created_at'


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    """Admin interface for Product model."""
    
    list_display = (
        'name', 'sku', 'category', 'price', 'discount_percent',
        'stock_quantity', 'rating', 'total_sold', 'is_active', 'is_featured', 'created_at'
    )
    list_filter = ('is_active', 'is_featured', 'category', 'created_at')
    search_fields = ('name', 'sku', 'manufacturer')
    prepopulated_fields = {'slug': ('name',)}
    readonly_fields = ('created_at', 'updated_at', 'rating', 'total_reviews', 'total_sold', 'views_count')
    inlines = [ProductImageInline, ProductReviewInline]
    fieldsets = (
        ('Basic Information', {
            'fields': ('name', 'slug', 'description')
        }),
        ('Categorization', {
            'fields': ('category', 'subcategory')
        }),
        ('Pricing', {
            'fields': ('price', 'cost_price', 'discount_percent')
        }),
        ('Stock Management', {
            'fields': ('stock_quantity', 'low_stock_threshold', 'sku')
        }),
        ('Product Details', {
            'fields': ('unit', 'expiry_date', 'manufacturer')
        }),
        ('Status', {
            'fields': ('is_active', 'is_featured')
        }),
        ('Analytics', {
            'fields': ('rating', 'total_reviews', 'total_sold', 'views_count'),
            'classes': ('collapse',)
        }),
        ('Metadata', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
    date_hierarchy = 'created_at'


@admin.register(ProductImage)
class ProductImageAdmin(admin.ModelAdmin):
    """Admin interface for ProductImage model."""
    
    list_display = ('product', 'is_primary', 'display_order', 'created_at')
    list_filter = ('is_primary', 'created_at')
    search_fields = ('product__name',)
    readonly_fields = ('created_at',)


@admin.register(ProductReview)
class ProductReviewAdmin(admin.ModelAdmin):
    """Admin interface for ProductReview model."""
    
    list_display = ('product', 'user', 'rating', 'is_verified_purchase', 'helpful_count', 'created_at')
    list_filter = ('rating', 'is_verified_purchase', 'created_at')
    search_fields = ('product__name', 'user__email', 'title')
    readonly_fields = ('created_at', 'updated_at')
    date_hierarchy = 'created_at'


@admin.register(ReviewImage)
class ReviewImageAdmin(admin.ModelAdmin):
    """Admin interface for ReviewImage model."""
    
    list_display = ('review',)
    search_fields = ('review__product__name',)


@admin.register(Offer)
class OfferAdmin(admin.ModelAdmin):
    """Admin interface for Offer model."""
    
    list_display = (
        'name', 'offer_type', 'discount_value', 'start_date', 'end_date',
        'is_active', 'is_featured', 'times_used', 'usage_limit', 'created_at'
    )
    list_filter = ('offer_type', 'is_active', 'is_featured', 'start_date', 'end_date')
    search_fields = ('name', 'description')
    readonly_fields = ('times_used', 'created_at', 'updated_at')
    fieldsets = (
        ('Basic Information', {
            'fields': ('name', 'description')
        }),
        ('Offer Details', {
            'fields': ('offer_type', 'discount_value', 'max_discount')
        }),
        ('Applicability', {
            'fields': ('products', 'category', 'min_purchase_amount')
        }),
        ('Duration', {
            'fields': ('start_date', 'end_date')
        }),
        ('Usage', {
            'fields': ('usage_limit', 'times_used')
        }),
        ('Status', {
            'fields': ('is_active', 'is_featured')
        }),
        ('Metadata', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
    date_hierarchy = 'created_at'
