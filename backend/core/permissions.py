"""Custom permissions for JLK Grocery API."""

from rest_framework import permissions


class IsOwner(permissions.BasePermission):
    """Permission to check if user is the owner of the object."""
    
    def has_object_permission(self, request, view, obj):
        return obj.user == request.user


class IsAdmin(permissions.BasePermission):
    """Permission to check if user is admin."""
    
    def has_permission(self, request, view):
        return request.user and request.user.is_staff


class IsAdminOrReadOnly(permissions.BasePermission):
    """Permission to allow only admins to modify."""
    
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return request.user and request.user.is_staff


class IsOwnerOrReadOnly(permissions.BasePermission):
    """Permission to allow owner to modify or read-only access."""
    
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.user == request.user


class IsSeller(permissions.BasePermission):
    """Permission to check if user is a seller."""
    
    def has_permission(self, request, view):
        return request.user and hasattr(request.user, 'is_seller') and request.user.is_seller


class IsAuthenticated(permissions.BasePermission):
    """Permission to check if user is authenticated."""
    
    def has_permission(self, request, view):
        return request.user and request.user.is_authenticated


class CanViewAnalytics(permissions.BasePermission):
    """Permission to view analytics (admin only)."""
    
    def has_permission(self, request, view):
        return request.user and (request.user.is_staff or request.user.is_superuser)


class CanManageOrders(permissions.BasePermission):
    """Permission to manage orders (own orders or admin)."""
    
    def has_permission(self, request, view):
        return request.user and request.user.is_authenticated
    
    def has_object_permission(self, request, view, obj):
        if request.user.is_staff or request.user.is_superuser:
            return True
        return obj.user == request.user
