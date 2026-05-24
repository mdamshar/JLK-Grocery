"""Views for cart app."""

from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.shortcuts import get_object_or_404

from .models import Cart, CartItem
from .serializers import CartSerializer, CartItemSerializer, AddToCartSerializer
from products.models import Product
from core.exceptions import InsufficientStockError


class CartViewSet(viewsets.ModelViewSet):
    """Cart management viewset."""
    
    serializer_class = CartSerializer
    permission_classes = [IsAuthenticated]
    http_method_names = ['get', 'post', 'delete']
    
    def get_object(self):
        """Get or create cart for current user."""
        cart, _ = Cart.objects.get_or_create(user=self.request.user)
        return cart
    
    def get_queryset(self):
        """Return cart for current user."""
        return Cart.objects.filter(user=self.request.user)
    
    @action(detail=False, methods=['get'])
    def my_cart(self, request):
        """Get current user's cart."""
        cart = self.get_object()
        serializer = self.get_serializer(cart)
        return Response(serializer.data)
    
    @action(detail=False, methods=['post'])
    def add_item(self, request):
        """Add item to cart."""
        serializer = AddToCartSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        product = get_object_or_404(Product, id=serializer.validated_data['product_id'])
        quantity = serializer.validated_data['quantity']
        
        if product.stock_quantity < quantity:
            raise InsufficientStockError(
                f'Only {product.stock_quantity} items available'
            )
        
        cart = self.get_object()
        
        cart_item, created = CartItem.objects.update_or_create(
            cart=cart,
            product=product,
            defaults={'quantity': quantity}
        )
        
        if not created:
            cart_item.quantity += quantity
            cart_item.save()
        
        cart_serializer = self.get_serializer(cart)
        return Response(cart_serializer.data, status=status.HTTP_201_CREATED)
    
    @action(detail=False, methods=['post'])
    def update_item(self, request):
        """Update cart item quantity."""
        item_id = request.data.get('item_id')
        quantity = request.data.get('quantity')
        
        if not item_id or quantity is None:
            return Response(
                {'detail': 'item_id and quantity are required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        cart = self.get_object()
        cart_item = get_object_or_404(CartItem, id=item_id, cart=cart)
        
        if quantity <= 0:
            cart_item.delete()
        else:
            if cart_item.product.stock_quantity < quantity:
                raise InsufficientStockError(
                    f'Only {cart_item.product.stock_quantity} items available'
                )
            cart_item.quantity = quantity
            cart_item.save()
        
        cart_serializer = self.get_serializer(cart)
        return Response(cart_serializer.data)
    
    @action(detail=False, methods=['delete'])
    def remove_item(self, request):
        """Remove item from cart."""
        item_id = request.query_params.get('item_id')
        
        if not item_id:
            return Response(
                {'detail': 'item_id is required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        cart = self.get_object()
        cart_item = get_object_or_404(CartItem, id=item_id, cart=cart)
        cart_item.delete()
        
        cart_serializer = self.get_serializer(cart)
        return Response(cart_serializer.data)
    
    @action(detail=False, methods=['delete'])
    def clear_cart(self, request):
        """Clear entire cart."""
        cart = self.get_object()
        cart.items.all().delete()
        
        cart_serializer = self.get_serializer(cart)
        return Response(cart_serializer.data)
