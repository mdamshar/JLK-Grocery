# Deployment Guide - JLK Grocery

Complete guide to deploy JLK Grocery to production servers.

## 🎯 Deployment Checklist

- [ ] Code is tested and production-ready
- [ ] Environment variables configured
- [ ] Database backups setup
- [ ] SSL certificate obtained
- [ ] Domain name configured
- [ ] CDN setup (optional)
- [ ] Email service configured
- [ ] Payment gateways tested
- [ ] Monitoring setup
- [ ] Logging setup
- [ ] Backup strategy implemented

---

## 📋 Pre-Deployment Requirements

1. **Server Requirements:**
   - CPU: Minimum 2 cores
   - RAM: Minimum 2GB
   - Storage: Minimum 20GB
   - OS: Ubuntu 20.04 LTS or similar

2. **Services Required:**
   - PostgreSQL 13+
   - Redis 6+
   - Node.js 18+
   - Python 3.11+
   - Nginx

3. **Domain & SSL:**
   - Valid domain name
   - SSL certificate (Let's Encrypt is free)
   - DNS configured

---

## 🚀 Backend Deployment (Ubuntu/Linux)

### 1. Server Setup

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install dependencies
sudo apt install -y python3.11 python3-pip python3-venv
sudo apt install -y postgresql postgresql-contrib
sudo apt install -y redis-server
sudo apt install -y nginx
sudo apt install -y supervisor
sudo apt install -y git
```

### 2. Database Setup

```bash
# Create database and user
sudo -u postgres psql
```

Inside PostgreSQL shell:
```sql
CREATE DATABASE jlk_grocery_db;
CREATE USER jlk_user WITH PASSWORD 'strong_password_here';
ALTER ROLE jlk_user SET client_encoding TO 'utf8';
ALTER ROLE jlk_user SET default_transaction_isolation TO 'read committed';
ALTER ROLE jlk_user SET default_transaction_deferrable TO on;
ALTER ROLE jlk_user SET timezone TO 'UTC';
GRANT ALL PRIVILEGES ON DATABASE jlk_grocery_db TO jlk_user;
\q
```

### 3. Clone Project

```bash
# Create app directory
sudo mkdir -p /var/www/jlk-grocery
cd /var/www/jlk-grocery

# Clone repository (or upload files)
sudo git clone <your-repo-url> .
sudo chown -R $USER:$USER /var/www/jlk-grocery
```

### 4. Backend Setup

```bash
cd /var/www/jlk-grocery/backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
nano .env
```

**Production .env:**
```env
DEBUG=False
SECRET_KEY=your-very-secret-key-here-min-50-chars
ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com
DB_ENGINE=django.db.backends.postgresql
DB_NAME=jlk_grocery_db
DB_USER=jlk_user
DB_PASSWORD=strong_password_here
DB_HOST=localhost
DB_PORT=5432
CELERY_BROKER_URL=redis://localhost:6379/0
CELERY_RESULT_BACKEND=redis://localhost:6379/0
CORS_ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USE_TLS=True
EMAIL_HOST_USER=your-email@gmail.com
EMAIL_HOST_PASSWORD=your-app-password
STRIPE_PUBLIC_KEY=pk_live_xxxxx
STRIPE_SECRET_KEY=sk_live_xxxxx
RAZORPAY_KEY_ID=your-live-key-id
RAZORPAY_KEY_SECRET=your-live-key-secret
```

### 5. Run Migrations

```bash
python manage.py migrate
python manage.py collectstatic --noinput
python manage.py createsuperuser
```

### 6. Setup Supervisor

Create systemd service file:

```bash
sudo nano /etc/systemd/system/jlk-gunicorn.service
```

Add:
```ini
[Unit]
Description=JLK Grocery Gunicorn
After=network.target

[Service]
Type=notify
User=www-data
Group=www-data
WorkingDirectory=/var/www/jlk-grocery/backend
Environment="PATH=/var/www/jlk-grocery/backend/venv/bin"
ExecStart=/var/www/jlk-grocery/backend/venv/bin/gunicorn \
    --workers 4 \
    --worker-class sync \
    --bind unix:/var/www/jlk-grocery/backend/gunicorn.sock \
    --timeout 120 \
    --access-logfile /var/log/jlk-grocery/access.log \
    --error-logfile /var/log/jlk-grocery/error.log \
    config.wsgi:application
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
```

### 7. Setup Celery Worker

```bash
sudo nano /etc/systemd/system/jlk-celery.service
```

Add:
```ini
[Unit]
Description=JLK Grocery Celery Worker
After=network.target

[Service]
Type=forking
User=www-data
Group=www-data
WorkingDirectory=/var/www/jlk-grocery/backend
Environment="PATH=/var/www/jlk-grocery/backend/venv/bin"
ExecStart=/var/www/jlk-grocery/backend/venv/bin/celery -A config worker -l info

[Install]
WantedBy=multi-user.target
```

### 8. Configure Nginx

```bash
sudo nano /etc/nginx/sites-available/jlk-grocery
```

Add:
```nginx
upstream jlk_backend {
    server unix:/var/www/jlk-grocery/backend/gunicorn.sock fail_timeout=0;
}

server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    
    # Redirect to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;
    
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;
    
    client_max_body_size 50M;
    
    location /static/ {
        alias /var/www/jlk-grocery/backend/staticfiles/;
        expires 30d;
    }
    
    location /media/ {
        alias /var/www/jlk-grocery/backend/media/;
        expires 7d;
    }
    
    location / {
        proxy_pass http://jlk_backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/jlk-grocery /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 9. SSL Certificate with Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot certonly --nginx -d yourdomain.com -d www.yourdomain.com
```

### 10. Start Services

```bash
sudo systemctl daemon-reload
sudo systemctl enable jlk-gunicorn
sudo systemctl enable jlk-celery
sudo systemctl start jlk-gunicorn
sudo systemctl start jlk-celery
sudo systemctl enable redis-server
sudo systemctl enable postgresql
sudo systemctl enable nginx
```

---

## 🎯 Frontend Deployment

### Option 1: Netlify

```bash
# Build project
cd frontend
npm run build

# Deploy
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Option 2: Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

### Option 3: Self-hosted on Nginx

```bash
# Build
cd frontend
npm run build

# Create directory
sudo mkdir -p /var/www/jlk-grocery-frontend
sudo cp -r dist/* /var/www/jlk-grocery-frontend/

# Configure Nginx
sudo nano /etc/nginx/sites-available/jlk-grocery-frontend
```

Nginx config:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    
    # Redirect to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;
    
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    
    root /var/www/jlk-grocery-frontend;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

---

## 🐳 Docker Deployment

### Deploy with Docker Compose

```bash
# Build images
docker-compose build

# Start services
docker-compose up -d

# Verify
docker-compose ps

# View logs
docker-compose logs -f backend
```

### Deploy to Docker Hub

```bash
# Build and tag
docker build -t yourusername/jlk-grocery-backend:1.0 ./backend
docker push yourusername/jlk-grocery-backend:1.0

# On production server
docker pull yourusername/jlk-grocery-backend:1.0
docker run -d -p 8000:8000 yourusername/jlk-grocery-backend:1.0
```

---

## 📊 Monitoring & Maintenance

### Setup Monitoring

```bash
# Install monitoring tools
sudo apt install htop iotop nethogs

# Monitor resources
htop
```

### Setup Logging

Configure logging in Django settings:
```python
LOGGING = {
    'version': 1,
    'disable_existing_loggers': False,
    'handlers': {
        'file': {
            'level': 'ERROR',
            'class': 'logging.FileHandler',
            'filename': '/var/log/jlk-grocery/django.log',
        },
    },
    'root': {
        'handlers': ['file'],
        'level': 'INFO',
    },
}
```

### Database Backup

```bash
# Create backup script
sudo nano /usr/local/bin/backup-jlk-grocery.sh
```

Add:
```bash
#!/bin/bash
BACKUP_DIR="/var/backups/jlk-grocery"
mkdir -p $BACKUP_DIR
pg_dump -U jlk_user jlk_grocery_db | gzip > $BACKUP_DIR/backup_$(date +%Y%m%d_%H%M%S).sql.gz
find $BACKUP_DIR -type f -mtime +7 -delete
```

Make executable and schedule:
```bash
sudo chmod +x /usr/local/bin/backup-jlk-grocery.sh
sudo crontab -e
```

Add line:
```
0 2 * * * /usr/local/bin/backup-jlk-grocery.sh
```

---

## 🔐 Security Hardening

1. **Firewall Setup**
   ```bash
   sudo ufw enable
   sudo ufw allow 22
   sudo ufw allow 80
   sudo ufw allow 443
   ```

2. **Fail2ban Installation**
   ```bash
   sudo apt install fail2ban
   sudo systemctl enable fail2ban
   ```

3. **Regular Updates**
   ```bash
   sudo apt update && sudo apt upgrade
   ```

4. **SSH Hardening**
   ```bash
   sudo nano /etc/ssh/sshd_config
   # Change Port 22 to different port
   # Set PermitRootLogin no
   # Set PasswordAuthentication no
   ```

---

## 🚨 Troubleshooting

### Check Service Status
```bash
sudo systemctl status jlk-gunicorn
sudo systemctl status jlk-celery
sudo systemctl status nginx
```

### View Logs
```bash
# Django logs
sudo tail -f /var/log/jlk-grocery/error.log

# Nginx logs
sudo tail -f /var/log/nginx/error.log

# System logs
sudo journalctl -u jlk-gunicorn -f
```

### Restart Services
```bash
sudo systemctl restart jlk-gunicorn
sudo systemctl restart jlk-celery
sudo systemctl restart nginx
```

---

## ✅ Post-Deployment

1. Test all functionality
2. Verify email sending
3. Test payment gateways
4. Check analytics dashboard
5. Monitor error logs
6. Setup monitoring alerts
7. Document credentials securely
8. Create recovery plan

---

**Deployment Completed Successfully! 🎉**

For support, contact: support@jlkgrocery.com

---

**Last Updated:** May 23, 2026
