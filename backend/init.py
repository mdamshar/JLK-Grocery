"""
WSGI and ASGI entry point configurations.
This file ensures the Django app is properly initialized.
"""

import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()
