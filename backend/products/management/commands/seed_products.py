"""
Django management command to seed sample grocery products for development/demo mode.
Only runs when DEBUG=True.
"""

import random
from decimal import Decimal
from datetime import timedelta
from django.core.management.base import BaseCommand, CommandError
from django.conf import settings
from django.utils import timezone
from django.contrib.auth import get_user_model
from faker import Faker

from products.models import Category, Product, ProductImage, ProductReview, Offer
from products.image_utils import create_placeholder_image

User = get_user_model()


class Command(BaseCommand):
    help = 'Seed sample grocery products for development/demo mode (DEBUG=True only)'

    def add_arguments(self, parser):
        parser.add_argument(
            '--clear',
            action='store_true',
            help='Delete demo products before seeding',
        )
        parser.add_argument(
            '--products',
            type=int,
            default=120,
            help='Number of sample products to create (default: 120)',
        )

    def handle(self, *args, **options):
        if not settings.DEBUG:
            raise CommandError('This command only runs in DEBUG mode for development/demo.')

        fake = Faker('en_IN')  # Indian locale for realistic data

        # Clear existing demo products if requested
        if options['clear']:
            self.stdout.write('Clearing existing demo products...')
            Product.objects.all().delete()
            Category.objects.all().delete()
            self.stdout.write(self.style.SUCCESS('Cleared all products and categories'))

        # Create categories
        self.stdout.write('Creating categories...')
        categories = self._create_categories()
        self.stdout.write(self.style.SUCCESS(f'Created {len(categories)} categories'))

        # Create sample users
        self.stdout.write('Creating sample users...')
        admin_user, customer_user = self._create_sample_users()
        self.stdout.write(self.style.SUCCESS(f'Created sample users'))

        # Create products
        product_count = options['products']
        self.stdout.write(f'Creating {product_count} sample products...')
        products = self._create_products(categories, product_count, fake)
        self.stdout.write(self.style.SUCCESS(f'Created {len(products)} products'))

        # Create reviews
        self.stdout.write('Creating sample reviews...')
        reviews_count = self._create_reviews(products, customer_user, fake)
        self.stdout.write(self.style.SUCCESS(f'Created {reviews_count} reviews'))

        # Create product images
        self.stdout.write('Creating product images...')
        images_count = self._create_product_images(products)
        self.stdout.write(self.style.SUCCESS(f'Created {images_count} product images'))

        # Create offers
        self.stdout.write('Creating sample offers...')
        offers_count = self._create_offers(products, categories)
        self.stdout.write(self.style.SUCCESS(f'Created {offers_count} offers'))

        # Mark some products as featured
        self.stdout.write('Marking featured products...')
        featured_count = self._mark_featured_products(products)
        self.stdout.write(self.style.SUCCESS(f'Marked {featured_count} featured products'))

        self.stdout.write(self.style.SUCCESS('\n✓ Database seeded successfully!'))
        self.stdout.write('Sample users created:')
        self.stdout.write(f'  Admin: admin@jlkgrocery.com / admin123')
        self.stdout.write(f'  Customer: user@jlkgrocery.com / user123')

    def _create_categories(self):
        """Create product categories."""
        category_data = [
            {'name': 'Fruits', 'description': 'Fresh fruits and dry fruits'},
            {'name': 'Vegetables', 'description': 'Fresh vegetables and greens'},
            {'name': 'Dairy & Eggs', 'description': 'Milk, cheese, yogurt, and eggs'},
            {'name': 'Bakery', 'description': 'Bread, buns, and bakery items'},
            {'name': 'Beverages', 'description': 'Tea, coffee, juices, and soft drinks'},
            {'name': 'Snacks', 'description': 'Chips, namkeen, and snacks'},
            {'name': 'Rice & Grains', 'description': 'Rice, wheat, and other grains'},
            {'name': 'Pulses', 'description': 'Dal, beans, and legumes'},
            {'name': 'Cooking Oil', 'description': 'Oils and ghee'},
            {'name': 'Spices', 'description': 'Spices and seasonings'},
            {'name': 'Personal Care', 'description': 'Soaps, shampoos, and toiletries'},
            {'name': 'Household Items', 'description': 'Cleaning and household products'},
        ]

        categories = {}
        for cat_data in category_data:
            cat, created = Category.objects.get_or_create(
                name=cat_data['name'],
                defaults={'description': cat_data['description']}
            )
            categories[cat_data['name']] = cat

        return categories

    def _create_sample_users(self):
        """Create sample admin and customer users."""
        # Create admin user
        admin_user, _ = User.objects.get_or_create(
            email='admin@jlkgrocery.com',
            defaults={
                'first_name': 'Admin',
                'last_name': 'User',
                'is_staff': True,
                'is_superuser': True,
                'is_verified': True,
            }
        )
        if not admin_user.has_usable_password():
            admin_user.set_password('admin123')
            admin_user.save()

        # Create customer user
        customer_user, _ = User.objects.get_or_create(
            email='user@jlkgrocery.com',
            defaults={
                'first_name': 'Demo',
                'last_name': 'Customer',
                'is_verified': True,
            }
        )
        if not customer_user.has_usable_password():
            customer_user.set_password('user123')
            customer_user.save()

        return admin_user, customer_user

    def _create_products(self, categories, count, fake):
        """Create sample products."""
        products = []

        product_templates = {
            'Fruits': [
                {'name': '{} Apple', 'unit': 'kg', 'price_range': (80, 200)},
                {'name': 'Fresh {}', 'unit': 'kg', 'price_range': (60, 180)},
                {'name': '{} Mango', 'unit': 'kg', 'price_range': (100, 250)},
                {'name': 'Sweet {}', 'unit': 'kg', 'price_range': (80, 220)},
                {'name': 'Juicy {}', 'unit': 'dozen', 'price_range': (150, 300)},
            ],
            'Vegetables': [
                {'name': 'Fresh {}', 'unit': 'kg', 'price_range': (20, 80)},
                {'name': 'Premium {}', 'unit': 'kg', 'price_range': (30, 100)},
                {'name': 'Organic {}', 'unit': 'kg', 'price_range': (40, 120)},
            ],
            'Dairy & Eggs': [
                {'name': 'Fresh {} Milk', 'unit': 'liter', 'price_range': (60, 120)},
                {'name': 'Paneer {}', 'unit': 'kg', 'price_range': (250, 400)},
                {'name': 'Fresh Curd {}', 'unit': 'kg', 'price_range': (40, 100)},
                {'name': 'Fresh Eggs {}', 'unit': 'dozen', 'price_range': (80, 150)},
            ],
            'Bakery': [
                {'name': 'Whole Wheat {}', 'unit': 'piece', 'price_range': (40, 80)},
                {'name': 'Multigrain {}', 'unit': 'piece', 'price_range': (50, 100)},
                {'name': 'Fresh {} Bun', 'unit': 'piece', 'price_range': (10, 40)},
            ],
            'Beverages': [
                {'name': 'Premium {} Tea', 'unit': 'kg', 'price_range': (200, 500)},
                {'name': 'Ground {} Coffee', 'unit': 'kg', 'price_range': (400, 1000)},
                {'name': 'Fresh {} Juice', 'unit': 'liter', 'price_range': (80, 150)},
                {'name': 'Cold {} Drink', 'unit': 'liter', 'price_range': (40, 100)},
            ],
            'Snacks': [
                {'name': '{} Chips', 'unit': 'pack', 'price_range': (20, 100)},
                {'name': 'Spicy {} Namkeen', 'unit': 'kg', 'price_range': (150, 300)},
                {'name': '{}', 'unit': 'pack', 'price_range': (50, 200)},
            ],
            'Rice & Grains': [
                {'name': 'Premium {} Rice', 'unit': 'kg', 'price_range': (40, 150)},
                {'name': 'Basmati {} Rice', 'unit': 'kg', 'price_range': (80, 250)},
                {'name': 'Whole Wheat {}', 'unit': 'kg', 'price_range': (30, 80)},
            ],
            'Pulses': [
                {'name': 'Yellow {} Dal', 'unit': 'kg', 'price_range': (80, 180)},
                {'name': 'Red {} Lentils', 'unit': 'kg', 'price_range': (100, 200)},
                {'name': 'Black {} Beans', 'unit': 'kg', 'price_range': (120, 250)},
            ],
            'Cooking Oil': [
                {'name': '{} Sunflower Oil', 'unit': 'liter', 'price_range': (150, 300)},
                {'name': '{} Coconut Oil', 'unit': 'liter', 'price_range': (200, 400)},
                {'name': '{} Ghee', 'unit': 'kg', 'price_range': (400, 800)},
            ],
            'Spices': [
                {'name': 'Pure {} Powder', 'unit': 'kg', 'price_range': (100, 400)},
                {'name': '{}', 'unit': 'kg', 'price_range': (200, 600)},
                {'name': 'Premium {} Masala', 'unit': 'kg', 'price_range': (300, 700)},
            ],
            'Personal Care': [
                {'name': '{} Soap', 'unit': 'piece', 'price_range': (30, 150)},
                {'name': '{} Shampoo', 'unit': 'ml', 'price_range': (100, 400)},
                {'name': '{} Toothpaste', 'unit': 'ml', 'price_range': (50, 200)},
            ],
            'Household Items': [
                {'name': 'Cleaning {} Liquid', 'unit': 'liter', 'price_range': (100, 250)},
                {'name': '{} Detergent', 'unit': 'kg', 'price_range': (150, 400)},
                {'name': 'Bleach {}', 'unit': 'liter', 'price_range': (50, 150)},
            ],
        }

        vegetables = ['Tomato', 'Onion', 'Potato', 'Carrot', 'Cucumber', 'Bell Pepper',
                     'Broccoli', 'Spinach', 'Cabbage', 'Cauliflower']
        fruits = ['Apple', 'Banana', 'Orange', 'Mango', 'Strawberry', 'Grape',
                 'Watermelon', 'Papaya', 'Pineapple', 'Guava']
        spices = ['Turmeric', 'Cumin', 'Coriander', 'Fenugreek', 'Garam', 'Chilli',
                 'Black Pepper', 'Cardamom', 'Clove', 'Cinnamon']
        personal_care = ['Dove', 'Lux', 'Medimix', 'Lifebuoy', 'Neem', 'Khadi',
                        'Himalaya', 'Patanjali', 'Botanic', 'Organic']
        household = ['Super', 'Goodmaid', 'Vim', 'Easy', 'Surf', 'Wheel',
                    'Rin', 'Ariel', 'Tide', 'Dettol']

        # Category-specific replacements
        replacements = {
            'Vegetables': vegetables,
            'Fruits': fruits,
            'Spices': spices,
            'Personal Care': personal_care,
            'Household Items': household,
        }

        products_created = 0
        for category_name, category_obj in categories.items():
            templates = product_templates.get(category_name, [])
            if not templates:
                continue

            # Calculate products per category
            products_per_category = count // len(categories)

            for i in range(products_per_category):
                template = random.choice(templates)
                replacement_list = replacements.get(category_name, [fake.word() for _ in range(10)])
                replacement = random.choice(replacement_list)

                product_name = template['name'].format(replacement)

                # Avoid duplicate products
                if Product.objects.filter(name=product_name).exists():
                    product_name = f"{product_name} {i}"

                price = Decimal(str(random.uniform(
                    template['price_range'][0],
                    template['price_range'][1]
                ))).quantize(Decimal('0.01'))

                cost_price = price * Decimal(str(random.uniform(0.4, 0.7)))
                discount = random.choice([0, 5, 10, 15, 20, 25])

                product, created = Product.objects.get_or_create(
                    name=product_name,
                    defaults={
                        'slug': f"{category_name.lower()}-{i}",
                        'description': f"High-quality {category_name.lower()} product. Fresh, "
                                      f"natural, and carefully sourced. Perfect for your daily needs.",
                        'category': category_obj,
                        'price': price,
                        'cost_price': cost_price,
                        'discount_percent': Decimal(str(discount)),
                        'stock_quantity': random.randint(10, 500),
                        'sku': f"SKU-{category_name[:3].upper()}-{i:04d}",
                        'unit': template['unit'],
                        'manufacturer': fake.company(),
                        'is_active': True,
                        'rating': Decimal(str(random.uniform(3.5, 5.0))).quantize(Decimal('0.01')),
                    }
                )

                if created:
                    products_created += 1
                    products.append(product)

        return products[:count]  # Return exactly the requested count

    def _create_reviews(self, products, user, fake):
        """Create sample reviews for products."""
        review_count = 0
        sample_titles = [
            'Excellent quality!',
            'Great value for money',
            'Very satisfied',
            'Highly recommended',
            'Perfect product',
            'Best in category',
            'Worth the price',
            'Fresh and good',
            'Impressed with quality',
            'Will buy again',
        ]

        sample_comments = [
            'Amazing product, very satisfied with the purchase. Will definitely buy again.',
            'Great quality and excellent delivery. Highly recommended!',
            'Perfect! Just what I was looking for. Arrived in perfect condition.',
            'Excellent value for money. Product quality is outstanding.',
            'Very happy with this purchase. Fast delivery too!',
            'Best product in this category. Highly recommended.',
            'Great taste and freshness. Will order again soon.',
            'Excellent service and product quality. Keep it up!',
            'Impressed with the quality and freshness. Great deal!',
            'Perfect purchase! Quality is top-notch. Recommended!',
        ]

        for product in random.sample(products, min(len(products) // 2, 60)):
            for _ in range(random.randint(1, 3)):
                try:
                    rating = random.randint(3, 5)
                    title = random.choice(sample_titles)
                    comment = random.choice(sample_comments)

                    review, created = ProductReview.objects.get_or_create(
                        product=product,
                        user=user,
                        defaults={
                            'rating': rating,
                            'title': title,
                            'comment': comment,
                            'is_verified_purchase': True,
                            'helpful_count': random.randint(0, 50),
                        }
                    )

                    if created:
                        review_count += 1
                        # Update product rating based on reviews
                        self._update_product_rating(product)
                except Exception:
                    pass  # Skip if unique constraint fails

        return review_count

    def _update_product_rating(self, product):
        """Update product rating based on reviews."""
        reviews = product.reviews.all()
        if reviews.exists():
            avg_rating = sum(r.rating for r in reviews) / reviews.count()
            product.rating = Decimal(str(avg_rating)).quantize(Decimal('0.01'))
            product.total_reviews = reviews.count()
            product.save()

    def _create_offers(self, products, categories):
        """Create sample offers."""
        offer_count = 0
        now = timezone.now()

        offer_names = [
            'Weekend Special',
            'Flash Sale',
            'Limited Time Offer',
            'Fresh Harvest Deal',
            'Bulk Buy Discount',
            'Seasonal Special',
            'Member Exclusive',
            'Super Saver',
        ]

        # Create category-wide offers
        for category in random.sample(list(categories.values()), min(5, len(categories))):
            offer_name = random.choice(offer_names)
            offer, created = Offer.objects.get_or_create(
                name=f"{offer_name} - {category.name}",
                category=category,
                defaults={
                    'description': f"Great savings on {category.name} products. Limited time!",
                    'offer_type': 'percentage',
                    'discount_value': Decimal(str(random.choice([10, 15, 20, 25]))),
                    'start_date': now,
                    'end_date': now + timedelta(days=random.randint(7, 30)),
                    'is_active': True,
                    'is_featured': random.choice([True, False]),
                }
            )
            if created:
                offer_count += 1

        # Create product-specific offers
        for product in random.sample(products, min(15, len(products))):
            offer, created = Offer.objects.get_or_create(
                name=f"Special {product.name}",
                defaults={
                    'description': f"Exclusive offer on {product.name}",
                    'offer_type': random.choice(['percentage', 'fixed']),
                    'discount_value': Decimal(str(random.choice([50, 100, 150, 200]))),
                    'start_date': now,
                    'end_date': now + timedelta(days=random.randint(3, 14)),
                    'is_active': True,
                    'min_purchase_amount': Decimal('0'),
                }
            )
            if created:
                offer.products.add(product)
                offer_count += 1

        return offer_count

    def _mark_featured_products(self, products):
        """Mark some products as featured."""
        featured_count = 0
        for product in random.sample(products, min(15, len(products))):
            product.is_featured = True
            product.save()
            featured_count += 1

        return featured_count

    def _create_product_images(self, products):
        """Create placeholder images for products."""
        images_count = 0
        for product in products:
            # Skip if product already has images
            if product.images.exists():
                continue

            # Create placeholder image
            image_file = create_placeholder_image(
                text=product.name,
                category=product.category.name if product.category else 'Products'
            )

            product_image, created = ProductImage.objects.get_or_create(
                product=product,
                defaults={
                    'image': image_file,
                    'alt_text': f"Image of {product.name}",
                    'is_primary': True,
                    'display_order': 0,
                }
            )

            if created:
                images_count += 1

        return images_count
