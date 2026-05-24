"""Views for wishlist app."""

from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.shortcuts import get_object_or_404

from .models import Wishlist, WishlistItem
from .serializers import WishlistSerializer, WishlistItemSerializer
from products.models import Product


class WishlistViewSet(viewsets.ModelViewSet):
    """Wishlist management viewset."""
    
    serializer_class = WishlistSerializer
    permission_classes = [IsAuthenticated]
    http_method_names = ['get', 'post', 'delete']
    
    def get_object(self):
        """Get or create wishlist for current user."""
        wishlist, _ = Wishlist.objects.get_or_create(user=self.request.user)
        return wishlist
    
    def get_queryset(self):
        """Return wishlist for current user."""
        return Wishlist.objects.filter(user=self.request.user)
    
    @action(detail=False, methods=['get'])
    def my_wishlist(self, request):
        """Get current user's wishlist."""
        wishlist = self.get_object()
        serializer = self.get_serializer(wishlist)
        return Response(serializer.data)
    
    @action(detail=False, methods=['post'])
    def add_product(self, request):
        """Add product to wishlist."""
        product_id = request.data.get('product_id')
        
        if not product_id:
            return Response(
                {'detail': 'product_id is required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        product = get_object_or_404(Product, id=product_id)
        wishlist = self.get_object()
        
        WishlistItem.objects.get_or_create(wishlist=wishlist, product=product)
        
        serializer = self.get_serializer(wishlist)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    
    @action(detail=False, methods=['delete'])
    def remove_product(self, request):
        """Remove product from wishlist."""
        product_id = request.query_params.get('product_id')
        
        if not product_id:
            return Response(
                {'detail': 'product_id is required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        wishlist = self.get_object()
        item = get_object_or_404(WishlistItem, wishlist=wishlist, product_id=product_id)
        item.delete()
        
        serializer = self.get_serializer(wishlist)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def is_wishlisted(self, request):
        """Check if product is in wishlist."""
        product_id = request.query_params.get('product_id')
        
        if not product_id:
            return Response(
                {'detail': 'product_id is required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        wishlist = self.get_object()
        is_wishlisted = wishlist.items.filter(product_id=product_id).exists()
        
        return Response({'is_wishlisted': is_wishlisted})
