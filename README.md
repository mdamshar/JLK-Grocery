# JLK Grocery E-Commerce Platform - Complete Setup Guide

A complete production-ready grocery e-commerce platform built with **React + Django + PostgreSQL**.

## 📋 Project Structure

```
JLK-Grocery/
├── backend/                          # Django REST API
│   ├── config/                       # Django settings & configuration
│   ├── accounts/                     # User authentication & profiles
│   ├── products/                     # Product catalog
│   ├── orders/                       # Order management
│   ├── payments/                     # Payment processing
│   ├── cart/                         # Shopping cart
│   ├── wishlist/                     # Wishlist functionality
│   ├── coupons/                      # Discount coupons
│   ├── notifications/                # Email & notifications
│   ├── analytics/                    # Admin analytics
│   ├── core/                         # Utilities & helpers
│   ├── media/                        # Uploaded images
│   ├── requirements.txt              # Python dependencies
│   ├── .env                          # Environment variables
│   ├── manage.py                     # Django management script
│   ├── Dockerfile                    # Docker configuration
│   └── docker-compose.yml            # Docker compose file
│
├── frontend/                         # React + Vite application
│   ├── src/
│   │   ├── pages/                    # Page components
│   │   ├── components/               # Reusable components
│   │   ├── redux/                    # State management
│   │   ├── services/                 # API services
│   │   ├── hooks/                    # Custom hooks
│   │   ├── utils/                    # Utilities
│   │   ├── styles/                   # CSS files
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/                       # Static assets
│   ├── package.json                  # NPM dependencies
│   ├── vite.config.js                # Vite configuration
│   ├── tailwind.config.js            # Tailwind config
│   ├── .env.example
│   └── index.html
│
├── README.md                         # This file
├── QUICKSTART.md                     # Quick setup guide
└── docker-compose.yml                # Root docker compose
```

## 🚀 Quick Start (5 Minutes)

### Backend Setup

```bash
# 1. Navigate to backend directory
cd backend

# 2. Create virtual environment
python -m venv venv

# 3. Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# 4. Install dependencies
pip install -r requirements.txt

# 5. Create .env file
copy .env.example .env
# Edit .env with your database credentials and API keys

# 6. Run migrations
python manage.py migrate

# 7. Create superuser
python manage.py createsuperuser

# 8. Load sample data (optional)
python manage.py loaddata samples.json

# 9. Run development server
python manage.py runserver
```

**Backend will be available at:** http://localhost:8000

### Frontend Setup

```bash
# 1. Navigate to frontend directory
cd frontend

# 2. Install dependencies
npm install

# 3. Create .env file
copy .env.example .env

# 4. Start development server
npm run dev
```

**Frontend will be available at:** http://localhost:5173

## 🗄️ Database Setup (PostgreSQL)

```bash
# Install PostgreSQL
# Windows: https://www.postgresql.org/download/windows/
# Mac: brew install postgresql
# Linux: sudo apt-get install postgresql

# Start PostgreSQL service
# Windows: Services -> PostgreSQL
# Mac/Linux: brew services start postgresql (or sudo systemctl start postgresql)

# Create database
createdb jlk_grocery_db

# Optional: Create database user
createuser jlk_user --pwprompt
```

Update `.env` with your database credentials:
```env
DB_NAME=jlk_grocery_db
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
```

## 🔧 Environment Configuration

### Backend (.env)

```env
# Django Settings
DEBUG=True
SECRET_KEY=your-secret-key-here
ALLOWED_HOSTS=localhost,127.0.0.1

# Database
DB_ENGINE=django.db.backends.postgresql
DB_NAME=jlk_grocery_db
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
DB_PORT=5432

# JWT
JWT_SECRET=your-jwt-secret

# CORS
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000

# Email Configuration
EMAIL_BACKEND=django.core.mail.backends.smtp.EmailBackend
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USE_TLS=True
EMAIL_HOST_USER=your-email@gmail.com
EMAIL_HOST_PASSWORD=your-app-password
DEFAULT_FROM_EMAIL=noreply@jlkgrocery.com

# Payment Gateways
STRIPE_PUBLIC_KEY=pk_test_xxxxx
STRIPE_SECRET_KEY=sk_test_xxxxx

RAZORPAY_KEY_ID=your-key-id
RAZORPAY_KEY_SECRET=your-key-secret

# Celery & Redis
CELERY_BROKER_URL=redis://localhost:6379/0
CELERY_RESULT_BACKEND=redis://localhost:6379/0
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:8000/api
VITE_API_TIMEOUT=30000
```

## 📦 Installing Additional Dependencies

### Add Python Package
```bash
cd backend
pip install package_name
pip freeze > requirements.txt
```

### Add NPM Package
```bash
cd frontend
npm install package-name
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
python manage.py test
```

### Frontend Tests
```bash
cd frontend
npm run test
```

## 🏗️ Building for Production

### Backend Build
```bash
cd backend
python manage.py collectstatic --noinput
gunicorn config.wsgi:application --bind 0.0.0.0:8000
```

### Frontend Build
```bash
cd frontend
npm run build
# Output in dist/ directory
```

## 🐳 Docker Setup

### Using Docker Compose

```bash
# Build images
docker-compose build

# Start services
docker-compose up

# Stop services
docker-compose down

# View logs
docker-compose logs -f
```

**Services started:**
- Backend: http://localhost:8000
- Frontend: http://localhost:3000
- PostgreSQL: localhost:5432
- Redis: localhost:6379

## 📚 API Documentation

### Available at:
- **Swagger UI:** http://localhost:8000/api/docs/
- **ReDoc:** http://localhost:8000/api/redoc/

### Main Endpoints

**Authentication:**
- `POST /api/auth/register/` - User registration
- `POST /api/auth/login/` - User login
- `POST /api/auth/logout/` - User logout
- `POST /api/auth/refresh/` - Refresh JWT token

**Products:**
- `GET /api/products/` - List all products
- `GET /api/products/{id}/` - Product details
- `GET /api/products?search=coffee` - Search products
- `GET /api/products?category=1` - Filter by category

**Cart:**
- `GET /api/cart/` - Get cart
- `POST /api/cart/add/` - Add to cart
- `PUT /api/cart/items/{id}/` - Update quantity
- `DELETE /api/cart/items/{id}/` - Remove from cart

**Orders:**
- `POST /api/orders/` - Create order
- `GET /api/orders/` - List orders
- `GET /api/orders/{id}/` - Order details

**Wishlist:**
- `GET /api/wishlist/` - Get wishlist
- `POST /api/wishlist/add/` - Add to wishlist
- `DELETE /api/wishlist/{id}/` - Remove from wishlist

See API_REFERENCE.md for complete documentation.

## 🔐 Security Checklist

Before deploying to production:

- [ ] Change `SECRET_KEY` in Django settings
- [ ] Set `DEBUG=False`
- [ ] Update `ALLOWED_HOSTS`
- [ ] Update `CORS_ALLOWED_ORIGINS` with your domain
- [ ] Configure email credentials
- [ ] Set payment gateway keys (Stripe/Razorpay)
- [ ] Enable HTTPS
- [ ] Setup database backups
- [ ] Configure logging and monitoring
- [ ] Update database password
- [ ] Configure CDN for media files
- [ ] Setup rate limiting
- [ ] Configure CSRF protection
- [ ] Setup security headers

## 🚀 Deployment Guide

### Deploy Backend (Gunicorn + Nginx)

1. **Install dependencies**
   ```bash
   pip install gunicorn nginx
   ```

2. **Create systemd service**
   ```bash
   sudo nano /etc/systemd/system/jlk-grocery.service
   ```

3. **Configure Nginx**
   ```bash
   sudo nano /etc/nginx/sites-available/jlk-grocery
   ```

4. **Start services**
   ```bash
   sudo systemctl start jlk-grocery
   sudo systemctl start nginx
   ```

See DEPLOYMENT.md for detailed instructions.

### Deploy Frontend (Vercel/Netlify)

1. **Build project**
   ```bash
   npm run build
   ```

2. **Deploy dist/ folder**
   - Vercel: `vercel deploy`
   - Netlify: Drag & drop `dist/` folder

## 📞 Support & Troubleshooting

### Common Issues

**"ModuleNotFoundError: No module named 'django'"**
```bash
cd backend
pip install -r requirements.txt
```

**"Cannot connect to PostgreSQL"**
- Ensure PostgreSQL is running
- Check database credentials in .env
- Verify DB_HOST and DB_PORT

**"Port 8000 already in use"**
```bash
lsof -i :8000  # Find process
kill -9 <PID>  # Kill process
```

**"CORS error"**
- Update `CORS_ALLOWED_ORIGINS` in backend .env
- Restart Django server

**"npm install fails"**
```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

## 📖 Additional Documentation

- **QUICKSTART.md** - 5-minute setup
- **API_REFERENCE.md** - Complete API documentation
- **DEPLOYMENT.md** - Production deployment guide
- **ARCHITECTURE.md** - System architecture
- **CONTRIBUTING.md** - Contributing guidelines

## 🎨 Branding

**Website Name:** JLK Grocery

**Tagline:** Fresh Grocery Delivered Fast

**Primary Color:** #1FAE4B (Green)

**Secondary Color:** #FFFFFF (White)

**Logo:** JLK Grocery

## 📊 Key Features

### User Features
- ✅ User authentication & profile management
- ✅ Product browsing with advanced search & filters
- ✅ Shopping cart & wishlist
- ✅ Complete checkout flow
- ✅ Multiple payment options (Razorpay, Stripe, COD)
- ✅ Order tracking
- ✅ Email notifications
- ✅ Address management
- ✅ Order history

### Admin Features
- ✅ Dashboard with analytics
- ✅ Product management (CRUD)
- ✅ Order management
- ✅ Customer management
- ✅ Category management
- ✅ Coupon management
- ✅ Banner management
- ✅ Revenue reports
- ✅ Stock management

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔄 Maintenance

### Daily
- Monitor error logs
- Check system health

### Weekly
- Backup database
- Review analytics

### Monthly
- Update dependencies
- Performance optimization
- Security patches

## 📜 License

Proprietary - All rights reserved

## 👥 Contact

**Support:** support@jlkgrocery.com

**Website:** www.jlkgrocery.com

---

**Last Updated:** May 23, 2026

**Version:** 1.0.0

**Status:** ✅ Production Ready
