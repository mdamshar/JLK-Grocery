"""
JLK GROCERY API REFERENCE
=========================

Complete API endpoint documentation with request/response examples.

## Base URL
http://localhost:8000/api

## Authentication

All endpoints except login and register require JWT token in Authorization header:
Authorization: Bearer {access_token}

## Content Type
All requests should use: Content-Type: application/json

---

## AUTHENTICATION ENDPOINTS

### 1. Register User
POST /auth/register/

Request:
{
  "email": "user@example.com",
  "first_name": "John",
  "last_name": "Doe",
  "password": "securepass123",
  "password_confirm": "securepass123"
}

Response: 201 Created
{
  "user": {
    "id": 1,
    "email": "user@example.com",
    "first_name": "John",
    "last_name": "Doe"
  },
  "tokens": {
    "access": "eyJ0eXAiOiJKV1QiLCJhbGc...",
    "refresh": "eyJ0eXAiOiJKV1QiLCJhbGc..."
  }
}

### 2. Login
POST /auth/login/

Request:
{
  "email": "user@example.com",
  "password": "securepass123"
}

Response: 200 OK
{
  "user": {...},
  "tokens": {...}
}

### 3. Logout
POST /auth/logout/
(Requires authentication)

Response: 200 OK
{"detail": "Successfully logged out"}

### 4. Change Password
POST /auth/change-password/
(Requires authentication)

Request:
{
  "old_password": "securepass123",
  "new_password": "newpass456",
  "new_password_confirm": "newpass456"
}

Response: 200 OK
{"detail": "Password changed successfully"}

### 5. Password Reset Request
POST /auth/password-reset/

Request:
{
  "email": "user@example.com"
}

Response: 200 OK
{"detail": "Password reset link sent to email"}

### 6. Password Reset Confirm
POST /auth/password-reset-confirm/

Request:
{
  "token": "reset-token-from-email",
  "password": "newpass456",
  "password_confirm": "newpass456"
}

Response: 200 OK
{"detail": "Password reset successfully"}

### 7. Verify Email
POST /auth/verify-email/

Request:
{
  "token": "verification-token-from-email"
}

Response: 200 OK
{"detail": "Email verified successfully"}

---

## PRODUCTS ENDPOINTS

### 1. List Products
GET /products/products/
Query Parameters:
- page: 1
- page_size: 20
- search: "apple"
- category: 1
- discount_percent__gte: 10
- ordering: "-created_at" or "price" or "-price" or "-rating"

Response: 200 OK
{
  "count": 150,
  "next": "http://...",
  "previous": null,
  "page_size": 20,
  "total_pages": 8,
  "current_page": 1,
  "results": [
    {
      "id": 1,
      "name": "Fresh Apple",
      "slug": "fresh-apple",
      "price": "50.00",
      "discount_percent": "10.00",
      "discount_price": "45.00",
      "category": 1,
      "category_name": "Fruits",
      "primary_image": {...},
      "rating": 4.5,
      "total_reviews": 24,
      "is_featured": true,
      "stock_quantity": 100
    }
  ]
}

### 2. Product Details
GET /products/products/{slug}/

Response: 200 OK
{
  "id": 1,
  "name": "Fresh Apple",
  "slug": "fresh-apple",
  "description": "Delicious fresh apples...",
  "category": 1,
  "category_name": "Fruits",
  "price": "50.00",
  "discount_percent": "10.00",
  "discount_price": "45.00",
  "stock_quantity": 100,
  "sku": "APL-001",
  "unit": "kg",
  "rating": 4.5,
  "total_reviews": 24,
  "total_sold": 500,
  "views_count": 1000,
  "images": [
    {
      "id": 1,
      "image": "http://...",
      "alt_text": "Fresh Apples",
      "is_primary": true
    }
  ],
  "reviews": [
    {
      "id": 1,
      "rating": 5,
      "title": "Excellent Quality!",
      "comment": "Very fresh and delicious...",
      "user_name": "John Doe",
      "is_verified_purchase": true,
      "helpful_count": 12,
      "created_at": "2024-01-15T10:30:00Z"
    }
  ]
}

### 3. Featured Products
GET /products/products/featured/

### 4. Best Selling Products
GET /products/products/bestsellers/

### 5. Top Rated Products
GET /products/products/top-rated/

### 6. Search Products
GET /products/products/search/
Query Parameters:
- q: "search term"
- min_price: 10
- max_price: 100
- category: "fruits"
- sort_by: "-rating"

### 7. Add Product Review
POST /products/products/{slug}/reviews/
(Requires authentication)

Request:
{
  "rating": 5,
  "title": "Excellent Product!",
  "comment": "Very satisfied with the quality..."
}

Response: 201 Created
{
  "id": 1,
  "rating": 5,
  "title": "Excellent Product!",
  "comment": "Very satisfied...",
  "user_name": "John Doe",
  "is_verified_purchase": true,
  "helpful_count": 0,
  "created_at": "2024-01-15T10:30:00Z"
}

### 8. Categories
GET /products/categories/

Response: 200 OK
[
  {
    "id": 1,
    "name": "Fruits",
    "slug": "fruits",
    "description": "Fresh fruits",
    "image": "http://...",
    "is_active": true
  }
]

---

## CART ENDPOINTS

### 1. Get Cart
GET /cart/my-cart/
(Requires authentication)

Response: 200 OK
{
  "id": 1,
  "items": [
    {
      "id": 1,
      "product": {...},
      "quantity": 2,
      "unit_price": "45.00",
      "subtotal": "90.00",
      "added_at": "2024-01-15T10:30:00Z"
    }
  ],
  "total_amount": "90.00",
  "item_count": 2,
  "updated_at": "2024-01-15T10:30:00Z"
}

### 2. Add to Cart
POST /cart/add-item/
(Requires authentication)

Request:
{
  "product_id": 1,
  "quantity": 2
}

Response: 201 Created
{...cart details...}

### 3. Update Cart Item
POST /cart/update-item/
(Requires authentication)

Request:
{
  "item_id": 1,
  "quantity": 3
}

Response: 200 OK
{...cart details...}

### 4. Remove Item
DELETE /cart/remove-item/?item_id=1
(Requires authentication)

Response: 200 OK
{...cart details...}

### 5. Clear Cart
DELETE /cart/clear-cart/
(Requires authentication)

Response: 200 OK
{...empty cart...}

---

## ORDERS ENDPOINTS

### 1. List Orders
GET /orders/
(Requires authentication)

Query Parameters:
- status: "pending" | "confirmed" | "shipped" | "delivered"

### 2. Order Details
GET /orders/{id}/
(Requires authentication)

### 3. Cancel Order
POST /orders/{id}/cancel/
(Requires authentication)

Request:
{
  "reason": "Changed my mind"
}

### 4. Mark as Received
POST /orders/{id}/mark-received/
(Requires authentication)

---

## WISHLIST ENDPOINTS

### 1. Get Wishlist
GET /wishlist/my-wishlist/
(Requires authentication)

### 2. Add to Wishlist
POST /wishlist/add-product/
(Requires authentication)

Request:
{
  "product_id": 1
}

### 3. Remove from Wishlist
DELETE /wishlist/remove-product/?product_id=1
(Requires authentication)

### 4. Check if Wishlisted
GET /wishlist/is-wishlisted/?product_id=1
(Requires authentication)

---

## PAYMENTS ENDPOINTS

### 1. Initiate Razorpay Payment
POST /payments/initiate-razorpay/
(Requires authentication)

Request:
{
  "order_id": 1
}

Response: 200 OK
{
  "payment_id": 1,
  "razorpay_order_id": "order_123...",
  "razorpay_key": "rzp_live_...",
  "amount": 5000
}

### 2. Verify Razorpay Payment
POST /payments/verify-razorpay/
(Requires authentication)

Request:
{
  "payment_id": 1,
  "razorpay_payment_id": "pay_123...",
  "razorpay_signature": "signature..."
}

### 3. Create Refund
POST /payments/create-refund/
(Requires authentication)

Request:
{
  "payment_id": 1,
  "reason": "order_cancelled",
  "description": "Customer requested cancellation"
}

---

## COUPONS ENDPOINTS

### 1. Validate Coupon
POST /coupons/validate-coupon/
(Requires authentication)

Request:
{
  "code": "SAVE20",
  "amount": 1000
}

Response: 200 OK
{
  "code": "SAVE20",
  "original_amount": 1000,
  "discount_amount": 200,
  "final_amount": 800,
  "coupon_type": "percentage",
  "description": "20% off on all products"
}

### 2. List Active Coupons
GET /coupons/active-coupons/

---

## NOTIFICATIONS ENDPOINTS

### 1. Get Notifications
GET /notifications/
(Requires authentication)

### 2. Get Unread Notifications
GET /notifications/unread/
(Requires authentication)

### 3. Get Unread Count
GET /notifications/unread-count/
(Requires authentication)

Response: 200 OK
{"unread_count": 5}

### 4. Mark as Read
POST /notifications/{id}/mark-as-read/
(Requires authentication)

### 5. Mark All as Read
POST /notifications/mark-all-as-read/
(Requires authentication)

### 6. Delete All
DELETE /notifications/clear-all/
(Requires authentication)

---

## ANALYTICS ENDPOINTS (Admin Only)

### 1. Sales Overview
GET /analytics/sales-overview/?range=30

Response: 200 OK
{
  "total_sales": 150,
  "total_orders": 150,
  "average_order_value": "666.67",
  "total_revenue": "100000.00"
}

### 2. Top Products
GET /analytics/top-products/?limit=10

### 3. User Analytics
GET /analytics/user-analytics/

### 4. Order Analytics
GET /analytics/order-analytics/

### 5. Revenue Trends
GET /analytics/revenue-trends/?days=30

### 6. Payment Analytics
GET /analytics/payment-analytics/

### 7. Category Performance
GET /analytics/category-performance/

### 8. Customer Insights
GET /analytics/customer-insights/

---

## ERROR RESPONSES

400 Bad Request
{
  "error": true,
  "code": "VALIDATION_ERROR",
  "message": "Invalid input",
  "field": "email"
}

401 Unauthorized
{
  "error": true,
  "code": "AUTHENTICATION_ERROR",
  "message": "Authentication failed"
}

403 Forbidden
{
  "error": true,
  "code": "PERMISSION_DENIED",
  "message": "Permission denied"
}

404 Not Found
{
  "error": true,
  "code": "NOT_FOUND",
  "message": "Resource not found"
}

429 Too Many Requests
{
  "error": true,
  "code": "RATE_LIMIT_EXCEEDED",
  "message": "Rate limit exceeded"
}

---

## PAGINATION

All list endpoints support pagination:
- page: page number (default: 1)
- page_size: items per page (default: 20, max: 100)

Response includes:
{
  "count": total_items,
  "next": next_page_url,
  "previous": previous_page_url,
  "page_size": 20,
  "total_pages": 10,
  "current_page": 1,
  "results": [...]
}

---

## FILTERING & ORDERING

Most list endpoints support filtering:
GET /products/products/?category=1&discount_percent__gte=10

Ordering options:
- price (ascending)
- -price (descending)
- rating (ascending)
- -rating (descending)
- created_at (ascending)
- -created_at (descending)

---

## STATUS CODES

200 OK - Successful request
201 Created - Resource created
204 No Content - Successful delete
400 Bad Request - Validation error
401 Unauthorized - Authentication required
403 Forbidden - Permission denied
404 Not Found - Resource not found
429 Too Many Requests - Rate limited
500 Internal Server Error - Server error

---

## RATE LIMITING

- Anonymous: 100 requests/hour
- Authenticated: 1000 requests/hour

---

## API DOCUMENTATION

Interactive documentation available at:
- Swagger UI: http://localhost:8000/api/docs/
- ReDoc: http://localhost:8000/api/redoc/
"""
