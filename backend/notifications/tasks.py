"""Celery tasks for notifications."""

from celery import shared_task
from django.core.mail import send_mail
from django.template.loader import render_to_string
from django.conf import settings
from django.utils import timezone
from datetime import timedelta

from .models import Notification, EmailTemplate


@shared_task
def send_order_confirmation_email(order_id):
    """Send order confirmation email."""
    from orders.models import Order
    
    try:
        order = Order.objects.get(id=order_id)
        template = EmailTemplate.objects.get(template_type='order_confirmation')
        
        subject = template.subject.format(order_number=order.order_number)
        html_message = template.body.format(
            order_number=order.order_number,
            total_amount=order.total_amount,
            recipient_name=order.recipient_name
        )
        
        send_mail(
            subject,
            '',
            settings.DEFAULT_FROM_EMAIL,
            [order.recipient_email],
            html_message=html_message,
            fail_silently=False,
        )
    except Exception as e:
        print(f"Error sending order confirmation: {str(e)}")


@shared_task
def send_order_reminders():
    """Send order reminders to customers with pending orders."""
    from orders.models import Order
    
    pending_orders = Order.objects.filter(
        status='pending',
        created_at__lt=timezone.now() - timedelta(hours=2)
    )
    
    for order in pending_orders:
        Notification.objects.create(
            user=order.user,
            notification_type='promotional',
            title='Reminder: Complete Your Order',
            message=f'Your order {order.order_number} is pending. Complete payment to proceed.',
            related_order=order
        )


@shared_task
def send_promotional_emails():
    """Send promotional emails to subscribed users."""
    from accounts.models import User, UserPreferences
    
    subscribed_users = User.objects.filter(
        preferences__promotional_emails=True,
        is_verified=True
    )
    
    template = EmailTemplate.objects.filter(
        template_type='promotional',
        is_active=True
    ).first()
    
    if template:
        for user in subscribed_users:
            send_mail(
                template.subject,
                '',
                settings.DEFAULT_FROM_EMAIL,
                [user.email],
                html_message=template.body,
                fail_silently=True,
            )


@shared_task
def send_password_reset_email(user_id, token):
    """Send password reset email."""
    from accounts.models import User
    
    try:
        user = User.objects.get(id=user_id)
        
        reset_url = f"{settings.FRONTEND_URL}/reset-password?token={token}"
        
        subject = "Password Reset Request"
        html_message = f"""
        <h2>Password Reset</h2>
        <p>Click the link below to reset your password:</p>
        <a href="{reset_url}">Reset Password</a>
        <p>If you didn't request this, ignore this email.</p>
        """
        
        send_mail(
            subject,
            '',
            settings.DEFAULT_FROM_EMAIL,
            [user.email],
            html_message=html_message,
            fail_silently=False,
        )
    except Exception as e:
        print(f"Error sending password reset email: {str(e)}")


@shared_task
def send_email_verification_email(user_id, token):
    """Send email verification email."""
    from accounts.models import User
    
    try:
        user = User.objects.get(id=user_id)
        
        verify_url = f"{settings.FRONTEND_URL}/verify-email?token={token}"
        
        subject = "Verify Your Email"
        html_message = f"""
        <h2>Email Verification</h2>
        <p>Click the link below to verify your email:</p>
        <a href="{verify_url}">Verify Email</a>
        """
        
        send_mail(
            subject,
            '',
            settings.DEFAULT_FROM_EMAIL,
            [user.email],
            html_message=html_message,
            fail_silently=False,
        )
    except Exception as e:
        print(f"Error sending email verification: {str(e)}")


@shared_task
def clean_old_notifications():
    """Clean old notifications older than 30 days."""
    cutoff_date = timezone.now() - timedelta(days=30)
    deleted_count, _ = Notification.objects.filter(created_at__lt=cutoff_date).delete()
    return f"Deleted {deleted_count} old notifications"
