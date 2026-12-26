
import { useCart } from '../CartContext';
import { useNavigate } from 'react-router-dom';

function Cart() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    totalPrice,
  } = useCart();

  const navigate = useNavigate();

  return (
    <section className="cart-page">
      <h1>My Shopping Cart 🛒</h1>
      <p className="cart-subtitle">
        Your products and favourite food in one place.
      </p>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your Cart is Empty</h2>
          <p>Start exploring products and restaurants!</p>

          <button onClick={() => navigate('/products')}>
            Explore Products
          </button>

          <button onClick={() => navigate('/restaurants')}>
            Explore Restaurants
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item) => (
              <div
                className="cart-item"
                key={`${item.type}-${item.id}-${item.restaurantId ?? 'none'}`}
              >
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>
                    {item.type === 'food' ? 'Restaurant Food' : 'Product'}
                  </p>
                  <p>₹{item.price} each</p>
                </div>

                <div className="quantity-controls">
                  <button
                    onClick={() =>
                      updateQuantity(
                        item.id,
                        item.type,
                        item.restaurantId,
                        item.quantity - 1
                      )
                    }
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      updateQuantity(
                        item.id,
                        item.type,
                        item.restaurantId,
                        item.quantity + 1
                      )
                    }
                  >
                    +
                  </button>
                </div>

                <p>₹{item.price * item.quantity}</p>

                <button
                  className="remove-btn"
                  onClick={() =>
                    removeFromCart(
                      item.id,
                      item.type,
                      item.restaurantId
                    )
                  }
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>
            <h3>Total: ₹{totalPrice}</h3>

            <button
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
