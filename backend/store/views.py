
from decimal import Decimal

from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.db import transaction

from rest_framework import generics, status, viewsets
from rest_framework.authentication import TokenAuthentication
from rest_framework.authtoken.models import Token
from rest_framework.permissions import AllowAny, IsAuthenticated, IsAdminUser
from rest_framework.views import APIView
from rest_framework.response import Response

from .models import Product, Restaurant, MenuItem, Order, OrderItem

from .serializers import (
    ProductSerializer,
    RestaurantSerializer,
    MenuItemSerializer,
    RegistrationSerializer,
    OrderSerializer,
    AdminOrderSerializer
)


# CUSTOMER APIs

class ProductListView(generics.ListAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer


class RestaurantListView(generics.ListAPIView):
    queryset = Restaurant.objects.all()
    serializer_class = RestaurantSerializer


class RestaurantDetailView(generics.RetrieveAPIView):
    queryset = Restaurant.objects.all()
    serializer_class = RestaurantSerializer


class MenuItemListView(generics.ListAPIView):
    queryset = MenuItem.objects.all()
    serializer_class = MenuItemSerializer


class RegisterView(APIView):
    def post(self, request):
        serializer = RegistrationSerializer(data=request.data)

        if serializer.is_valid():
            user = serializer.save()

            return Response(
                {
                    "message": "Account created successfully!",
                    "user": {
                        "id": user.id,
                        "full_name": user.first_name,
                        "email": user.email
                    }
                },
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class LoginView(APIView):
    def post(self, request):
        email = request.data.get('email', '').strip().lower()
        password = request.data.get('password', '')

        user = authenticate(
            request,
            username=email,
            password=password
        )

        if user is None:
            return Response(
                {"error": "Invalid email or password."},
                status=status.HTTP_400_BAD_REQUEST
            )

        token, created = Token.objects.get_or_create(user=user)

        return Response(
            {
                "message": "Login successful!",
                "token": token.key,
                "user": {
                    "id": user.id,
                    "full_name": user.first_name,
                    "email": user.email
                }
            },
            status=status.HTTP_200_OK
        )


class CreateOrderView(APIView):
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]

    def post(self, request):
        full_name = request.data.get('full_name', '').strip()
        phone = request.data.get('phone', '').strip()
        address = request.data.get('address', '').strip()
        items = request.data.get('items', [])

        if not full_name or not phone or not address:
            return Response(
                {"error": "Please provide all customer details."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not phone.isdigit() or len(phone) != 10:
            return Response(
                {"error": "Please enter a valid 10-digit phone number."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not isinstance(items, list) or not items:
            return Response(
                {"error": "Your cart is empty."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            with transaction.atomic():
                total_amount = Decimal('0.00')
                order_items = []

                for item in items:
                    item_type = item.get('type')
                    item_id = item.get('id')
                    quantity = item.get('quantity')

                    if item_type not in ['product', 'food']:
                        raise ValueError("Invalid item type.")

                    if (
                        not isinstance(item_id, int)
                        or isinstance(item_id, bool)
                        or not isinstance(quantity, int)
                        or isinstance(quantity, bool)
                        or quantity < 1
                        or quantity > 100
                    ):
                        raise ValueError("Invalid item ID or quantity.")

                    if item_type == 'product':
                        db_item = Product.objects.get(id=item_id)
                    else:
                        db_item = MenuItem.objects.get(id=item_id)

                    price = db_item.price
                    subtotal = price * quantity
                    total_amount += subtotal

                    order_items.append({
                        'item_type': item_type,
                        'item_name': db_item.name,
                        'quantity': quantity,
                        'price': price,
                        'subtotal': subtotal
                    })

                order = Order.objects.create(
                    user=request.user,
                    full_name=full_name,
                    phone=phone,
                    address=address,
                    total_amount=total_amount,
                    payment_method='COD'
                )

                for item in order_items:
                    OrderItem.objects.create(
                        order=order,
                        **item
                    )

            return Response(
                {
                    "message": "Order placed successfully!",
                    "order_id": order.id,
                    "total_amount": str(order.total_amount),
                    "status": order.status
                },
                status=status.HTTP_201_CREATED
            )

        except (Product.DoesNotExist, MenuItem.DoesNotExist):
            return Response(
                {"error": "One or more cart items were not found."},
                status=status.HTTP_400_BAD_REQUEST
            )

        except (ValueError, TypeError, AttributeError):
            return Response(
                {"error": "Invalid order details. Please check your cart."},
                status=status.HTTP_400_BAD_REQUEST
            )


class MyOrdersView(generics.ListAPIView):
    serializer_class = OrderSerializer
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(
            user=self.request.user
        ).prefetch_related('items')


# ADMIN LOGIN

class AdminLoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get('email', '').strip()
        password = request.data.get('password', '')

        user = User.objects.filter(
            email__iexact=email
        ).first()

        if user is None:
            return Response(
                {"error": "Invalid admin credentials or access denied."},
                status=status.HTTP_403_FORBIDDEN
            )

        authenticated_user = authenticate(
            request,
            username=user.username,
            password=password
        )

        if (
            authenticated_user is None
            or not authenticated_user.is_staff
        ):
            return Response(
                {"error": "Invalid admin credentials or access denied."},
                status=status.HTTP_403_FORBIDDEN
            )

        token, created = Token.objects.get_or_create(
            user=authenticated_user
        )

        return Response(
            {
                "message": "Admin login successful!",
                "token": token.key,
                "user": {
                    "id": authenticated_user.id,
                    "full_name": authenticated_user.first_name,
                    "email": authenticated_user.email,
                    "is_staff": authenticated_user.is_staff
                }
            },
            status=status.HTTP_200_OK
        )


# ADMIN DASHBOARD STATISTICS

class AdminDashboardView(APIView):
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated, IsAdminUser]

    def get(self, request):
        return Response({
            "total_products": Product.objects.count(),
            "total_restaurants": Restaurant.objects.count(),
            "total_menu_items": MenuItem.objects.count(),
            "total_orders": Order.objects.count(),
            "total_customers": User.objects.filter(
                is_staff=False,
                is_superuser=False
            ).count(),
            "pending_orders": Order.objects.filter(
                status='Pending'
            ).count()
        })


# ADMIN PRODUCT MANAGEMENT

class AdminProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated, IsAdminUser]


# ADMIN RESTAURANT MANAGEMENT

class AdminRestaurantViewSet(viewsets.ModelViewSet):
    queryset = Restaurant.objects.all()
    serializer_class = RestaurantSerializer
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated, IsAdminUser]


# ADMIN MENU MANAGEMENT

class AdminMenuItemViewSet(viewsets.ModelViewSet):
    queryset = MenuItem.objects.select_related('restaurant').all()
    serializer_class = MenuItemSerializer
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated, IsAdminUser]


# ADMIN ORDER MANAGEMENT

class AdminOrderViewSet(viewsets.ModelViewSet):
    queryset = Order.objects.select_related(
        'user'
    ).prefetch_related('items').all()

    serializer_class = AdminOrderSerializer
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated, IsAdminUser]

    http_method_names = ['get', 'patch', 'head', 'options']
