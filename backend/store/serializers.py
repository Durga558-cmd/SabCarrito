
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError as DjangoValidationError

from rest_framework import serializers

from .models import (
    Product,
    Restaurant,
    MenuItem,
    Order,
    OrderItem
)


class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = '__all__'


class MenuItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = MenuItem
        fields = '__all__'


class RestaurantSerializer(serializers.ModelSerializer):
    menu_items = MenuItemSerializer(many=True, read_only=True)

    class Meta:
        model = Restaurant
        fields = '__all__'


class RegistrationSerializer(serializers.Serializer):
    full_name = serializers.CharField(max_length=150)
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    def validate_email(self, value):
        value = value.lower()

        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "An account with this email already exists."
            )

        return value

    def validate_password(self, value):
        try:
            validate_password(value)
        except DjangoValidationError as error:
            raise serializers.ValidationError(list(error.messages))

        return value

    def create(self, validated_data):
        full_name = validated_data['full_name'].strip()
        email = validated_data['email']

        user = User.objects.create_user(
            username=email,
            email=email,
            first_name=full_name,
            password=validated_data['password']
        )

        return user


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = [
            'id',
            'item_type',
            'item_name',
            'quantity',
            'price',
            'subtotal'
        ]


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            'id',
            'full_name',
            'phone',
            'address',
            'total_amount',
            'payment_method',
            'status',
            'created_at',
            'items'
        ]


# ADMIN ORDER SERIALIZER
class AdminOrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    customer_email = serializers.EmailField(
        source='user.email',
        read_only=True
    )

    class Meta:
        model = Order
        fields = [
            'id',
            'user',
            'customer_email',
            'full_name',
            'phone',
            'address',
            'total_amount',
            'payment_method',
            'status',
            'created_at',
            'items'
        ]
        read_only_fields = [
            'id',
            'user',
            'customer_email',
            'full_name',
            'phone',
            'address',
            'total_amount',
            'payment_method',
            'created_at',
            'items'
        ]
