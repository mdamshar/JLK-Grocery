"""Core utilities and helper functions."""

import re
from typing import Any, Dict, List, Optional
from django.core.validators import URLValidator
from django.core.exceptions import ValidationError


def validate_phone_number(phone: str) -> bool:
    """Validate Indian phone number format."""
    pattern = r'^[6-9]\d{9}$'
    return bool(re.match(pattern, phone))


def validate_pincode(pincode: str) -> bool:
    """Validate Indian postal code format."""
    pattern = r'^\d{6}$'
    return bool(re.match(pattern, pincode))


def validate_email_format(email: str) -> bool:
    """Validate email format."""
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return bool(re.match(pattern, email))


def calculate_discount_amount(original_price: float, discount_percent: float) -> float:
    """Calculate discount amount from percentage."""
    if discount_percent < 0 or discount_percent > 100:
        raise ValueError("Discount percent must be between 0 and 100")
    return round(original_price * (discount_percent / 100), 2)


def calculate_gst_amount(amount: float, gst_rate: float = 5.0) -> float:
    """Calculate GST amount based on rate."""
    if gst_rate < 0 or gst_rate > 100:
        raise ValueError("GST rate must be between 0 and 100")
    return round(amount * (gst_rate / 100), 2)


def generate_order_number() -> str:
    """Generate unique order number."""
    from datetime import datetime
    import random
    timestamp = datetime.now().strftime('%Y%m%d%H%M%S')
    random_digits = ''.join([str(random.randint(0, 9)) for _ in range(4)])
    return f'ORD-{timestamp}-{random_digits}'


def generate_coupon_code(length: int = 8) -> str:
    """Generate random coupon code."""
    import string
    import random
    characters = string.ascii_uppercase + string.digits
    return ''.join(random.choices(characters, k=length))


def format_currency(amount: float, currency: str = '₹') -> str:
    """Format amount as currency."""
    return f"{currency} {amount:,.2f}"


def get_file_extension(filename: str) -> str:
    """Get file extension from filename."""
    return filename.rsplit('.', 1)[1].lower() if '.' in filename else ''


def is_allowed_image_format(filename: str, allowed_formats: List[str] = None) -> bool:
    """Check if image format is allowed."""
    if allowed_formats is None:
        allowed_formats = ['jpg', 'jpeg', 'png', 'gif', 'webp']
    return get_file_extension(filename) in allowed_formats


def parse_query_params(query_string: str) -> Dict[str, Any]:
    """Parse query string into dictionary."""
    params = {}
    if not query_string:
        return params
    
    for param in query_string.split('&'):
        if '=' in param:
            key, value = param.split('=', 1)
            params[key] = value
    return params


def serialize_decimal(value) -> float:
    """Convert Decimal to float for JSON serialization."""
    from decimal import Decimal
    if isinstance(value, Decimal):
        return float(value)
    return value


def get_client_ip(request) -> str:
    """Get client IP address from request."""
    x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
    if x_forwarded_for:
        ip = x_forwarded_for.split(',')[0]
    else:
        ip = request.META.get('REMOTE_ADDR')
    return ip
