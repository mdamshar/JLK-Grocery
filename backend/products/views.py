"""Views for products app."""

from rest_framework import viewsets, status, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from django.db.models import Q, F, Avg, Count

from .models import Category, Product, ProductReview, Offer
from .serializers import (
    CategorySerializer, ProductListSerializer, ProductDetailSerializer,
    ProductReviewSerializer, OfferSerializer
)


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """Category viewset with list and retrieve actions."""
    
    queryset = Category.objects.filter(is_active=True)
    serializer_class = CategorySerializer
    permission_classes = [AllowAny]
    lookup_field = 'slug'
    
    @action(detail=True, methods=['get'])
    def products(self, request, slug=None):
        """Get products in a category."""
        category = self.get_object()
        products = category.products.filter(is_active=True)
        serializer = ProductListSerializer(products, many=True)
        return Response(serializer.data)


class ProductViewSet(viewsets.ReadOnlyModelViewSet):
    """Product viewset with search, filter, and sort functionality."""
    
    queryset = Product.objects.filter(is_active=True).prefetch_related('images', 'reviews')
    permission_classes = [AllowAny]
    lookup_field = 'slug'
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    
    filterset_fields = ['category', 'discount_percent']
    search_fields = ['name', 'description', 'manufacturer']
    ordering_fields = ['price', 'rating', 'total_sold', 'created_at']
    ordering = ['-created_at']
    
    def get_serializer_class(self):
        """Return appropriate serializer based on action."""
        if self.action == 'retrieve':
            return ProductDetailSerializer
        return ProductListSerializer
    
    def retrieve(self, request, *args, **kwargs):
        """Increment view count and return product."""
        product = self.get_object()
        product.views_count = F('views_count') + 1
        product.save(update_fields=['views_count'])
        return super().retrieve(request, *args, **kwargs)
    
    @action(detail=False, methods=['get'])
    def featured(self, request):
        """Get featured products."""
        products = self.get_queryset().filter(is_featured=True)[:10]
        serializer = ProductListSerializer(products, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def bestsellers(self, request):
        """Get best selling products."""
        products = self.get_queryset().order_by('-total_sold')[:10]
        serializer = ProductListSerializer(products, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def top_rated(self, request):
        """Get top rated products."""
        products = self.get_queryset().filter(rating__gte=4).order_by('-rating')[:10]
        serializer = ProductListSerializer(products, many=True)
        return Response(serializer.data)
    
    @action(detail=True, methods=['get', 'post'])
    def reviews(self, request, slug=None):
        """Get or create reviews for a product."""
        product = self.get_object()
        
        if request.method == 'POST':
            if not request.user.is_authenticated:
                return Response(
                    {'detail': 'Authentication required'},
                    status=status.HTTP_401_UNAUTHORIZED
                )
            
            serializer = ProductReviewSerializer(data=request.data)
            serializer.is_valid(raise_exception=True)
            
            review, created = ProductReview.objects.update_or_create(
                product=product,
                user=request.user,
                defaults={
                    'rating': serializer.validated_data['rating'],
                    'title': serializer.validated_data['title'],
                    'comment': serializer.validated_data['comment'],
                }
            )
            
            # Update product rating
            avg_rating = product.reviews.aggregate(Avg('rating'))['rating__avg'] or 0
            product.rating = round(avg_rating, 2)
            product.total_reviews = product.reviews.count()
            product.save(update_fields=['rating', 'total_reviews'])
            
            return Response(
                ProductReviewSerializer(review).data,
                status=status.HTTP_201_CREATED if created else status.HTTP_200_OK
            )
        
        reviews = product.reviews.all()
        serializer = ProductReviewSerializer(reviews, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def search(self, request):
        """Advanced product search with filters."""
        query = request.query_params.get('q', '')
        min_price = request.query_params.get('min_price')
        max_price = request.query_params.get('max_price')
        category = request.query_params.get('category')
        sort_by = request.query_params.get('sort_by', '-created_at')
        
        products = self.get_queryset()
        
        if query:
            products = products.filter(
                Q(name__icontains=query) |
                Q(description__icontains=query) |
                Q(manufacturer__icontains=query)
            )
        
        if min_price:
            try:
                products = products.filter(price__gte=float(min_price))
            except ValueError:
                pass
        
        if max_price:
            try:
                products = products.filter(price__lte=float(max_price))
            except ValueError:
                pass
        
        if category:
            products = products.filter(category__slug=category)
        
        # Validate sort_by to prevent injection
        allowed_sorts = ['price', '-price', 'rating', '-rating', 'created_at', '-created_at']
        if sort_by in allowed_sorts:
            products = products.order_by(sort_by)
        
        serializer = ProductListSerializer(products, many=True)
        return Response(serializer.data)


class OfferViewSet(viewsets.ReadOnlyModelViewSet):
    """Offer viewset for promotions."""
    
    queryset = Offer.objects.filter(is_active=True)
    serializer_class = OfferSerializer
    permission_classes = [AllowAny]
    
    @action(detail=False, methods=['get'])
    def active(self, request):
        """Get currently active offers."""
        from django.utils import timezone
        now = timezone.now()
        offers = self.get_queryset().filter(start_date__lte=now, end_date__gte=now)
        serializer = self.get_serializer(offers, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def featured(self, request):
        """Get featured offers."""
        offers = self.get_queryset().filter(is_featured=True)[:10]
        serializer = self.get_serializer(offers, many=True)
        return Response(serializer.data)
