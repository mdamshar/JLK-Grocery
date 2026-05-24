"""
Utility functions for generating placeholder images for products.
"""

import os
from io import BytesIO
from PIL import Image, ImageDraw, ImageFont
from django.core.files.base import ContentFile
from django.conf import settings


def create_placeholder_image(width=400, height=400, text='Product Image', category=''):
    """
    Create a placeholder image for products.

    Args:
        width (int): Image width
        height (int): Image height
        text (str): Text to display on image
        category (str): Product category (for color coding)

    Returns:
        ContentFile: PIL Image as Django ContentFile
    """
    # Color scheme for categories
    colors = {
        'Fruits': '#FF6B6B',
        'Vegetables': '#4ECDC4',
        'Dairy & Eggs': '#FFD93D',
        'Bakery': '#D4A574',
        'Beverages': '#95E1D3',
        'Snacks': '#F38181',
        'Rice & Grains': '#C9ADA7',
        'Pulses': '#B8860B',
        'Cooking Oil': '#FFE4B5',
        'Spices': '#8B4513',
        'Personal Care': '#DDA0DD',
        'Household Items': '#708090',
    }

    # Get color for category or use default
    bg_color = colors.get(category, '#6C63FF')

    # Convert hex to RGB
    bg_color = tuple(int(bg_color.lstrip('#')[i:i+2], 16) for i in (0, 2, 4))

    # Create image
    image = Image.new('RGB', (width, height), bg_color)
    draw = ImageDraw.Draw(image)

    # Try to use a nice font, fall back to default if not available
    try:
        font_size = int(height * 0.08)
        font = ImageFont.truetype(
            '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
            font_size
        )
    except (IOError, OSError):
        font = ImageFont.load_default()

    # Draw text in center
    white_color = (255, 255, 255)
    text_bbox = draw.textbbox((0, 0), text, font=font)
    text_width = text_bbox[2] - text_bbox[0]
    text_height = text_bbox[3] - text_bbox[1]

    x = (width - text_width) // 2
    y = (height - text_height) // 2

    draw.text((x, y), text, fill=white_color, font=font)

    # Save to BytesIO
    image_io = BytesIO()
    image.save(image_io, format='PNG')
    image_io.seek(0)

    return ContentFile(image_io.read(), name=f'placeholder-{text.lower().replace(" ", "-")}.png')


def create_fallback_image(text='Product', width=400, height=400):
    """
    Create a simple fallback/placeholder image.

    Args:
        text (str): Text to display
        width (int): Image width
        height (int): Image height

    Returns:
        ContentFile: PIL Image as Django ContentFile
    """
    return create_placeholder_image(width, height, text, '')
