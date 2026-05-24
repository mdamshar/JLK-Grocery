# JLK Grocery Backend

Complete Django backend for JLK Grocery e-commerce platform.

## Features

- **User Management**: Custom user authentication with email verification, password reset
- **Product Catalog**: Categories, products with images, reviews, and ratings
- **Shopping Cart**: Add/remove items, persistent storage
- **Orders**: Order management with status tracking and history
- **Payments**: Razorpay and Stripe integration
- **Wishlist**: Save favorite products
- **Coupons**: Promotional codes with flexible discounts
- **Notifications**: Email notifications and in-app alerts
- **Analytics**: Admin dashboard with sales, user, and order analytics
- **Admin Panel**: Django admin with custom interfaces

## Tech Stack

- Django 4.2
- Django REST Framework
- PostgreSQL
- Celery with Redis
- JWT Authentication
- CORS enabled

## Installation

### Prerequisites

- Python 3.9+
- PostgreSQL
- Redis
- pip/virtualenv

### Setup

1. **Clone and setup virtual environment**
   ```bash
   cd backend
   python -m venv venv
   source venv/Scripts/activate  # Windows
   source venv/bin/activate      # Linux/Mac
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Apply migrations**
   ```bash
   python manage.py migrate
   ```

5. **Create superuser**
   ```bash
   python manage.py createsuperuser
   ```

6. **Run development server**
   ```bash
   python manage.py runserver
   ```

7. **Start Celery worker (in another terminal)**
   ```bash
   celery -A config worker -l info
   ```

8. **Start Celery beat (in another terminal)**
   ```bash
   celery -A config beat -l info
   ```

9. **Seed demo data (Development only - requires DEBUG=True)**
   ```bash
   python manage.py seed_products
   ```

   This creates:
   - 120 sample grocery products across 12 categories
   - Sample users (Admin & Customer accounts - see below)
   - Product reviews and ratings
   - Special offers and promotions
   - Featured products
   - Placeholder product images

   Optional arguments:
   ```bash
   # Clear existing demo data and reseed
   python manage.py seed_products --clear

   # Create specific number of products (default: 120)
   python manage.py seed_products --products 200
   ```

   **Sample User Credentials (for demo/testing):**
   ```
   Admin User:
   Email: admin@jlkgrocery.com
   Password: admin123
   
   Customer User:
   Email: user@jlkgrocery.com
   Password: user123
   ```

   > **Note:** Demo data seeding only works in development mode (DEBUG=True). For production, manually add products via the admin panel.

## API Endpoints

### Authentication
- `POST /api/auth/register/` - Register new user
- `POST /api/auth/login/` - User login
- `POST /api/auth/logout/` - User logout
- `POST /api/auth/change-password/` - Change password
- `POST /api/auth/password-reset/` - Request password reset
- `POST /api/auth/password-reset-confirm/` - Confirm password reset
- `POST /api/auth/verify-email/` - Verify email

### Products
- `GET /api/products/` - List products
- `GET /api/products/{id}/` - Product details
- `GET /api/products/search/` - Search products
- `GET /api/products/featured/` - Featured products
- `GET /api/products/bestsellers/` - Best selling products
- `GET /api/products/top-rated/` - Top rated products
- `POST /api/products/{id}/reviews/` - Add review

### Cart
- `GET /api/cart/my-cart/` - Get cart
- `POST /api/cart/add-item/` - Add to cart
- `POST /api/cart/update-item/` - Update item
- `DELETE /api/cart/remove-item/` - Remove item
- `DELETE /api/cart/clear-cart/` - Clear cart

### Orders
- `GET /api/orders/` - List orders
- `POST /api/orders/` - Create order
- `GET /api/orders/{id}/` - Order details
- `POST /api/orders/{id}/cancel/` - Cancel order
- `POST /api/orders/{id}/mark-received/` - Mark as received

### Wishlist
- `GET /api/wishlist/my-wishlist/` - Get wishlist
- `POST /api/wishlist/add-product/` - Add product
- `DELETE /api/wishlist/remove-product/` - Remove product
- `GET /api/wishlist/is-wishlisted/` - Check if wishlisted

### Payments
- `POST /api/payments/initiate-razorpay/` - Initiate Razorpay payment
- `POST /api/payments/verify-razorpay/` - Verify payment
- `POST /api/payments/create-refund/` - Create refund

### Coupons
- `GET /api/coupons/` - List coupons
- `POST /api/coupons/validate-coupon/` - Validate coupon
- `GET /api/coupons/active-coupons/` - Active coupons

### Notifications
- `GET /api/notifications/` - Get notifications
- `GET /api/notifications/unread/` - Get unread
- `POST /api/notifications/{id}/mark-as-read/` - Mark as read
- `POST /api/notifications/mark-all-as-read/` - Mark all as read

### Analytics (Admin only)
- `GET /api/analytics/sales-overview/` - Sales overview
- `GET /api/analytics/top-products/` - Top products
- `GET /api/analytics/user-analytics/` - User analytics
- `GET /api/analytics/order-analytics/` - Order analytics
- `GET /api/analytics/revenue-trends/` - Revenue trends
- `GET /api/analytics/payment-analytics/` - Payment analytics
- `GET /api/analytics/category-performance/` - Category performance
- `GET /api/analytics/customer-insights/` - Customer insights

## Project Structure

```
backend/
├── config/                 # Django configuration
│   ├── settings.py        # Settings
│   ├── urls.py            # URL routing
│   ├── wsgi.py            # WSGI config
│   ├── asgi.py            # ASGI config
│   └── celery.py          # Celery config
├── accounts/              # User authentication
│   ├── models.py
│   ├── serializers.py
│   ├── views.py
│   ├── urls.py
│   └── admin.py
├── products/              # Product catalog
├── orders/                # Order management
├── cart/                  # Shopping cart
├── wishlist/              # Wishlist
├── payments/              # Payment processing
├── coupons/               # Coupon management
├── notifications/         # Notifications & emails
├── analytics/             # Analytics dashboard
├── core/                  # Core utilities
│   ├── pagination.py
│   ├── permissions.py
│   ├── exceptions.py
│   └── utils.py
├── manage.py              # Django management
├── requirements.txt       # Dependencies
└── .env.example          # Environment template
```

## Database Models

### Accounts
- User (custom auth)
- UserAddress
- UserPreferences
- EmailVerification
- PasswordReset
- UserActivity

### Products
- Category
- Product
- ProductImage
- ProductReview
- ReviewImage
- Offer

### Orders
- Order
- OrderItem
- OrderAddress
- OrderStatusHistory

### Shopping
- Cart
- CartItem
- Wishlist
- WishlistItem

### Payments
- Payment
- Refund

### Promotions
- Coupon
- CouponUsage

### Notifications
- Notification
- EmailTemplate

## Configuration

### Email Setup
1. Use Gmail with App Password
2. Set EMAIL_HOST_USER and EMAIL_HOST_PASSWORD in .env
3. Or use SendGrid/AWS SES

### Payment Gateway
1. Sign up at Razorpay or Stripe
2. Get API keys
3. Add to .env configuration

### Database
1. Create PostgreSQL database
2. Update DB credentials in .env
3. Run migrations

## Production Deployment

1. Set DEBUG=False in .env
2. Use strong SECRET_KEY
3. Configure ALLOWED_HOSTS
4. Enable HTTPS/SSL
5. Use PostgreSQL (not SQLite)
6. Set up Redis for Celery
7. Configure proper email backend
8. Use proper CORS settings
9. Enable security headers
10. Set up monitoring and logging

## Admin Panel

Access at `/admin/` after creating superuser.

## Testing

```bash
python manage.py test
```

## Demo Data Seeding

The application includes a comprehensive demo data seeding system for development and UI testing. This ensures the home page and product catalog are never empty during development.

### Purpose
- **Development Testing**: Test UI with realistic product data
- **Demo Presentations**: Show working application features
- **QA Testing**: Validate product filtering, search, and display functionality
- **Development Preview**: Quickly populate the database for feature testing

### How It Works

The `seed_products` management command generates:

| Item | Count | Details |
|------|-------|---------|
| Categories | 12 | Fruits, Vegetables, Dairy, Bakery, Beverages, Snacks, Rice & Grains, Pulses, Cooking Oil, Spices, Personal Care, Household Items |
| Products | 100-150 | Random grocery items with realistic names, prices, and descriptions |
| Reviews | 60+ | Customer reviews with ratings (3-5 stars) for various products |
| Offers | 20+ | Category-wide and product-specific promotional offers |
| Featured Products | 15 | Highlighted products on the home page |
| Product Images | All | Auto-generated placeholder images with category-based colors |
| Users | 2 | Admin and customer accounts with predefined credentials |

### Usage

```bash
# Seed with default 120 products
python manage.py seed_products

# Clear old data and reseed
python manage.py seed_products --clear

# Create specific number of products
python manage.py seed_products --products 150

# Combine options
python manage.py seed_products --clear --products 200
```

### Key Features

✓ **Category-based Colors**: Each category has a unique color for placeholder images
✓ **Realistic Data**: Uses Faker library for authentic product names and descriptions
✓ **Price Ranges**: Products have realistic prices based on category
✓ **Stock Management**: Random stock quantities (10-500 units)
✓ **Discount Simulation**: Products have various discount percentages
✓ **Featured Products**: Automatically marks best products as featured
✓ **Rating System**: Products have ratings based on customer reviews
✓ **Separation from Production**: Only runs when `DEBUG=True`

### Security & Cleanup

- **Demo Data Only**: All seeded data is clearly marked as demo/development only
- **Easy Removal**: Simply delete products via admin panel
- **Safety Check**: Command refuses to run in production (DEBUG=False)
- **Idempotent**: Can run multiple times without duplication

### Removing Demo Data

Demo data can be easily removed:

**Option 1: Via Django Admin**
1. Go to `/admin/`
2. Select Products and Categories
3. Delete all demo products

**Option 2: Via Management Command**
```bash
# Delete all products and reseed fresh
python manage.py seed_products --clear

# Or manually clear the database
python manage.py shell
>>> from products.models import Product, Category
>>> Product.objects.all().delete()
>>> Category.objects.all().delete()
```

**Option 3: Production Deployment**
- In production, set `DEBUG=False` in `.env`
- Demo data seeding is disabled automatically
- Manually add real products via admin panel

## License

Proprietary - JLK Grocery
