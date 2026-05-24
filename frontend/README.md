# JLK Grocery - React Frontend

A complete, production-ready React e-commerce frontend for JLK Grocery platform.

## 🚀 Features

- **User Authentication**: Login, Register, OTP Verification, Password Reset
- **Product Management**: Browse, Filter, Search, View Details
- **Shopping Cart**: Add/Remove Items, Update Quantities, Apply Coupons
- **Wishlist**: Save Favorite Products
- **Orders**: View Order History, Track Status
- **User Profile**: Manage Personal Information
- **Payment Integration**: Razorpay, Stripe, UPI, COD
- **Admin Dashboard**: Product, Order, Customer Management
- **Responsive Design**: Mobile, Tablet, Desktop
- **Dark Mode Ready**: Support for theme switching

## 📋 Prerequisites

- Node.js 16+
- npm or yarn
- Modern web browser

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/jlk-grocery-frontend.git
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```
   Update the environment variables with your values:
   ```
   VITE_API_URL=http://localhost:8000
   VITE_API_TIMEOUT=30000
   VITE_RAZORPAY_KEY=your_razorpay_key
   VITE_STRIPE_PUBLIC_KEY=your_stripe_key
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```
   The application will open at `http://localhost:3000`

## 📁 Project Structure

```
frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── Auth/          # Authentication components
│   │   ├── Cart/          # Cart components
│   │   ├── Home/          # Home page sections
│   │   ├── Layout/        # Header, Footer, Navbar
│   │   ├── Products/      # Product cards, filters
│   │   ├── UI/            # Reusable UI components
│   │   └── Admin/         # Admin components
│   ├── hooks/             # Custom React hooks
│   ├── pages/             # Page components
│   ├── redux/             # Redux store and slices
│   ├── services/          # API service layers
│   ├── styles/            # Global styles
│   ├── utils/             # Utility functions
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎨 Design System

- **Colors**: Green (#1FAE4B) primary, White backgrounds
- **Typography**: System fonts (Segoe UI, Roboto, etc.)
- **Spacing**: 0.25rem base unit
- **Breakpoints**: Mobile (480px), Tablet (768px), Desktop (1024px)

## 🔌 API Endpoints

Base URL: `http://localhost:8000/api`

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/verify-otp` - OTP verification
- `POST /auth/forgot-password` - Request password reset
- `POST /auth/reset-password/:token` - Reset password
- `POST /auth/logout` - User logout

### Products
- `GET /products` - List products
- `GET /products/:id` - Get product details
- `GET /categories` - List categories
- `GET /products/search?q=query` - Search products

### Cart
- `GET /cart` - Get cart
- `POST /cart/add` - Add item to cart
- `PUT /cart/:productId` - Update cart item
- `DELETE /cart/:productId` - Remove from cart
- `POST /cart/coupon` - Apply coupon

### Orders
- `GET /orders` - List user orders
- `GET /orders/:id` - Get order details
- `POST /orders` - Create order
- `POST /orders/:id/cancel` - Cancel order

### Wishlist
- `GET /wishlist` - Get wishlist
- `POST /wishlist` - Add to wishlist
- `DELETE /wishlist/:productId` - Remove from wishlist

### Payments
- `POST /payments/initiate` - Initiate payment
- `POST /payments/verify` - Verify payment

## 🏗️ State Management

Redux Toolkit is used for state management:

- **auth**: User authentication state
- **products**: Product catalog state
- **cart**: Shopping cart state
- **orders**: Order management state
- **wishlist**: Wishlist state
- **notifications**: Notifications state

## 🪝 Custom Hooks

- `useAuth()` - Authentication management
- `useCart()` - Cart operations
- `useFetch()` - Data fetching with loading/error states
- `useForm()` - Form handling with validation

## 🛠️ Build & Deployment

### Development
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```
Output: `dist/` folder

### Preview Production Build
```bash
npm run preview
```

## 📦 Key Dependencies

- **React 18**: UI library
- **React Router v6**: Client-side routing
- **Redux Toolkit**: State management
- **Axios**: HTTP client
- **Tailwind CSS**: Utility-first CSS
- **Framer Motion**: Animations
- **React Hook Form**: Form management
- **React Hot Toast**: Notifications
- **Lucide React**: Icons

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus management
- Color contrast compliance
- Screen reader friendly

## 🔒 Security Features

- JWT authentication with bearer tokens
- Protected routes with authentication checks
- CSRF protection ready
- XSS prevention via React's built-in escaping
- Input validation on forms
- Secure password handling

## 📱 Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Use a different port
npm run dev -- --port 3001
```

### Dependencies Issues
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
npm run build -- --debug
```

## 📝 Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 👥 Support

For issues and questions, please open an issue on GitHub or contact support@jlkgrocery.com

## 🚀 Performance Optimizations

- Code splitting with React Router
- Lazy loading of components
- Image optimization
- Bundle size optimization
- Tree shaking of unused code
- Caching strategies

## 📊 Analytics Integration Ready

The app is ready for Google Analytics or other analytics integrations via the `VITE_GOOGLE_ANALYTICS_ID` environment variable.

## 🔄 State Persistence

- User session data persisted in localStorage
- Cart data synced with backend
- Automatic token refresh via API interceptors
