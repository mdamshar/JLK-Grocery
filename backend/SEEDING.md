# Demo Data Seeding System

## Overview

JLK Grocery includes a comprehensive demo data seeding system designed for development, testing, and demonstrations. This system automatically populates the database with realistic grocery products, categories, offers, and user accounts.

## Purpose

The demo data seeding system is used for:

- **UI Development & Testing**: Test user interfaces with realistic product data
- **Feature Testing**: Validate product filtering, search, and sorting functionality
- **Demo Presentations**: Show working features to stakeholders
- **QA Testing**: Test checkout flows, orders, and payment integrations
- **Performance Testing**: Load test with realistic dataset sizes

## Quick Start

### Basic Seeding

Seed the database with 120 sample products (default):

```bash
python manage.py seed_products
```

### Clear and Reseed

Delete all existing products and create fresh demo data:

```bash
python manage.py seed_products --clear
```

### Custom Product Count

Create a specific number of products:

```bash
python manage.py seed_products --products 200
```

### Combine Options

```bash
# Clear and create 150 new products
python manage.py seed_products --clear --products 150
```

## What Gets Created

### Categories (12 Total)

| Category | Description | Common Products |
|----------|-------------|-----------------|
| Fruits | Fresh and dry fruits | Apple, Mango, Banana, Grapes |
| Vegetables | Fresh vegetables and greens | Tomato, Onion, Spinach, Carrot |
| Dairy & Eggs | Milk and dairy products | Milk, Paneer, Curd, Eggs |
| Bakery | Bread and baked goods | Bread, Buns, Pastries |
| Beverages | Tea, coffee, juices | Tea, Coffee, Juice, Soft Drinks |
| Snacks | Savory and sweet snacks | Chips, Namkeen, Biscuits |
| Rice & Grains | Staple grains | Rice, Wheat, Oats |
| Pulses | Legumes and beans | Dal, Lentils, Beans |
| Cooking Oil | Oils and ghee | Sunflower Oil, Coconut Oil, Ghee |
| Spices | Spices and seasonings | Turmeric, Cumin, Chilli |
| Personal Care | Toiletries and hygiene | Soap, Shampoo, Toothpaste |
| Household Items | Cleaning supplies | Detergent, Bleach, Cleaner |

### Products (100-150 Total)

Each product includes:

```python
{
    "name": "Product Name",
    "description": "Detailed description",
    "price": 150.00,              # Base price
    "discount_percent": 10,        # 0-25% discount
    "stock_quantity": 50,          # 10-500 units
    "rating": 4.25,                # 3.5-5.0 stars
    "sku": "SKU-CAT-0001",
    "unit": "kg" | "liter" | "piece" | "dozen",
    "is_featured": true/false,
    "is_active": true,
    "images": [PlaceholderImage]
}
```

### Product Images

- **Auto-generated**: Placeholder images for all products
- **Category-colored**: Each category has a unique background color
- **Text Overlay**: Product name displayed on image
- **Format**: PNG images (400x400px)

### Sample Users

Two pre-created user accounts for testing:

#### Admin User
```
Email: admin@jlkgrocery.com
Password: admin123
Permissions: Full admin access
```

#### Customer User
```
Email: user@jlkgrocery.com
Password: user123
Permissions: Customer access
```

### Reviews

- **Count**: 60+ total reviews across products
- **Rating**: 3-5 stars (realistic distribution)
- **Content**: Pre-written review titles and comments
- **Features**: Marked as verified purchases

### Offers & Promotions

- **Category Offers**: 5+ offers across categories
- **Product Offers**: 15+ product-specific offers
- **Types**: Percentage discounts, fixed amounts
- **Duration**: 3-30 days validity

### Featured Products

- **Count**: 15 products marked as featured
- **Purpose**: Display on home page
- **Random**: Automatically selected from seeded products

## Placeholder Images

### Color Scheme

Each category has a unique color for its placeholder images:

```python
{
    'Fruits': '#FF6B6B',           # Red
    'Vegetables': '#4ECDC4',       # Teal
    'Dairy & Eggs': '#FFD93D',     # Golden
    'Bakery': '#D4A574',           # Brown
    'Beverages': '#95E1D3',        # Mint
    'Snacks': '#F38181',           # Light Red
    'Rice & Grains': '#C9ADA7',    # Beige
    'Pulses': '#B8860B',           # Dark Goldenrod
    'Cooking Oil': '#FFE4B5',      # Moccasin
    'Spices': '#8B4513',           # Saddle Brown
    'Personal Care': '#DDA0DD',    # Plum
    'Household Items': '#708090'   # Slate Gray
}
```

### Generation

Images are generated using PIL (Pillow) with:

- Category-based background color
- White text displaying product name
- Consistent 400x400px size
- PNG format for quality

## Usage in Development

### Viewing Demo Data

1. **Admin Panel**
   - Go to: `http://localhost:8000/admin/`
   - Login with admin credentials
   - Browse Products and Categories

2. **API Endpoints**
   - Get all products: `GET /api/products/`
   - Get featured: `GET /api/products/featured/`
   - Get by category: `GET /api/categories/{slug}/products/`

3. **Frontend Application**
   - Visit home page
   - Browse product catalog
   - View categories and filters

### Testing Features

#### Search & Filter
```bash
# Test product search
GET /api/products/search/?q=apple

# Test category filter
GET /api/products/?category=1

# Test price range
GET /api/products/search/?min_price=100&max_price=500
```

#### Sorting
```bash
# Sort by price (ascending)
GET /api/products/?ordering=price

# Sort by rating (descending)
GET /api/products/?ordering=-rating

# Sort by newest
GET /api/products/?ordering=-created_at
```

#### Featured & Best-sellers
```bash
# Get featured products
GET /api/products/featured/

# Get best-sellers
GET /api/products/bestsellers/

# Get top-rated
GET /api/products/top_rated/
```

## Database Impact

### Storage Requirements

- **Products**: ~5-10 MB
- **Product Images**: ~10-20 MB
- **Reviews**: ~2-5 MB
- **Total**: ~20-35 MB for ~120 products

### Performance

Seeding with 120 products:
- **Time**: ~10-20 seconds
- **Database Operations**: ~300-400 queries
- **Image Generation**: ~5-10 seconds

## Security & Safety

### Development-Only Execution

The command includes a safety check:

```python
if not settings.DEBUG:
    raise CommandError('This command only runs in DEBUG mode for development/demo.')
```

The command **will not run** if:
- `DEBUG=False` in settings
- Running on production environment

### Data Isolation

Demo data can be easily identified and removed:

```python
# All demo data is created with is_active=True
# Can be filtered/deleted without affecting real data
Product.objects.filter(created_via='demo').delete()
```

## Removing Demo Data

### Method 1: Django Admin Interface

1. Navigate to `/admin/products/product/`
2. Use checkboxes to select all products
3. Choose "Delete selected products"
4. Confirm deletion

### Method 2: Management Command

```bash
# Clear all and reseed fresh
python manage.py seed_products --clear
```

### Method 3: Shell Commands

```bash
python manage.py shell

>>> from products.models import Product, Category
>>> Product.objects.all().delete()
>>> Category.objects.all().delete()
```

### Method 4: Direct Database Query

```sql
DELETE FROM products_product;
DELETE FROM products_category;
```

## Customization

### Modifying Product Count

Edit the command's default:

```python
# In seed_products.py
parser.add_argument(
    '--products',
    type=int,
    default=150,  # Change this value
    help='Number of sample products to create'
)
```

### Adding Custom Categories

```python
def _create_categories(self):
    category_data = [
        {'name': 'Custom Category', 'description': 'Description'},
        # Add more here
    ]
```

### Changing Price Ranges

```python
product_templates = {
    'Fruits': [
        {'name': '{} Apple', 'unit': 'kg', 'price_range': (100, 250)},  # Modify range
    ]
}
```

## Troubleshooting

### Command Not Found

```
Error: No such table: products_product
```

**Solution**: Run migrations first

```bash
python manage.py migrate
```

### DEBUG Mode Not Enabled

```
Error: This command only runs in DEBUG mode for development/demo.
```

**Solution**: Ensure DEBUG=True in .env

```bash
# .env
DEBUG=True
```

### Image Generation Fails

```
Error: cannot identify image file
```

**Solution**: Ensure Pillow is installed

```bash
pip install Pillow
```

### Duplicate Product Names

The command handles duplicates automatically by appending an index:

```python
if Product.objects.filter(name=product_name).exists():
    product_name = f"{product_name} {i}"
```

### Faker Library Missing

```
ModuleNotFoundError: No module named 'faker'
```

**Solution**: Install Faker

```bash
pip install Faker
```

## Performance Tips

### For Large Datasets (500+ products)

1. **Increase batch size**
   ```python
   # Use bulk_create instead of save()
   Product.objects.bulk_create(products, batch_size=100)
   ```

2. **Skip image generation**
   ```bash
   # Comment out _create_product_images() in handle()
   ```

3. **Use SQLite for speed**
   ```bash
   # Set DB_ENGINE=sqlite in .env
   ```

### For Production-like Testing

1. **Use PostgreSQL**
   ```bash
   DB_ENGINE=postgresql
   ```

2. **Enable connection pooling**
   ```python
   # In settings.py
   DATABASES['default']['CONN_MAX_AGE'] = 600
   ```

3. **Create indexes**
   ```bash
   python manage.py migrate
   ```

## Integration with CI/CD

### GitHub Actions Example

```yaml
- name: Seed demo database
  run: |
    python manage.py migrate
    python manage.py seed_products --clear --products 100
```

### Docker Example

```dockerfile
RUN python manage.py migrate
RUN python manage.py seed_products
```

## API Response Examples

### Product List Response

```json
{
  "id": 1,
  "name": "Fresh Apple",
  "slug": "fresh-apple",
  "price": "150.00",
  "discount_percent": "10.00",
  "discount_price": 135.0,
  "category": 1,
  "category_name": "Fruits",
  "primary_image": {
    "id": 1,
    "image": "/media/products/placeholder-fresh-apple.png",
    "image_url": "http://localhost:8000/media/products/placeholder-fresh-apple.png",
    "alt_text": "Image of Fresh Apple",
    "is_primary": true,
    "display_order": 0
  },
  "rating": "4.25",
  "total_reviews": 3,
  "is_featured": true,
  "stock_quantity": 125
}
```

### Product Detail Response

```json
{
  "id": 1,
  "name": "Fresh Apple",
  "slug": "fresh-apple",
  "description": "High-quality Fruits product...",
  "category": 1,
  "category_name": "Fruits",
  "price": "150.00",
  "discount_percent": "10.00",
  "discount_price": 135.0,
  "rating": "4.25",
  "total_reviews": 3,
  "is_featured": true,
  "images": [
    {
      "id": 1,
      "image": "/media/products/placeholder.png",
      "image_url": "http://localhost:8000/media/products/placeholder.png",
      "alt_text": "Image of Fresh Apple",
      "is_primary": true
    }
  ],
  "reviews": [
    {
      "id": 1,
      "rating": 5,
      "title": "Excellent quality!",
      "comment": "Amazing product, very satisfied...",
      "user_name": "Demo Customer",
      "is_verified_purchase": true,
      "created_at": "2024-05-23T10:30:00Z"
    }
  ]
}
```

## Best Practices

### For Development

✓ Run seed command after pulling changes  
✓ Clear demo data periodically to test migrations  
✓ Use demo credentials for manual testing  
✓ Test image handling with demo images  

### For Testing

✓ Seed with realistic product counts (100-200)  
✓ Include reviews for testing rating display  
✓ Use featured products to test homepage  
✓ Test offers with different discount types  

### For Demonstrations

✓ Pre-seed before demo/presentation  
✓ Use clear and reseed for fresh data  
✓ Include variety of products across categories  
✓ Test search with realistic queries  

## Limitations

- **Single User**: All reviews created by same user (demo@example.com)
- **Generic Images**: Placeholder images are auto-generated, not real photos
- **No Real Orders**: Seeding creates products, not order history
- **Development Only**: Cannot be used in production (DEBUG=False)

## FAQ

**Q: Can I use this with production database?**  
A: No, the command explicitly refuses to run when DEBUG=False.

**Q: Will seeding overwrite existing products?**  
A: No, it checks for duplicates by name. Use --clear to delete old data first.

**Q: How long does seeding take?**  
A: Typically 10-20 seconds for 120 products with images.

**Q: Can I customize product data?**  
A: Yes, edit the _create_products() method in the command.

**Q: What if images fail to generate?**  
A: Products are still created, but without images. Add images manually via admin.

**Q: Can I seed with real product images?**  
A: Yes, modify image_utils.py to download images from a source.

## Future Enhancements

- [ ] Support for real image URLs
- [ ] Configurable product data templates
- [ ] Import from CSV
- [ ] Multi-language product names
- [ ] Order history generation for analytics testing
- [ ] Wishlist items for testing
- [ ] Cart items for testing checkout

## Support

For issues or questions about the seeding system:

1. Check the troubleshooting section
2. Review the seed_products.py source code
3. Check Django/DRF documentation
4. Test with SQLite database locally

## License

This seeding system is part of JLK Grocery and follows the same license terms.
