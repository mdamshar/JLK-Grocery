"""
Celery configuration for JLK Grocery project.
"""

import os
from celery import Celery
from celery.schedules import crontab

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')

app = Celery('jlk_grocery')

# Load config from Django settings, using the CELERY namespace
app.config_from_object('django.conf:settings', namespace='CELERY')

# Auto-discover tasks from all registered Django apps
app.autodiscover_tasks()

# Celery Beat Schedule
app.conf.beat_schedule = {
    'send-order-reminders': {
        'task': 'notifications.tasks.send_order_reminders',
        'schedule': crontab(hour=10, minute=0),  # Daily at 10 AM
    },
    'process-abandoned-carts': {
        'task': 'cart.tasks.process_abandoned_carts',
        'schedule': crontab(hour=12, minute=0),  # Daily at 12 PM
    },
    'send-promotional-emails': {
        'task': 'notifications.tasks.send_promotional_emails',
        'schedule': crontab(hour=0, minute=0, day_of_week=1),  # Weekly on Monday
    },
    'clean-old-notifications': {
        'task': 'notifications.tasks.clean_old_notifications',
        'schedule': crontab(hour=23, minute=59),  # Daily at 11:59 PM
    },
}

@app.task(bind=True)
def debug_task(self):
    """Test task for debugging Celery configuration."""
    print(f'Request: {self.request!r}')
