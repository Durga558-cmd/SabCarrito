
from django.contrib import admin
from .models import Product, Restaurant, MenuItem, Order, OrderItem


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'category', 'price')
    search_fields = ('name', 'category')
    list_filter = ('category',)


@admin.register(Restaurant)
class RestaurantAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'cuisine', 'rating', 'delivery_time')
    search_fields = ('name', 'cuisine')
    list_filter = ('cuisine',)


@admin.register(MenuItem)
class MenuItemAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'restaurant', 'price')
    search_fields = ('name',)
    list_filter = ('restaurant',)


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = (
        'item_type',
        'item_name',
        'quantity',
        'price',
        'subtotal',
    )


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'full_name',
        'phone',
        'total_amount',
        'payment_method',
        'status',
        'created_at',
    )

    search_fields = ('full_name', 'phone', 'user__email')

    list_filter = ('status', 'payment_method', 'created_at')

    readonly_fields = ('created_at', 'total_amount')

    inlines = [OrderItemInline]
