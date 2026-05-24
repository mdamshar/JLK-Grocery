"""Views for user authentication and profile management."""

from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken
from django.utils import timezone
from django.db import transaction
from datetime import timedelta
import secrets

from .models import (
    User, UserAddress, UserPreferences, 
    EmailVerification, PasswordReset, UserActivity
)
from .serializers import (
    UserSerializer, UserRegistrationSerializer, UserLoginSerializer,
    ChangePasswordSerializer, PasswordResetSerializer,
    PasswordResetConfirmSerializer, UserAddressSerializer,
    UserPreferencesSerializer, UserActivitySerializer
)
from core.utils import get_client_ip


class AuthViewSet(viewsets.ViewSet):
    """Authentication endpoints."""
    
    permission_classes = [AllowAny]
    
    @action(detail=False, methods=['post'])
    def register(self, request):
        """Register a new user."""
        serializer = UserRegistrationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        
        refresh = RefreshToken.for_user(user)
        return Response({
            'user': UserSerializer(user).data,
            'tokens': {
                'refresh': str(refresh),
                'access': str(refresh.access_token),
            }
        }, status=status.HTTP_201_CREATED)
    
    @action(detail=False, methods=['post'])
    def login(self, request):
        """Login user and return tokens."""
        serializer = UserLoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data['user']
        
        # Record login activity
        UserActivity.objects.create(
            user=user,
            activity_type='login',
            ip_address=get_client_ip(request),
            user_agent=request.META.get('HTTP_USER_AGENT', '')
        )
        
        user.last_login_at = timezone.now()
        user.save(update_fields=['last_login_at'])
        
        refresh = RefreshToken.for_user(user)
        return Response({
            'user': UserSerializer(user).data,
            'tokens': {
                'refresh': str(refresh),
                'access': str(refresh.access_token),
            }
        })
    
    @action(detail=False, methods=['post'])
    def logout(self, request):
        """Logout user."""
        UserActivity.objects.create(
            user=request.user,
            activity_type='logout',
            ip_address=get_client_ip(request),
            user_agent=request.META.get('HTTP_USER_AGENT', '')
        )
        return Response({'detail': 'Successfully logged out'})
    
    @action(detail=False, methods=['post'], permission_classes=[IsAuthenticated])
    def change_password(self, request):
        """Change user password."""
        serializer = ChangePasswordSerializer(
            data=request.data,
            context={'request': request}
        )
        serializer.is_valid(raise_exception=True)
        
        user = request.user
        user.set_password(serializer.validated_data['new_password'])
        user.save()
        
        return Response({'detail': 'Password changed successfully'})
    
    @action(detail=False, methods=['post'])
    def password_reset(self, request):
        """Request password reset."""
        serializer = PasswordResetSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        user = User.objects.get(email=serializer.validated_data['email'])
        
        # Invalidate previous reset tokens
        PasswordReset.objects.filter(user=user, is_used=False).delete()
        
        token = secrets.token_urlsafe(32)
        expires_at = timezone.now() + timedelta(hours=1)
        PasswordReset.objects.create(
            user=user,
            token=token,
            expires_at=expires_at
        )
        
        # Send email with reset link (implement in tasks)
        # tasks.send_password_reset_email.delay(user.id, token)
        
        return Response({'detail': 'Password reset link sent to email'})
    
    @action(detail=False, methods=['post'])
    def password_reset_confirm(self, request):
        """Confirm password reset."""
        serializer = PasswordResetConfirmSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        reset = serializer.validated_data['reset']
        user = reset.user
        
        with transaction.atomic():
            user.set_password(serializer.validated_data['password'])
            user.save()
            
            reset.is_used = True
            reset.save()
        
        return Response({'detail': 'Password reset successfully'})
    
    @action(detail=False, methods=['post'])
    def verify_email(self, request):
        """Verify email with token."""
        token = request.data.get('token')
        
        if not token:
            return Response(
                {'detail': 'Token is required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        try:
            verification = EmailVerification.objects.get(token=token)
            if verification.is_token_expired():
                return Response(
                    {'detail': 'Verification token has expired'},
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            user = verification.user
            user.is_verified = True
            user.save()
            
            verification.is_verified = True
            verification.save()
            
            return Response({'detail': 'Email verified successfully'})
        except EmailVerification.DoesNotExist:
            return Response(
                {'detail': 'Invalid verification token'},
                status=status.HTTP_400_BAD_REQUEST
            )


class UserViewSet(viewsets.ModelViewSet):
    """User profile management endpoints."""
    
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]
    http_method_names = ['get', 'put', 'patch']
    
    def get_object(self):
        """Return current user."""
        return self.request.user
    
    def get_queryset(self):
        """Return queryset for current user."""
        return User.objects.filter(id=self.request.user.id)
    
    @action(detail=False, methods=['get'])
    def me(self, request):
        """Get current user profile."""
        serializer = self.get_serializer(request.user)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def activities(self, request):
        """Get user activity log."""
        activities = UserActivity.objects.filter(user=request.user)[:100]
        serializer = UserActivitySerializer(activities, many=True)
        return Response(serializer.data)


class UserAddressViewSet(viewsets.ModelViewSet):
    """User address management endpoints."""
    
    serializer_class = UserAddressSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        """Return addresses for current user."""
        return UserAddress.objects.filter(user=self.request.user)
    
    def perform_create(self, serializer):
        """Create address for current user."""
        serializer.save(user=self.request.user)
    
    @action(detail=False, methods=['get'])
    def default(self, request):
        """Get default address."""
        address = UserAddress.objects.filter(
            user=request.user,
            is_default=True
        ).first()
        
        if not address:
            return Response(
                {'detail': 'No default address set'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        serializer = self.get_serializer(address)
        return Response(serializer.data)
    
    @action(detail=True, methods=['post'])
    def set_default(self, request, pk=None):
        """Set address as default."""
        address = self.get_object()
        UserAddress.objects.filter(user=request.user).update(is_default=False)
        address.is_default = True
        address.save()
        
        serializer = self.get_serializer(address)
        return Response(serializer.data)


class UserPreferencesViewSet(viewsets.ModelViewSet):
    """User preferences management endpoints."""
    
    serializer_class = UserPreferencesSerializer
    permission_classes = [IsAuthenticated]
    http_method_names = ['get', 'put', 'patch']
    
    def get_object(self):
        """Return preferences for current user."""
        obj, _ = UserPreferences.objects.get_or_create(user=self.request.user)
        return obj
    
    def get_queryset(self):
        """Return queryset for current user preferences."""
        return UserPreferences.objects.filter(user=self.request.user)
