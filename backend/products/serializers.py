"""Serializers for products app."""

from rest_framework import serializers
from django.db.models import Avg, Count
from django.conf import settings
from .models import Category, Product, ProductImage, ProductReview, ReviewImage, Offer


class CategorySerializer(serializers.ModelSerializer):
    """Serializer for Category model."""

    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description', 'image', 'is_active']


class ProductImageSerializer(serializers.ModelSerializer):
    """Serializer for ProductImage model with fallback support."""

    image_url = serializers.SerializerMethodField()

    class Meta:
        model = ProductImage
        fields = ['id', 'image', 'image_url', 'alt_text', 'is_primary', 'display_order']

    def get_image_url(self, obj):
        """Return image URL with fallback if missing."""
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return f"{settings.STATIC_URL}images/fallback-product.png"


class ReviewImageSerializer(serializers.ModelSerializer):
    """Serializer for ReviewImage model."""
    
    class Meta:
        model = ReviewImage
        fields = ['id', 'image']


class ProductReviewSerializer(serializers.ModelSerializer):
    """Serializer for ProductReview model."""
    
    user_name = serializers.CharField(source='user.get_full_name', read_only=True)
    user_email = serializers.CharField(source='user.email', read_only=True)
    images = ReviewImageSerializer(many=True, read_only=True)
    
    class Meta:
        model = ProductReview
        fields = [
            'id', 'rating', 'title', 'comment', 'user_name', 'user_email',
            'is_verified_purchase', 'helpful_count', 'unhelpful_count',
            'images', 'created_at'
        ]
        read_only_fields = ['id', 'user_name', 'user_email', 'is_verified_purchase', 'created_at']


class ProductListSerializer(serializers.ModelSerializer):
    """Serializer for product list view."""
    
    category_name = serializers.CharField(source='category.name', read_only=True)
    primary_image = serializers.SerializerMethodField()
    discount_price = serializers.SerializerMethodField()
    
    class Meta:
        model = Product
        fields = [
            'id', 'name', 'slug', 'price', 'discount_percent', 'discount_price',
            'category', 'category_name', 'primary_image', 'rating',
            'total_reviews', 'is_featured', 'stock_quantity'
        ]
    
    def get_primary_image(self, obj):
        image = obj.images.filter(is_primary=True).first()
        if image:
            return ProductImageSerializer(image).data
        return obj.images.first() and ProductImageSerializer(obj.images.first()).data


    def get_discount_price(self, obj):
        return obj.get_discount_price()


class ProductDetailSerializer(serializers.ModelSerializer):
    """Serializer for product detail view."""
    
    category_name = serializers.CharField(source='category.name', read_only=True)
    images = ProductImageSerializer(many=True, read_only=True)
    reviews = ProductReviewSerializer(many=True, read_only=True)
    discount_price = serializers.SerializerMethodField()
    profit_margin = serializers.SerializerMethodField()
    
    class Meta:
        model = Product
        fields = [
            'id', 'name', 'slug', 'description', 'category', 'category_name',
            'price', 'cost_price', 'discount_percent', 'discount_price',
            'stock_quantity', 'low_stock_threshold', 'sku', 'unit',
            'expiry_date', 'manufacturer', 'is_active', 'is_featured',
            'rating', 'total_reviews', 'total_sold', 'views_count',
            'images', 'reviews', 'profit_margin', 'created_at', 'updated_at'
        ]
        read_only_fields = [
            'id', 'slug', 'rating', 'total_reviews', 'total_sold',
            'views_count', 'created_at', 'updated_at'
        ]
    
    def get_discount_price(self, obj):
        return obj.get_discount_price()
    
    def get_profit_margin(self, obj):
        return obj.get_profit_margin()


class OfferSerializer(serializers.ModelSerializer):
    """Serializer for Offer model."""
    
    is_valid_now = serializers.SerializerMethodField()
    can_be_used = serializers.SerializerMethodField()
    
    class Meta:
        model = Offer
        fields = [
            'id', 'name', 'description', 'offer_type', 'discount_value',
            'start_date', 'end_date', 'min_purchase_amount', 'max_discount',
            'is_active', 'is_featured', 'usage_limit', 'times_used',
            'is_valid_now', 'can_be_used'
        ]
        read_only_fields = ['id', 'times_used']
    
    def get_is_valid_now(self, obj):
        return obj.is_valid()
    
    def get_can_be_used(self, obj):
        return obj.can_be_used()
