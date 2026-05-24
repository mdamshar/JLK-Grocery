# JLK Grocery API Reference

Complete REST API documentation for JLK Grocery e-commerce platform.

**Base URL:** `http://localhost:8000/api`

**Response Format:** JSON

**Authentication:** JWT Token in Authorization header

```
Authorization: Bearer <access_token>
```

---

## 📋 Table of Contents

1. [Authentication](#authentication)
2. [Products](#products)
3. [Cart](#cart)
4. [Orders](#orders)
5. [Wishlist](#wishlist)
6. [Payments](#payments)
7. [Users](#users)
8. [Admin](#admin)

---

## Authentication

### Register

**POST** `/auth/register/`

Create a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123",
  "first_name": "John",
  "last_name": "Doe",
  "phone": "+1234567890"
}
```

**Response (201):**
```json
{
  "id": 1,
  "email": "user@example.com",
  "first_name": "John",
  "last_name": "Doe",
  "message": "Registration successful. Please verify your email."
}
```

---

### Login

**POST** `/auth/login/`

Authenticate user and get JWT tokens.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123"
}
```

**Response (200):**
```json
{
  "access": "eyJ0eXAiOiJKV1QiLC...",
  "refresh": "eyJ0eXAiOiJKV1QiLC...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "first_name": "John"
  }
}
```

---

### Refresh Token

**POST** `/auth/refresh/`

Refresh access token using refresh token.

**Request Body:**
```json
{
  "refresh": "eyJ0eXAiOiJKV1QiLC..."
}
```

**Response (200):**
```json
{
  "access": "eyJ0eXAiOiJKV1QiLC..."
}
```

---

### Logout

**POST** `/auth/logout/`

Logout user and blacklist tokens.

**Headers:** `Authorization: Bearer <access_token>`

**Response (200):**
```json
{
  "message": "Successfully logged out"
}
```

---

### Verify Email

**POST** `/auth/verify-email/`

Verify email with OTP.

**Request Body:**
```json
{
  "email": "user@example.com",
  "otp": "123456"
}
```

**Response (200):**
```json
{
  "message": "Email verified successfully"
}
```

---

## Products

### List Products

**GET** `/products/`

Get paginated list of products with filtering and sorting.

**Query Parameters:**
- `page` (integer) - Page number (default: 1)
- `page_size` (integer) - Results per page (default: 10)
- `search` (string) - Search query
- `category` (integer) - Category ID
- `min_price` (decimal) - Minimum price
- `max_price` (decimal) - Maximum price
- `rating` (float) - Minimum rating
- `ordering` (string) - Sort field: `name`, `-price`, `rating`, `-created_at`

**Example:**
```
GET /products/?search=coffee&min_price=100&max_price=500&ordering=-price
```

**Response (200):**
```json
{
  "count": 150,
  "next": "http://localhost:8000/api/products/?page=2",
  "previous": null,
  "results": [
    {
      "id": 1,
      "name": "Arabica Coffee Beans",
      "slug": "arabica-coffee-beans",
      "description": "Premium Arabica coffee...",
      "price": "450.00",
      "discount_price": "399.00",
      "stock": 50,
      "rating": 4.5,
      "reviews_count": 12,
      "category": "Coffee",
      "images": [
        {
          "id": 1,
          "image": "http://localhost:8000/media/products/coffee.jpg"
        }
      ],
      "is_in_wishlist": false
    }
  ]
}
```

---

### Get Product Details

**GET** `/products/{id}/`

Get detailed information about a specific product.

**Response (200):**
```json
{
  "id": 1,
  "name": "Arabica Coffee Beans",
  "slug": "arabica-coffee-beans",
  "description": "Premium Arabica coffee beans sourced from Ethiopian highlands",
  "price": "450.00",
  "discount_price": "399.00",
  "stock": 50,
  "category": {
    "id": 1,
    "name": "Coffee"
  },
  "sku": "COFFEE-ARABICA-001",
  "rating": 4.5,
  "reviews_count": 12,
  "images": [
    {
      "id": 1,
      "image": "http://localhost:8000/media/products/coffee.jpg"
    }
  ],
  "reviews": [
    {
      "id": 1,
      "user": "John Doe",
      "rating": 5,
      "comment": "Excellent quality!",
      "created_at": "2026-05-23T10:00:00Z"
    }
  ],
  "is_in_wishlist": false,
  "availability": "in_stock",
  "created_at": "2026-05-20T08:00:00Z"
}
```

---

## Cart

### Get Cart

**GET** `/cart/`

Get current user's shopping cart.

**Headers:** `Authorization: Bearer <access_token>`

**Response (200):**
```json
{
  "id": 1,
  "user": 1,
  "items": [
    {
      "id": 1,
      "product": {
        "id": 1,
        "name": "Arabica Coffee Beans",
        "price": "450.00",
        "discount_price": "399.00",
        "image": "http://localhost:8000/media/products/coffee.jpg"
      },
      "quantity": 2,
      "subtotal": "798.00"
    }
  ],
  "total_items": 2,
  "subtotal": "798.00",
  "delivery_charge": "50.00",
  "coupon_discount": "0.00",
  "total": "848.00",
  "coupon": null
}
```

---

### Add to Cart

**POST** `/cart/add/`

Add product to cart.

**Headers:** `Authorization: Bearer <access_token>`

**Request Body:**
```json
{
  "product": 1,
  "quantity": 2
}
```

**Response (201):**
```json
{
  "id": 1,
  "product": {
    "id": 1,
    "name": "Arabica Coffee Beans"
  },
  "quantity": 2,
  "subtotal": "798.00"
}
```

---

### Update Cart Item

**PUT** `/cart/items/{item_id}/`

Update quantity of cart item.

**Headers:** `Authorization: Bearer <access_token>`

**Request Body:**
```json
{
  "quantity": 5
}
```

**Response (200):**
```json
{
  "id": 1,
  "product": {
    "id": 1,
    "name": "Arabica Coffee Beans"
  },
  "quantity": 5,
  "subtotal": "1995.00"
}
```

---

### Remove from Cart

**DELETE** `/cart/items/{item_id}/`

Remove item from cart.

**Headers:** `Authorization: Bearer <access_token>`

**Response (204)** - No content

---

### Apply Coupon

**POST** `/cart/apply-coupon/`

Apply discount coupon to cart.

**Headers:** `Authorization: Bearer <access_token>`

**Request Body:**
```json
{
  "coupon_code": "SAVE10"
}
```

**Response (200):**
```json
{
  "message": "Coupon applied successfully",
  "discount": "79.80",
  "total": "768.20"
}
```

---

## Orders

### Create Order

**POST** `/orders/`

Create a new order from cart.

**Headers:** `Authorization: Bearer <access_token>`

**Request Body:**
```json
{
  "address_id": 1,
  "shipping_method": "standard",
  "notes": "Please deliver carefully"
}
```

**Response (201):**
```json
{
  "id": 1,
  "order_number": "ORD-20260523-001",
  "user": 1,
  "status": "pending",
  "items": [
    {
      "id": 1,
      "product": "Arabica Coffee Beans",
      "quantity": 2,
      "price": "399.00",
      "subtotal": "798.00"
    }
  ],
  "address": {
    "id": 1,
    "full_address": "123 Main St, City",
    "city": "City",
    "state": "State",
    "postal_code": "12345"
  },
  "shipping_method": "standard",
  "subtotal": "798.00",
  "delivery_charge": "50.00",
  "tax": "79.80",
  "discount": "79.80",
  "total": "848.00",
  "payment_status": "pending",
  "created_at": "2026-05-23T10:00:00Z",
  "updated_at": "2026-05-23T10:00:00Z"
}
```

---

### List Orders

**GET** `/orders/`

Get user's order history.

**Headers:** `Authorization: Bearer <access_token>`

**Query Parameters:**
- `page` (integer) - Page number
- `status` (string) - Filter by status: `pending`, `confirmed`, `shipped`, `delivered`, `cancelled`
- `ordering` (string) - Sort by: `-created_at` (most recent first)

**Response (200):**
```json
{
  "count": 5,
  "next": null,
  "previous": null,
  "results": [
    {
      "id": 1,
      "order_number": "ORD-20260523-001",
      "status": "delivered",
      "total": "848.00",
      "items_count": 2,
      "created_at": "2026-05-23T10:00:00Z"
    }
  ]
}
```

---

### Get Order Details

**GET** `/orders/{id}/`

Get detailed information about a specific order.

**Headers:** `Authorization: Bearer <access_token>`

**Response (200):** Same as Create Order response

---

## Wishlist

### Get Wishlist

**GET** `/wishlist/`

Get user's wishlist.

**Headers:** `Authorization: Bearer <access_token>`

**Response (200):**
```json
{
  "count": 3,
  "results": [
    {
      "id": 1,
      "product": {
        "id": 2,
        "name": "Robusta Coffee",
        "price": "350.00",
        "image": "http://localhost:8000/media/products/robusta.jpg"
      },
      "added_at": "2026-05-22T10:00:00Z"
    }
  ]
}
```

---

### Add to Wishlist

**POST** `/wishlist/`

Add product to wishlist.

**Headers:** `Authorization: Bearer <access_token>`

**Request Body:**
```json
{
  "product": 2
}
```

**Response (201):**
```json
{
  "id": 1,
  "product": 2,
  "added_at": "2026-05-23T10:00:00Z"
}
```

---

### Remove from Wishlist

**DELETE** `/wishlist/{product_id}/`

Remove product from wishlist.

**Headers:** `Authorization: Bearer <access_token>`

**Response (204)** - No content

---

## Payments

### Initiate Razorpay Payment

**POST** `/payments/razorpay/create/`

Create Razorpay payment order.

**Headers:** `Authorization: Bearer <access_token>`

**Request Body:**
```json
{
  "order_id": 1
}
```

**Response (200):**
```json
{
  "razorpay_order_id": "order_1234567890",
  "amount": 84800,
  "currency": "INR"
}
```

---

### Verify Razorpay Payment

**POST** `/payments/razorpay/verify/`

Verify Razorpay payment.

**Headers:** `Authorization: Bearer <access_token>`

**Request Body:**
```json
{
  "razorpay_order_id": "order_1234567890",
  "razorpay_payment_id": "pay_1234567890",
  "razorpay_signature": "signature_hash"
}
```

**Response (200):**
```json
{
  "message": "Payment verified successfully",
  "order_id": 1,
  "status": "paid"
}
```

---

## Users

### Get Profile

**GET** `/users/profile/`

Get current user's profile.

**Headers:** `Authorization: Bearer <access_token>`

**Response (200):**
```json
{
  "id": 1,
  "email": "user@example.com",
  "first_name": "John",
  "last_name": "Doe",
  "phone": "+1234567890",
  "date_joined": "2026-05-20T08:00:00Z"
}
```

---

### Update Profile

**PUT** `/users/profile/`

Update user profile.

**Headers:** `Authorization: Bearer <access_token>`

**Request Body:**
```json
{
  "first_name": "John",
  "last_name": "Doe",
  "phone": "+1234567890"
}
```

**Response (200):** Same as Get Profile response

---

### List Addresses

**GET** `/users/addresses/`

Get user's saved addresses.

**Headers:** `Authorization: Bearer <access_token>`

**Response (200):**
```json
{
  "count": 2,
  "results": [
    {
      "id": 1,
      "type": "home",
      "street": "123 Main St",
      "city": "City",
      "state": "State",
      "postal_code": "12345",
      "is_default": true
    }
  ]
}
```

---

### Create Address

**POST** `/users/addresses/`

Add new address.

**Headers:** `Authorization: Bearer <access_token>`

**Request Body:**
```json
{
  "type": "home",
  "street": "123 Main St",
  "city": "City",
  "state": "State",
  "postal_code": "12345",
  "country": "Country",
  "is_default": true
}
```

**Response (201):** Same as List Addresses item

---

## Admin

### Dashboard Analytics

**GET** `/admin/analytics/dashboard/`

Get dashboard analytics (admin only).

**Headers:** `Authorization: Bearer <admin_token>`

**Response (200):**
```json
{
  "total_revenue": "50000.00",
  "total_orders": 100,
  "total_customers": 50,
  "average_order_value": "500.00",
  "orders_today": 5,
  "new_customers_today": 2,
  "top_products": [
    {
      "id": 1,
      "name": "Arabica Coffee",
      "sales": 25
    }
  ],
  "recent_orders": [
    {
      "id": 1,
      "order_number": "ORD-20260523-001",
      "customer": "John Doe",
      "total": "848.00",
      "status": "delivered"
    }
  ]
}
```

---

## Error Responses

### 400 Bad Request

```json
{
  "error": "Invalid request data",
  "details": {
    "field_name": ["Error message"]
  }
}
```

### 401 Unauthorized

```json
{
  "detail": "Authentication credentials were not provided."
}
```

### 403 Forbidden

```json
{
  "detail": "You do not have permission to perform this action."
}
```

### 404 Not Found

```json
{
  "detail": "Not found."
}
```

### 500 Internal Server Error

```json
{
  "error": "Internal server error",
  "message": "An error occurred while processing your request"
}
```

---

## Rate Limiting

API requests are rate limited:

- **Anonymous users:** 100 requests per hour
- **Authenticated users:** 1000 requests per hour
- **API endpoints:** 100 requests per minute per IP

Rate limit headers:
```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1234567890
```

---

## Testing with cURL

### Example: Get Products

```bash
curl -X GET "http://localhost:8000/api/products/" \
  -H "Accept: application/json"
```

### Example: Login

```bash
curl -X POST "http://localhost:8000/api/auth/login/" \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

### Example: Add to Cart (with authentication)

```bash
curl -X POST "http://localhost:8000/api/cart/add/" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"product":1,"quantity":2}'
```

---

## API Documentation Interactive

Visit **http://localhost:8000/api/docs/** for interactive Swagger documentation where you can test all endpoints directly.

---

**Last Updated:** May 23, 2026  
**Version:** 1.0.0
