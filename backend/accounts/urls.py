"""URL configuration for accounts app."""

from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import AuthViewSet, UserViewSet, UserAddressViewSet, UserPreferencesViewSet

router = DefaultRouter()
router.register(r'users', UserViewSet, basename='user')
router.register(r'addresses', UserAddressViewSet, basename='address')
router.register(r'preferences', UserPreferencesViewSet, basename='preferences')

urlpatterns = [
    path('', include(router.urls)),
    path('auth/register/', AuthViewSet.as_view({'post': 'register'}), name='register'),
    path('auth/login/', AuthViewSet.as_view({'post': 'login'}), name='login'),
    path('auth/logout/', AuthViewSet.as_view({'post': 'logout'}), name='logout'),
    path('auth/change-password/', AuthViewSet.as_view({'post': 'change_password'}), name='change_password'),
    path('auth/password-reset/', AuthViewSet.as_view({'post': 'password_reset'}), name='password_reset'),
    path('auth/password-reset-confirm/', AuthViewSet.as_view({'post': 'password_reset_confirm'}), name='password_reset_confirm'),
    path('auth/verify-email/', AuthViewSet.as_view({'post': 'verify_email'}), name='verify_email'),
]
