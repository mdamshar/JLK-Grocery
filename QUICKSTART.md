# Quick Start Guide - JLK Grocery E-Commerce Platform

Get your JLK Grocery platform running in **5 minutes**.

## ✅ Prerequisites

- **Python 3.11+** (Download from python.org)
- **Node.js 18+** (Download from nodejs.org)
- **PostgreSQL 13+** (Download from postgresql.org)
- **Git** (Download from git-scm.com)
- **VS Code** (Optional but recommended)

## 🚀 Setup in 5 Steps

### Step 1: Clone/Download Project (30 seconds)

```bash
cd "d:\All Courses\PYTHON CODE\PROJECTSFILE"
cd "JLK Grocery"
```

### Step 2: Backend Setup (2 minutes)

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment (Windows)
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
copy .env.example .env

# Edit .env with your database
notepad .env
# Update: DB_NAME, DB_USER, DB_PASSWORD

# Run migrations
python manage.py migrate

# Create admin user
python manage.py createsuperuser
# Enter username, email, password

# Start server
python manage.py runserver
```

**✅ Backend is running at:** http://localhost:8000

### Step 3: Frontend Setup (2 minutes)

Open a **NEW terminal**:

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env file
copy .env.example .env

# Start development server
npm run dev
```

**✅ Frontend is running at:** http://localhost:5173

### Step 4: Create Database (30 seconds)

PostgreSQL must be running. If not:

```bash
# On Windows: start PostgreSQL service
# Via Services → PostgreSQL

# In terminal (if installed):
createdb jlk_grocery_db
```

### Step 5: Access the Application

**User Dashboard:** http://localhost:5173
**Admin Panel:** http://localhost:8000/admin (username/password from Step 2)
**API Docs:** http://localhost:8000/api/docs/

---

## 📝 Default Credentials

**Admin User:** Created in Step 2 (your choice)

**Demo Products:** Auto-loaded from fixtures (optional)

```bash
python manage.py loaddata products_sample
```

---

## 🔧 Configuration

### Essential Environment Variables

**Backend (.env):**
```env
DEBUG=True
DB_NAME=jlk_grocery_db
DB_USER=postgres
DB_PASSWORD=postgres
SECRET_KEY=django-insecure-jlk-grocery
```

**Frontend (.env):**
```env
VITE_API_URL=http://localhost:8000/api
```

---

## 🐳 Docker Quick Start (Alternative)

If you have Docker installed:

```bash
# Build and start all services
docker-compose up -d

# Verify services
docker-compose ps

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

**Services running:**
- Backend: http://localhost:8000
- Frontend: http://localhost:3000
- Database: localhost:5432
- Redis: localhost:6379

---

## 🚦 Verify Installation

### Backend Health Check

```bash
curl http://localhost:8000/health/
# Should return: "healthy"
```

### API Test

```bash
curl http://localhost:8000/api/products/
# Should return JSON with products list
```

### Frontend Test

Visit http://localhost:5173 in your browser. You should see:
- ✅ Home page with featured products
- ✅ Navigation menu
- ✅ Search bar
- ✅ Shopping cart icon

---

## 📚 Next Steps

1. **Customize branding:**
   - Update `primary_color: #1FAE4B` in `frontend/src/styles/index.css`
   - Change `WEBSITE_NAME` in `frontend/src/utils/constants.js`

2. **Add products:**
   - Login to admin: http://localhost:8000/admin
   - Create products and categories

3. **Configure payments:**
   - Add Stripe keys to `.env`
   - Add Razorpay keys to `.env`

4. **Setup email:**
   - Update `EMAIL_HOST_USER` in `.env`
   - Update `EMAIL_HOST_PASSWORD` in `.env`

---

## ❌ Troubleshooting

### "Cannot connect to database"
```bash
# Check if PostgreSQL is running
psql -U postgres
# If command not found, install PostgreSQL

# Create database
createdb jlk_grocery_db
```

### "Port 8000 already in use"
```bash
# Windows: Find and kill process using port 8000
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Linux/Mac: 
lsof -i :8000
kill -9 <PID>
```

### "Module not found"
```bash
cd backend
pip install -r requirements.txt
```

### "npm install fails"
```bash
cd frontend
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### "CORS errors"
Update `CORS_ALLOWED_ORIGINS` in backend `.env`:
```env
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
```

---

## 🎯 Common Commands

### Backend

```bash
cd backend

# Run server
python manage.py runserver

# Create migrations
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Run tests
python manage.py test

# Load sample data
python manage.py loaddata samples.json

# Collect static files
python manage.py collectstatic
```

### Frontend

```bash
cd frontend

# Development server
npm run dev

# Production build
npm run build

# Preview build
npm run preview

# Run tests
npm run test

# Run linter
npm run lint
```

---

## 📖 Full Documentation

- **README.md** - Complete feature list
- **API_REFERENCE.md** - All API endpoints
- **DEPLOYMENT.md** - Production deployment
- **ARCHITECTURE.md** - System design

---

## 💡 Tips

- **Keep terminals open** - Don't close backend or frontend terminals during development
- **Hot reload** - Both backend and frontend auto-reload on file changes
- **Database reset** - Delete and recreate database to start fresh:
  ```bash
  dropdb jlk_grocery_db
  createdb jlk_grocery_db
  python manage.py migrate
  ```
- **Admin access** - Always create a superuser for backend administration
- **API docs** - Visit http://localhost:8000/api/docs/ for interactive API testing

---

**🎉 You're all set! Happy coding!**

Need help? Check the full documentation or visit the support section.

---

**Last Updated:** May 23, 2026  
**Version:** 1.0.0
