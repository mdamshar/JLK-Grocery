"""
Management command to initialize the application with seed data.
Place this file at: accounts/management/commands/init_app.py

Usage: python manage.py init_app
"""

from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from accounts.models import UserPreferences
from products.models import Category

User = get_user_model()


class Command(BaseCommand):
    help = 'Initialize JLK Grocery application with seed data'

    def handle(self, *args, **options):
        self.stdout.write(self.style.SUCCESS('Starting application initialization...'))
        
        # Create superuser if not exists
        if not User.objects.filter(email='admin@jlkgrocery.com').exists():
            User.objects.create_superuser(
                email='admin@jlkgrocery.com',
                password='admin123',
                first_name='Admin',
                last_name='User'
            )
            self.stdout.write(self.style.SUCCESS('✓ Superuser created'))
        
        # Create default categories
        categories_data = [
            {'name': 'Vegetables', 'description': 'Fresh vegetables'},
            {'name': 'Fruits', 'description': 'Fresh fruits'},
            {'name': 'Dairy', 'description': 'Milk and dairy products'},
            {'name': 'Grains', 'description': 'Cereals and grains'},
            {'name': 'Spices', 'description': 'Spices and seasonings'},
            {'name': 'Beverages', 'description': 'Drinks and beverages'},
        ]
        
        for cat_data in categories_data:
            Category.objects.get_or_create(
                name=cat_data['name'],
                defaults={'description': cat_data['description']}
            )
        self.stdout.write(self.style.SUCCESS('✓ Categories created'))
        
        self.stdout.write(self.style.SUCCESS('Application initialization complete!'))
