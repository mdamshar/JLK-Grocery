"""Views for notifications app."""

from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from .models import Notification, EmailTemplate
from .serializers import NotificationSerializer, EmailTemplateSerializer


class NotificationViewSet(viewsets.ModelViewSet):
    """Notification management viewset."""
    
    serializer_class = NotificationSerializer
    permission_classes = [IsAuthenticated]
    http_method_names = ['get', 'post', 'delete']
    
    def get_queryset(self):
        """Return notifications for current user."""
        return Notification.objects.filter(user=self.request.user)
    
    @action(detail=False, methods=['get'])
    def unread(self, request):
        """Get unread notifications."""
        notifications = self.get_queryset().filter(is_read=False)
        serializer = self.get_serializer(notifications, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def unread_count(self, request):
        """Get count of unread notifications."""
        count = self.get_queryset().filter(is_read=False).count()
        return Response({'unread_count': count})
    
    @action(detail=True, methods=['post'])
    def mark_as_read(self, request, pk=None):
        """Mark notification as read."""
        notification = self.get_object()
        notification.is_read = True
        
        from django.utils import timezone
        notification.read_at = timezone.now()
        notification.save()
        
        serializer = self.get_serializer(notification)
        return Response(serializer.data)
    
    @action(detail=False, methods=['post'])
    def mark_all_as_read(self, request):
        """Mark all notifications as read."""
        from django.utils import timezone
        notifications = self.get_queryset().filter(is_read=False)
        now = timezone.now()
        
        for notification in notifications:
            notification.is_read = True
            notification.read_at = now
            notification.save()
        
        return Response({'detail': f'Marked {notifications.count()} notifications as read'})
    
    @action(detail=False, methods=['delete'])
    def clear_all(self, request):
        """Delete all notifications."""
        count = self.get_queryset().count()
        self.get_queryset().delete()
        return Response({'detail': f'Deleted {count} notifications'})
    
    @action(detail=False, methods=['get'])
    def by_type(self, request):
        """Get notifications by type."""
        notification_type = request.query_params.get('type')
        
        if not notification_type:
            return Response(
                {'detail': 'type parameter is required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        notifications = self.get_queryset().filter(notification_type=notification_type)
        serializer = self.get_serializer(notifications, many=True)
        return Response(serializer.data)


class EmailTemplateViewSet(viewsets.ModelViewSet):
    """Email template management viewset (admin only)."""
    
    queryset = EmailTemplate.objects.all()
    serializer_class = EmailTemplateSerializer
    permission_classes = [IsAuthenticated]
    
    def get_permissions(self):
        """Allow only admin access."""
        from core.permissions import IsAdmin
        if self.action in ['list', 'retrieve']:
            self.permission_classes = [IsAdmin]
        else:
            self.permission_classes = [IsAdmin]
        return super().get_permissions()
