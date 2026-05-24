"""Custom exceptions for JLK Grocery API."""

from rest_framework.views import exception_handler
from rest_framework import status
from rest_framework.response import Response


class JLKGroceryException(Exception):
    """Base exception for JLK Grocery application."""
    
    def __init__(self, message: str, code: str = 'ERROR', status_code: int = 400):
        self.message = message
        self.code = code
        self.status_code = status_code
        super().__init__(self.message)


class ValidationError(JLKGroceryException):
    """Raised when validation fails."""
    
    def __init__(self, message: str, field: str = None):
        super().__init__(message, 'VALIDATION_ERROR', 400)
        self.field = field


class AuthenticationError(JLKGroceryException):
    """Raised when authentication fails."""
    
    def __init__(self, message: str = "Authentication failed"):
        super().__init__(message, 'AUTHENTICATION_ERROR', 401)


class PermissionDeniedError(JLKGroceryException):
    """Raised when user doesn't have permission."""
    
    def __init__(self, message: str = "Permission denied"):
        super().__init__(message, 'PERMISSION_DENIED', 403)


class NotFoundError(JLKGroceryException):
    """Raised when resource is not found."""
    
    def __init__(self, message: str = "Resource not found"):
        super().__init__(message, 'NOT_FOUND', 404)


class ConflictError(JLKGroceryException):
    """Raised when resource conflicts with existing data."""
    
    def __init__(self, message: str = "Resource conflict"):
        super().__init__(message, 'CONFLICT', 409)


class RateLimitExceededError(JLKGroceryException):
    """Raised when rate limit is exceeded."""
    
    def __init__(self, message: str = "Rate limit exceeded"):
        super().__init__(message, 'RATE_LIMIT_EXCEEDED', 429)


class PaymentError(JLKGroceryException):
    """Raised when payment processing fails."""
    
    def __init__(self, message: str = "Payment failed"):
        super().__init__(message, 'PAYMENT_ERROR', 402)


class InsufficientStockError(JLKGroceryException):
    """Raised when product stock is insufficient."""
    
    def __init__(self, message: str = "Insufficient stock"):
        super().__init__(message, 'INSUFFICIENT_STOCK', 400)


def custom_exception_handler(exc, context):
    """Custom exception handler for DRF."""
    
    # Call REST framework's default exception handler first
    response = exception_handler(exc, context)
    
    # Handle custom exceptions
    if isinstance(exc, JLKGroceryException):
        return Response(
            {
                'error': True,
                'code': exc.code,
                'message': exc.message,
                'field': getattr(exc, 'field', None),
            },
            status=exc.status_code
        )
    
    # If response is None, create one
    if response is None:
        return Response(
            {
                'error': True,
                'code': 'INTERNAL_ERROR',
                'message': 'An unexpected error occurred',
            },
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )
    
    # Format standard DRF exceptions
    if 'detail' in response.data:
        response.data = {
            'error': True,
            'code': 'ERROR',
            'message': str(response.data['detail']),
        }
    
    return response
