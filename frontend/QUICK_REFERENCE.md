# JLK Grocery React Frontend - Quick Reference

## 📦 Installation & Running

```bash
# Navigate to frontend directory
cd "d:\All Courses\PYTHON CODE\PROJECTSFILE\JLK Grocery\frontend"

# Install dependencies
npm install

# Create .env file
copy .env.example .env

# Start development server (opens at http://localhost:3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📊 Project Statistics

- **Total Files**: 79
- **JSX Components**: 46
- **JavaScript Modules**: 25
- **Configuration Files**: 7
- **CSS/Style Files**: Multiple
- **Documentation**: Comprehensive

## 🗂️ Directory Structure

```
frontend/
├── public/                 # Static files
├── src/
│   ├── components/        # 27 React components
│   │   ├── Auth/         # 4 auth components
│   │   ├── Cart/         # 2 cart components
│   │   ├── Layout/       # 4 layout components
│   │   ├── Products/     # 4 product components
│   │   └── UI/           # 6 reusable UI components
│   ├── hooks/            # 4 custom hooks
│   ├── pages/            # 24 page components
│   ├── redux/            # 7 redux slices
│   ├── services/         # 7 API services
│   ├── styles/           # Global styles
│   ├── utils/            # 4 utility modules
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── README.md
├── SETUP.md
└── .env.example
```

## 🎯 Key Components

### Pages (24)
- Home, Products, ProductDetails
- Cart, Checkout, PaymentSuccess
- Login, Register, ForgotPassword, ResetPassword
- Dashboard, Profile, Addresses, Orders, Wishlist, Notifications
- AdminDashboard, AdminProducts, AdminOrders, AdminCustomers, AdminAnalytics, AdminCoupons, AdminBanners
- NotFound, Unauthorized

### Components (27)
- Header, Footer, Layout
- Button, Input, Card, Modal, Select, Badge
- ProductCard, ProductGrid, FilterPanel, RatingStars
- CartItem, CartSummary
- ProtectedRoute, LoginForm, RegisterForm, OTPInput

### Hooks (4)
- useAuth() - Authentication
- useCart() - Shopping cart
- useFetch() - Data fetching
- useForm() - Form handling

### Redux Slices (7)
- authSlice - Login, register, logout, password reset
- productSlice - Products, filters, sorting
- cartSlice - Cart items, totals, coupons
- orderSlice - Orders, creation, cancellation
- wishlistSlice - Wishlist items
- notificationSlice - App notifications

### Services (7)
- api.js - Axios configuration with interceptors
- authService.js - Auth endpoints
- productService.js - Product endpoints
- cartService.js - Cart endpoints
- orderService.js - Order endpoints
- wishlistService.js - Wishlist endpoints
- paymentService.js - Payment endpoints

## 🎨 Design System

### Colors
- Primary Green: `#1FAE4B`
- Secondary: `#10B981`
- Danger Red: `#EF4444`
- Warning Orange: `#F59E0B`
- Info Blue: `#3B82F6`

### Fonts
- System font stack (Segoe UI, Roboto, etc.)

### Spacing
- Base: 0.25rem units
- Common: 0.5rem, 0.75rem, 1rem, 1.5rem, 2rem

## 🚀 Features

### User Features
✅ Browse products with filters & search
✅ View product details with ratings
✅ Add/remove from cart
✅ Apply coupon codes
✅ Save items to wishlist
✅ User authentication (register, login, OTP)
✅ Password reset & recovery
✅ Manage profile & addresses
✅ View order history
✅ Track orders
✅ Multiple payment methods

### Admin Features
✅ Admin dashboard with metrics
✅ Product management
✅ Order management
✅ Customer management
✅ Analytics & reports
✅ Coupon management
✅ Banner management

### Technical Features
✅ Responsive design (Mobile, Tablet, Desktop)
✅ Form validation
✅ Error handling & loading states
✅ Toast notifications
✅ Smooth animations
✅ State persistence
✅ API integration ready
✅ Protected routes
✅ Accessibility support

## 📝 Environment Variables

```env
# Required
VITE_API_URL=http://localhost:8000
VITE_API_TIMEOUT=30000

# Optional - Payment
VITE_PAYMENT_PROVIDER=razorpay
VITE_RAZORPAY_KEY=your_key
VITE_STRIPE_PUBLIC_KEY=your_key

# Optional - Analytics
VITE_GOOGLE_ANALYTICS_ID=G-XXXXX

# App Info
VITE_APP_NAME=JLK Grocery
VITE_APP_VERSION=1.0.0
```

## 🔧 NPM Scripts

```bash
npm run dev        # Start dev server
npm run build      # Build for production
npm run preview    # Preview build locally
npm run lint       # Run linter (if added)
npm run lint:fix   # Fix lint errors (if added)
```

## 📂 API Endpoints

All endpoints prefixed with `/api`

### Auth
- POST /auth/login
- POST /auth/register
- POST /auth/verify-otp
- POST /auth/forgot-password
- POST /auth/reset-password/:token
- POST /auth/logout

### Products
- GET /products
- GET /products/:id
- GET /categories
- GET /products/search?q=query

### Cart
- GET /cart
- POST /cart/add
- PUT /cart/:productId
- DELETE /cart/:productId
- POST /cart/coupon
- DELETE /cart/coupon

### Orders
- GET /orders
- GET /orders/:id
- POST /orders
- POST /orders/:id/cancel

### Wishlist
- GET /wishlist
- POST /wishlist
- DELETE /wishlist/:productId

### Payments
- POST /payments/initiate
- POST /payments/verify

## 🎯 Usage Examples

### Using useAuth Hook
```jsx
import { useAuth } from '../hooks/useAuth'

function MyComponent() {
  const { user, isAuthenticated, login, logout } = useAuth()
  
  return (
    <div>
      {isAuthenticated && <p>Welcome {user.firstName}!</p>}
      <button onClick={logout}>Logout</button>
    </div>
  )
}
```

### Using useCart Hook
```jsx
import { useCart } from '../hooks/useCart'

function CartComponent() {
  const { items, total, add, remove } = useCart()
  
  return (
    <div>
      <p>Total: ${total}</p>
      {items.map(item => (
        <button key={item.id} onClick={() => remove(item.id)}>
          Remove {item.name}
        </button>
      ))}
    </div>
  )
}
```

### Using Redux
```jsx
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../redux/productSlice'

function ProductsComponent() {
  const dispatch = useDispatch()
  const { products, loading } = useSelector(state => state.products)
  
  useEffect(() => {
    dispatch(fetchProducts())
  }, [])
  
  return loading ? <div>Loading...</div> : <div>{/* render products */}</div>
}
```

## 🔒 Protected Routes

```jsx
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>

// For admin only
<Route
  path="/admin"
  element={
    <ProtectedRoute requiredRole="admin">
      <AdminDashboard />
    </ProtectedRoute>
  }
/>
```

## 💡 Tips & Tricks

1. **Forms**: Use `useForm` hook for automatic validation
2. **API**: Services handle axios setup, just call them
3. **State**: Redux for global state, useState for local
4. **Auth**: Tokens auto-saved in localStorage
5. **Styling**: Inline styles or Tailwind classes
6. **Errors**: Use `toast.error()` for user feedback

## 📱 Responsive Classes

```css
/* Mobile First Approach */
@media (max-width: 480px) { /* Mobile */ }
@media (max-width: 768px) { /* Tablet */ }
@media (max-width: 1024px) { /* Desktop */ }
@media (min-width: 1024px) { /* Large */ }
```

## 🌟 Best Practices

✅ Use Redux for app-level state
✅ Use useState for component-level state
✅ Use custom hooks for reusable logic
✅ Use services for API calls
✅ Use components for UI pieces
✅ Validate all forms
✅ Handle errors gracefully
✅ Use loading states
✅ Show user feedback (toasts)

## 🚀 Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### GitHub Pages
```bash
# Add to vite.config.js:
# base: '/jlk-grocery-frontend/'
npm run build
```

## 📞 Support Resources

- **Documentation**: README.md, SETUP.md
- **Code Comments**: Inline comments throughout
- **Examples**: Check component implementations
- **Issue Template**: Create GitHub issues

## ✨ Production Checklist

- [ ] Update API URL in .env
- [ ] Set payment gateway keys
- [ ] Configure analytics
- [ ] Test all features
- [ ] Run npm run build
- [ ] Test production build
- [ ] Deploy to server
- [ ] Monitor errors
- [ ] Set up SSL/HTTPS

---

**Ready to launch!** 🚀

For detailed documentation, see README.md
For setup instructions, see SETUP.md
