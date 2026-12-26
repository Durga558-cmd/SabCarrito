
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    ProductListView,
    RestaurantListView,
    RestaurantDetailView,
    MenuItemListView,
    RegisterView,
    LoginView,
    CreateOrderView,
    MyOrdersView,
    AdminLoginView,
    AdminDashboardView,
    AdminProductViewSet,
    AdminRestaurantViewSet,
    AdminMenuItemViewSet,
    AdminOrderViewSet
)


# Admin API Router
admin_router = DefaultRouter()

admin_router.register(
    'products',
    AdminProductViewSet,
    basename='admin-products'
)

admin_router.register(
    'restaurants',
    AdminRestaurantViewSet,
    basename='admin-restaurants'
)

admin_router.register(
    'menu-items',
    AdminMenuItemViewSet,
    basename='admin-menu-items'
)

admin_router.register(
    'orders',
    AdminOrderViewSet,
    basename='admin-orders'
)


urlpatterns = [
    # Customer APIs
    path('products/', ProductListView.as_view(), name='products'),
    path('restaurants/', RestaurantListView.as_view(), name='restaurants'),
    path(
        'restaurants/<int:pk>/',
        RestaurantDetailView.as_view(),
        name='restaurant-detail'
    ),
    path('menu-items/', MenuItemListView.as_view(), name='menu-items'),
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('orders/', CreateOrderView.as_view(), name='create-order'),
    path('my-orders/', MyOrdersView.as_view(), name='my-orders'),

    # Admin APIs
    path('admin/login/', AdminLoginView.as_view(), name='admin-login'),
    path(
        'admin/dashboard/',
        AdminDashboardView.as_view(),
        name='admin-dashboard'
    ),
    path('admin/', include(admin_router.urls)),
]
