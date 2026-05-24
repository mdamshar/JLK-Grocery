"""
PRODUCTION DEPLOYMENT CHECKLIST
================================

Follow this checklist to deploy JLK Grocery backend to production safely.

## Pre-Deployment Preparation

### 1. Environment & Configuration
- [ ] Change DEBUG=False in .env
- [ ] Generate strong SECRET_KEY (use: python -c 'from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())')
- [ ] Set ALLOWED_HOSTS to your domain(s)
- [ ] Configure CORS_ALLOWED_ORIGINS to frontend URL(s)
- [ ] Set FRONTEND_URL for email links
- [ ] Remove any hardcoded credentials from code
- [ ] All environment variables in .env are set correctly

### 2. Database
- [ ] PostgreSQL installed and running
- [ ] Database created and credentials configured
- [ ] Run: python manage.py migrate
- [ ] Verify all migrations applied successfully
- [ ] Create superuser: python manage.py createsuperuser
- [ ] Backup existing data if upgrading

### 3. Static & Media Files
- [ ] Create directories: /static and /media
- [ ] Run: python manage.py collectstatic --noinput
- [ ] Configure web server (Nginx/Apache) to serve static files
- [ ] Configure media directory permissions
- [ ] Test file uploads work correctly

### 4. Email Configuration
- [ ] EMAIL_HOST set to SMTP server
- [ ] EMAIL_HOST_USER and EMAIL_HOST_PASSWORD configured
- [ ] For Gmail: use App Password, not regular password
- [ ] TEST: Send test email to verify configuration
- [ ] DEFAULT_FROM_EMAIL set to valid sender address

### 5. Security
- [ ] Enable HTTPS/SSL certificate
- [ ] Set SECURE_SSL_REDIRECT = True
- [ ] Set SESSION_COOKIE_SECURE = True
- [ ] Set CSRF_COOKIE_SECURE = True
- [ ] Set X_FRAME_OPTIONS = 'DENY'
- [ ] Enable SECURE_BROWSER_XSS_FILTER
- [ ] Set SECURE_CONTENT_SECURITY_POLICY
- [ ] Use strong database password
- [ ] Use strong SECRET_KEY

### 6. External Services
- [ ] Razorpay: Add API keys to .env
- [ ] Stripe: Add API keys to .env (if using)
- [ ] Redis: Installed and accessible
- [ ] Email service: Verified and working
- [ ] CDN: Configured if using one

## Server Setup

### 1. Application Server
- [ ] Install Python 3.9+
- [ ] Create virtual environment
- [ ] Install dependencies: pip install -r requirements.txt
- [ ] Create non-root user for application
- [ ] Set correct file permissions

### 2. Gunicorn Setup
- [ ] Install gunicorn
- [ ] Create gunicorn systemd service file
- [ ] Configure: workers, timeout, bind address
- [ ] Test service starts/stops correctly

### 3. Nginx Reverse Proxy
- [ ] Install Nginx
- [ ] Create server block configuration
- [ ] Configure SSL certificates
- [ ] Set up static file serving
- [ ] Set up media file serving
- [ ] Configure proxy headers
- [ ] Test Nginx configuration: nginx -t
- [ ] Restart Nginx

### 4. Redis Setup
- [ ] Install and start Redis
- [ ] Configure Redis persistence if needed
- [ ] Verify Redis is accessible
- [ ] Set Redis password if required

### 5. Celery Setup
- [ ] Create systemd service for Celery worker
- [ ] Create systemd service for Celery beat
- [ ] Configure proper logging
- [ ] Test services start correctly
- [ ] Verify tasks are being processed

## Testing Before Launch

### 1. Functionality Testing
- [ ] User registration works
- [ ] User login works with JWT tokens
- [ ] Product listing returns data
- [ ] Cart operations work
- [ ] Order creation works
- [ ] Payment processing works (test mode)
- [ ] Notifications send correctly
- [ ] Admin panel accessible

### 2. API Testing
- [ ] All endpoints respond correctly
- [ ] Authentication required endpoints block anonymous users
- [ ] Pagination works
- [ ] Filtering and sorting work
- [ ] File uploads work
- [ ] Error handling returns correct status codes

### 3. Performance Testing
- [ ] Page load time acceptable
- [ ] Database queries optimized (check logs)
- [ ] Static files serve quickly
- [ ] API response times acceptable
- [ ] No memory leaks (monitor over time)

### 4. Security Testing
- [ ] HTTPS working and enforced
- [ ] SQL injection attempts blocked
- [ ] XSS attacks prevented
- [ ] CSRF protection enabled
- [ ] Rate limiting working
- [ ] Sensitive data not exposed in errors
- [ ] Admin panel requires authentication

### 5. Database Testing
- [ ] Backups working
- [ ] Can restore from backup
- [ ] Migrations reversible if needed
- [ ] Database size monitored

## Deployment Steps

### 1. Pre-Deployment
```bash
# Backup existing database
pg_dump jlk_grocery > backup_$(date +%Y%m%d_%H%M%S).sql

# Stop services
sudo systemctl stop gunicorn
sudo systemctl stop celery
sudo systemctl stop celery-beat
```

### 2. Code Deployment
```bash
cd /app/backend
git pull origin main  # or your deployment method
pip install -r requirements.txt
python manage.py migrate
python manage.py collectstatic --noinput
```

### 3. Start Services
```bash
sudo systemctl start gunicorn
sudo systemctl start celery
sudo systemctl start celery-beat
sudo systemctl restart nginx
```

### 4. Verification
```bash
# Check Gunicorn running
sudo systemctl status gunicorn

# Check Celery running
sudo systemctl status celery
sudo systemctl status celery-beat

# Check Nginx running
sudo systemctl status nginx

# Test application
curl http://localhost:8000/api/products/products/

# Check logs for errors
tail -f /var/log/gunicorn.log
```

## Monitoring & Maintenance

### 1. Ongoing Monitoring
- [ ] Set up application monitoring (Sentry, New Relic, etc.)
- [ ] Set up error alerting
- [ ] Monitor disk space usage
- [ ] Monitor database size
- [ ] Monitor Redis memory usage
- [ ] Monitor server resources (CPU, RAM)

### 2. Logging
- [ ] Configure log rotation
- [ ] Centralize logs if using multiple servers
- [ ] Set up log analysis/alerts
- [ ] Archive old logs

### 3. Backups
- [ ] Set up daily database backups
- [ ] Test backup restoration
- [ ] Store backups securely off-site
- [ ] Document backup procedures

### 4. Updates & Patches
- [ ] Monitor security updates for dependencies
- [ ] Plan regular update schedule
- [ ] Test updates in staging before production
- [ ] Keep Django and packages up to date

### 5. Performance Optimization
- [ ] Monitor slow database queries
- [ ] Add database indexes if needed
- [ ] Implement caching strategies
- [ ] Optimize images
- [ ] Monitor API response times

## Troubleshooting Common Issues

### Application won't start
```bash
# Check logs
tail -f /var/log/gunicorn.log

# Check Python syntax
python -m py_compile manage.py

# Test with runserver
python manage.py runserver 0.0.0.0:8000
```

### Database connection failed
```bash
# Test connection
psql -U postgres -d jlk_grocery -h localhost -c "SELECT 1"

# Check credentials in .env
grep DB_ .env

# Restart PostgreSQL if needed
sudo systemctl restart postgresql
```

### Redis connection failed
```bash
# Test connection
redis-cli ping

# Check configuration
grep CELERY .env

# Restart Redis if needed
sudo systemctl restart redis-server
```

### Static files not loading
```bash
# Collect static files
python manage.py collectstatic --noinput --clear

# Check Nginx configuration
sudo nginx -t
sudo systemctl reload nginx
```

### Emails not sending
```bash
# Test email configuration
python manage.py shell
>>> from django.core.mail import send_mail
>>> send_mail('Test', 'This is a test', 'from@example.com', ['to@example.com'])

# Check email settings in .env
grep EMAIL_ .env
```

## Post-Deployment

### 1. Verification
- [ ] All endpoints working
- [ ] Payments processing correctly
- [ ] Emails sending
- [ ] Admin panel accessible
- [ ] Analytics dashboard working
- [ ] Notifications functioning
- [ ] No error logs

### 2. Announcement
- [ ] Notify users of launch
- [ ] Set up status page
- [ ] Monitor for issues
- [ ] Prepare support team

### 3. Documentation
- [ ] Update deployment docs
- [ ] Document any custom configurations
- [ ] Create runbooks for common tasks
- [ ] Document emergency procedures

## Rollback Plan

If critical issues discovered after deployment:

### 1. Immediate Actions
- [ ] Notify team
- [ ] Enable maintenance mode if possible
- [ ] Stop accepting new orders if necessary

### 2. Rollback Steps
```bash
# Restore backup
pg_restore -d jlk_grocery backup_YYYYMMDD_HHMMSS.sql

# Restore previous code
git checkout previous-commit-hash

# Restart services
sudo systemctl restart gunicorn celery celery-beat nginx
```

### 3. Post-Rollback
- [ ] Verify system working
- [ ] Notify users
- [ ] Investigate root cause
- [ ] Plan re-deployment

## Success Criteria

Deployment is successful when:
✓ All API endpoints responding correctly
✓ No errors in application logs
✓ Email notifications working
✓ Payment processing working
✓ Database performing well
✓ Static files loading quickly
✓ Admin panel fully functional
✓ No security alerts/warnings
✓ User feedback positive
✓ Monitoring showing normal metrics

---

## Contacts & Escalation

- DevOps Team: [contact info]
- Database Admin: [contact info]
- Security Team: [contact info]
- Support Team: [contact info]

## Version History

- v1.0.0 - Initial deployment checklist
- [Add more versions as needed]
"""
