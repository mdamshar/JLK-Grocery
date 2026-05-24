"""
Quick Start Guide for JLK Grocery Backend

This guide will help you get the Django backend up and running quickly.
"""

## Prerequisites

- Python 3.9+
- PostgreSQL installed and running
- Redis installed and running
- pip and virtualenv

## Step 1: Create Virtual Environment

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

## Step 2: Install Dependencies

```bash
pip install -r requirements.txt
```

## Step 3: Set Up Environment Variables

```bash
cp .env.example .env
```

Edit `.env` and set your configuration:
- DB credentials (PostgreSQL)
- Email settings
- Payment gateway keys
- Other settings

## Step 4: Database Setup

```bash
# Run migrations
python manage.py migrate

# Create superuser for admin
python manage.py createsuperuser
```

## Step 5: Create Initial Data (Optional)

```bash
# This will create admin account and default categories
python manage.py init_app
```

Or create management command file first:
```
# Place INIT_COMMAND.py at: accounts/management/commands/init_app.py
```

## Step 6: Run Development Server

### Terminal 1 - Django Server
```bash
python manage.py runserver
```
Accessible at: http://localhost:8000

### Terminal 2 - Celery Worker
```bash
celery -A config worker -l info
```

### Terminal 3 - Celery Beat
```bash
celery -A config beat -l info
```

## Access Points

- **API**: http://localhost:8000/api/
- **API Docs**: http://localhost:8000/api/docs/
- **Admin Panel**: http://localhost:8000/admin/
- **ReDoc**: http://localhost:8000/api/redoc/

## Test the API

### Register User
```bash
curl -X POST http://localhost:8000/api/auth/register/ \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "password": "strongpass123",
    "password_confirm": "strongpass123"
  }'
```

### Login
```bash
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "strongpass123"
  }'
```

### Get Products
```bash
curl http://localhost:8000/api/products/products/
```

## Using Docker

### Build and Run with Docker Compose

```bash
docker-compose up -d
```

This will start:
- PostgreSQL database
- Redis cache
- Django server
- Celery worker
- Celery beat

### Run migrations in Docker

```bash
docker-compose exec web python manage.py migrate
docker-compose exec web python manage.py createsuperuser
```

## Troubleshooting

### Database connection error
- Ensure PostgreSQL is running
- Check DB credentials in .env
- Run: `python manage.py migrate`

### Redis connection error
- Ensure Redis is running on localhost:6379
- Or update CELERY_BROKER_URL in .env

### Email not sending
- Check EMAIL_HOST_USER and EMAIL_HOST_PASSWORD in .env
- For Gmail, use App Password (not regular password)
- Check sender email is verified in email service

### Static files not found
```bash
python manage.py collectstatic
```

### Port already in use
```bash
# Change port
python manage.py runserver 8001
```

## Production Deployment

1. Set `DEBUG=False` in .env
2. Use strong SECRET_KEY
3. Configure allowed hosts
4. Use PostgreSQL database
5. Set up Redis for caching
6. Configure proper email backend
7. Use HTTPS/SSL
8. Deploy with Gunicorn and Nginx
9. Set up monitoring

See README.md for more details.

## API Documentation

Full API documentation available at:
- **Swagger UI**: http://localhost:8000/api/docs/
- **ReDoc**: http://localhost:8000/api/redoc/

## Support

For issues or questions:
1. Check Django logs: `logs/django.log`
2. Check error messages in terminal
3. Verify environment variables are set correctly
4. Check README.md for detailed documentation
