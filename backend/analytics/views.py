"""Views for analytics app."""

from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db.models import Sum, Count, Q, Avg, F
from django.utils import timezone
from datetime import timedelta, datetime

from accounts.models import User
from orders.models import Order
from products.models import Product
from payments.models import Payment
from .serializers import (
    SalesAnalyticsSerializer, ProductAnalyticsSerializer,
    UserAnalyticsSerializer, OrderAnalyticsSerializer
)
from core.permissions import IsAdmin


class AnalyticsViewSet(viewsets.ViewSet):
    """Analytics viewset for admin dashboard."""
    
    permission_classes = [IsAuthenticated, IsAdmin]
    
    @action(detail=False, methods=['get'])
    def sales_overview(self, request):
        """Get sales overview for dashboard."""
        time_range = request.query_params.get('range', '30')  # days
        
        try:
            days = int(time_range)
        except ValueError:
            days = 30
        
        start_date = timezone.now() - timedelta(days=days)
        
        orders = Order.objects.filter(
            created_at__gte=start_date,
            status='delivered'
        )
        
        total_revenue = orders.aggregate(Sum('total_amount'))['total_amount__sum'] or 0
        total_orders = orders.count()
        average_order_value = total_revenue / total_orders if total_orders > 0 else 0
        
        serializer = SalesAnalyticsSerializer({
            'total_sales': total_orders,
            'total_orders': total_orders,
            'average_order_value': average_order_value,
            'total_revenue': total_revenue,
        })
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def top_products(self, request):
        """Get top performing products."""
        limit = int(request.query_params.get('limit', 10))
        
        products = Product.objects.filter(
            is_active=True
        ).values(
            'id', 'name'
        ).annotate(
            total_sold=F('total_sold'),
            revenue=F('total_sold') * F('price')
        ).order_by('-total_sold')[:limit]
        
        serializer = ProductAnalyticsSerializer(products, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def user_analytics(self, request):
        """Get user analytics."""
        now = timezone.now()
        last_30_days = now - timedelta(days=30)
        
        total_users = User.objects.count()
        active_users = User.objects.filter(last_login_at__gte=last_30_days).count()
        new_users = User.objects.filter(created_at__gte=last_30_days).count()
        
        returning_customers = User.objects.annotate(
            order_count=Count('orders')
        ).filter(order_count__gt=1).count()
        
        serializer = UserAnalyticsSerializer({
            'total_users': total_users,
            'active_users': active_users,
            'new_users': new_users,
            'returning_customers': returning_customers,
        })
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def order_analytics(self, request):
        """Get order analytics."""
        all_orders = Order.objects.all()
        
        completed_orders = all_orders.filter(status='delivered').count()
        cancelled_orders = all_orders.filter(status='cancelled').count()
        total_orders = all_orders.count()
        
        average_order_value = all_orders.aggregate(Avg('total_amount'))['total_amount__avg'] or 0
        
        serializer = OrderAnalyticsSerializer({
            'total_orders': total_orders,
            'completed_orders': completed_orders,
            'cancelled_orders': cancelled_orders,
            'average_order_value': average_order_value,
        })
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def revenue_trends(self, request):
        """Get revenue trends over time."""
        days = int(request.query_params.get('days', 30))
        start_date = timezone.now() - timedelta(days=days)
        
        orders = Order.objects.filter(
            created_at__gte=start_date,
            status='delivered'
        ).extra(
            select={'date': 'DATE(created_at)'}
        ).values('date').annotate(
            daily_revenue=Sum('total_amount'),
            order_count=Count('id')
        ).order_by('date')
        
        return Response(list(orders))
    
    @action(detail=False, methods=['get'])
    def payment_analytics(self, request):
        """Get payment analytics."""
        completed_payments = Payment.objects.filter(status='completed').count()
        failed_payments = Payment.objects.filter(status='failed').count()
        pending_payments = Payment.objects.filter(status='pending').count()
        
        total_payment_amount = Payment.objects.filter(
            status='completed'
        ).aggregate(Sum('amount'))['amount__sum'] or 0
        
        return Response({
            'completed_payments': completed_payments,
            'failed_payments': failed_payments,
            'pending_payments': pending_payments,
            'total_payment_amount': total_payment_amount,
            'success_rate': (completed_payments / (completed_payments + failed_payments) * 100) 
                          if (completed_payments + failed_payments) > 0 else 0,
        })
    
    @action(detail=False, methods=['get'])
    def category_performance(self, request):
        """Get performance by category."""
        from products.models import Category
        
        categories = Category.objects.values(
            'id', 'name'
        ).annotate(
            total_products=Count('products'),
            total_sold=Sum('products__total_sold'),
            average_rating=Avg('products__rating')
        ).order_by('-total_sold')
        
        return Response(list(categories))
    
    @action(detail=False, methods=['get'])
    def customer_insights(self, request):
        """Get customer behavior insights."""
        total_customers = User.objects.count()
        
        high_value_customers = User.objects.annotate(
            total_spent=Sum('orders__total_amount')
        ).filter(total_spent__gte=10000).count()
        
        one_time_customers = User.objects.annotate(
            order_count=Count('orders')
        ).filter(order_count=1).count()
        
        repeat_customers = User.objects.annotate(
            order_count=Count('orders')
        ).filter(order_count__gte=2).count()
        
        return Response({
            'total_customers': total_customers,
            'high_value_customers': high_value_customers,
            'one_time_customers': one_time_customers,
            'repeat_customers': repeat_customers,
        })
