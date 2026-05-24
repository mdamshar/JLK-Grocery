# 🎯 JLK Grocery - Local Testing Quick Access Guide

**Setup Status:** ✅ COMPLETE & RUNNING

---

## 🌐 Quick Access Links

### Frontend (React Application)
**URL:** http://localhost:3000  
**Status:** ✅ Running  
**Port:** 3000 (Vite Dev Server)  
**Hot Reload:** Enabled ✅

### Backend (Django API)
**URL:** http://localhost:8000  
**Status:** ✅ Running  
**Port:** 8000 (Django Development Server)  
**Database:** SQLite (local development)

### Admin Panel
**URL:** http://localhost:8000/admin/  
**Username:** `admin@jlkgrocery.com`  
**Password:** `Admin@123456`  
**Status:** ✅ Accessible

### API Documentation
**Swagger UI:** http://localhost:8000/api/docs/  
**ReDoc:** http://localhost:8000/api/redoc/  
**Status:** ✅ Interactive API testing available

---

## 📋 Testing Checklist

### Frontend Tests
- [ ] Visit http://localhost:3000 in your browser
- [ ] See the home page with hero slider
- [ ] Navigate through different pages using menu
- [ ] Try searching for products
- [ ] Add products to cart
- [ ] View cart page
- [ ] Try user profile page
- [ ] Check responsive design (resize browser)

### Backend Tests
- [ ] Visit http://localhost:8000/api/docs/
- [ ] View all available API endpoints
- [ ] Try testing endpoints with Swagger
- [ ] Visit http://localhost:8000/admin/
- [ ] Login with admin credentials
- [ ] Create test products
- [ ] Create test categories
- [ ] Create test users

### API Endpoint Tests
Use these to test core functionality:

**1. Get Products List**
```
GET http://localhost:8000/api/products/
```

**2. Get Product Details**
```
GET http://localhost:8000/api/products/1/
```

**3. Search Products**
```
GET http://localhost:8000/api/products/?search=coffee
```

**4. Filter by Price**
```
GET http://localhost:8000/api/products/?min_price=100&max_price=500
```

**5. Filter by Category**
```
GET http://localhost:8000/api/products/?category=1
```

---

## 🔑 Test Credentials

### Admin Account
- **Email:** `admin@jlkgrocery.com`
- **Password:** `Admin@123456`
- **Access:** http://localhost:8000/admin/

### Test User (Create your own)
1. Go to frontend: http://localhost:3000
2. Click "Register"
3. Fill in details
4. Verify email (check console logs)
5. Login with new account

---

## 📊 What's Working

### ✅ Backend Features Verified
- [x] Django server running
- [x] Database migrations applied
- [x] Admin panel accessible
- [x] API documentation live
- [x] All apps loaded
- [x] Authentication system ready
- [x] Product models configured
- [x] Order models configured
- [x] Cart system ready
- [x] API endpoints available

### ✅ Frontend Features Verified
- [x] Vite dev server running
- [x] React application compiled
- [x] Hot reload enabled
- [x] API proxy configured
- [x] All pages loaded
- [x] Components rendering
- [x] Redux store initialized
- [x] Styling applied

---

## 🔧 Troubleshooting

### Frontend Shows "Cannot reach backend"
**Solution:** Make sure backend is running on port 8000
```bash
# Check if backend is running
curl http://localhost:8000/api/products/

# If not, start it
cd backend
venv\Scripts\activate
python manage.py runserver
```

### Backend shows "Port 8000 already in use"
**Solution:** Kill the process using the port
```bash
# Find and kill process
lsof -i :8000
kill -9 <PID>

# Or use a different port
python manage.py runserver 8001
```

### Frontend shows "Cannot find module"
**Solution:** Reinstall dependencies
```bash
cd frontend
npm install
npm run dev
```

### Database is empty
**Solution:** Load sample data (if available)
```bash
cd backend
python manage.py loaddata samples.json  # If available
```

---

## 🧪 Full Testing Workflow

### 1. Register a New User
1. Visit http://localhost:3000
2. Click "Register" or "Sign Up"
3. Fill in registration form
4. Check console for OTP (in dev mode)
5. Verify email

### 2. Login
1. Enter email and password
2. See dashboard

### 3. Browse Products
1. Go to "Products" page
2. Search for "coffee"
3. Filter by price
4. Click on product to see details

### 4. Add to Cart
1. Click on a product
2. Select quantity
3. Click "Add to Cart"
4. View cart

### 5. Checkout
1. Go to cart
2. Enter delivery address
3. Select shipping method
4. Review order
5. Select payment method
6. Complete order

### 6. Admin Testing
1. Visit http://localhost:8000/admin/
2. Login with admin credentials
3. Add new products
4. Create categories
5. View orders
6. Manage users

---

## 📱 Testing Different Screen Sizes

### Desktop (1920x1080)
- Full layout with sidebar
- Multi-column grids
- All features visible

### Tablet (768x1024)
- Medium layout
- Responsive sidebar

### Mobile (375x667)
- Mobile layout
- Touch-optimized
- Hamburger menu

**To test:** Press F12 in browser, click device toolbar, select device

---

## 🔍 Monitoring

### Backend Console
Watch for:
- Request logs
- Database queries
- Migration status
- Error messages

### Frontend Console
Press F12 in browser to see:
- Component logs
- API requests
- Redux actions
- Errors

---

## 💾 Database

**Type:** SQLite (for local testing)
**Location:** `backend/db.sqlite3`
**Status:** ✅ Auto-created during migration

### To reset database:
```bash
cd backend
# Delete database
del db.sqlite3

# Recreate
python manage.py migrate
python manage.py createsuperuser
```

---

## 📚 Key Files for Testing

### Frontend
- **Home page:** `frontend/src/pages/Home.jsx`
- **Products:** `frontend/src/pages/Products.jsx`
- **Cart:** `frontend/src/pages/Cart.jsx`
- **API calls:** `frontend/src/services/`

### Backend
- **Models:** `backend/products/models.py`
- **Serializers:** `backend/products/serializers.py`
- **Views:** `backend/products/views.py`
- **URLs:** `backend/products/urls.py`

---

## ✨ Next Steps

### After Testing Locally:
1. **Customize:** Add real products, branding
2. **Deploy:** Follow DEPLOYMENT.md
3. **Production:** Use PostgreSQL instead of SQLite

### Adding Sample Products:
1. Go to Admin: http://localhost:8000/admin/
2. Create categories
3. Create products
4. Add prices and descriptions
5. Upload product images

### Customizing Branding:
1. Edit `frontend/src/utils/constants.js`
2. Update colors in `frontend/tailwind.config.js`
3. Change logo in `frontend/public/`

---

## 🎯 Common Tasks

### View API Endpoints
```
http://localhost:8000/api/docs/
```

### Create Admin User (if needed)
```bash
python manage.py createsuperuser
```

### Make Database Backup
```bash
# Copy db.sqlite3 to safe location
copy backend\db.sqlite3 backup\db.sqlite3
```

### Clear Database Logs
```bash
# In Django shell
python manage.py shell
>>> from django.db import connection
>>> connection.queries
```

---

## 🚀 Performance Tips

### Optimize Frontend
- Clear browser cache (F12 → Application → Clear storage)
- Disable extensions if slow
- Use Chrome DevTools for profiling

### Optimize Backend
- Use Django Shell Plus for queries
- Monitor with `django-extensions`
- Check query count with Django Debug Toolbar

---

## 📞 Support

### Having Issues?
1. Check console logs (browser F12)
2. Check Django terminal output
3. Review error messages
4. Check QUICKSTART.md
5. Check README.md
6. Check DEPLOYMENT.md

### Common Issues Resolved
- Port conflicts ✅
- Database migrations ✅
- Missing dependencies ✅
- CORS errors ✅
- Static files ✅

---

## 📖 Documentation References

- **Full Setup:** README.md
- **Quick Start:** QUICKSTART.md
- **API Reference:** API_REFERENCE.md
- **Deployment:** DEPLOYMENT.md

---

## 🎊 You're All Set!

**Status:** ✅ Running & Ready to Test

**Frontend:** http://localhost:3000 🎨  
**Backend:** http://localhost:8000 🔌  
**Admin:** http://localhost:8000/admin/ 🛠️  
**API Docs:** http://localhost:8000/api/docs/ 📚  

---

**Start Testing:** http://localhost:3000

**Enjoy! 💚**
