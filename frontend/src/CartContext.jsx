
import { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // Add item to cart
  const addToCart = (item) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (cartItem) =>
          cartItem.id === item.id &&
          cartItem.type === item.type &&
          cartItem.restaurantId === item.restaurantId
      );

      if (existingItem) {
        return prevItems.map((cartItem) =>
          cartItem.id === item.id &&
          cartItem.type === item.type &&
          cartItem.restaurantId === item.restaurantId
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }

      return [...prevItems, { ...item, quantity: 1 }];
    });
  };

  // Remove item from cart
  const removeFromCart = (id, type, restaurantId) => {
    setCartItems((prevItems) =>
      prevItems.filter(
        (item) =>
          !(
            item.id === id &&
            item.type === type &&
            item.restaurantId === restaurantId
          )
      )
    );
  };

  // Update item quantity
  const updateQuantity = (id, type, restaurantId, quantity) => {
    if (quantity < 1) {
      removeFromCart(id, type, restaurantId);
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id &&
        item.type === type &&
        item.restaurantId === restaurantId
          ? { ...item, quantity }
          : item
      )
    );
  };

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Clear cart after successful order
  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        totalPrice,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
