
import { useState } from 'react';
import { useCart } from '../CartContext';
import { useNavigate } from 'react-router-dom';
import { createOrder } from '../api';

function Checkout() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    address: '',
  });

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      navigate('/products');
      return;
    }

    if (!sessionStorage.getItem('authToken')) {
      alert('Please login before placing your order.');
      navigate('/login');
      return;
    }

    setLoading(true);
    setError('');

    const orderData = {
      full_name: customer.name.trim(),
      phone: customer.phone.trim(),
      address: customer.address.trim(),
      items: cartItems.map((item) => ({
        id: item.id,
        type: item.type,
        quantity: item.quantity,
      })),
    };

    try {
      const result = await createOrder(orderData);

      setOrderDetails(result);
      setOrderPlaced(true);
      clearCart();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (orderPlaced && orderDetails) {
    return (
      <section className="order-success-page">
        <div className="success-glow success-glow-one"></div>
        <div className="success-glow success-glow-two"></div>

        <div className="success-card">

          <div className="success-icon-wrapper">
            <div className="success-icon">
              <svg
                viewBox="0 0 52 52"
                className="success-check"
                aria-hidden="true"
              >
                <circle
                  cx="26"
                  cy="26"
                  r="24"
                  fill="none"
                />
                <path
                  d="M14 27 L22 35 L39 17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <p className="success-label">ORDER CONFIRMED</p>

          <h1>
            Order Placed
            <span> Successfully!</span>
          </h1>

          <p className="success-description">
            Thank you for choosing Sab&Carrito.
            Your order has been placed successfully.
          </p>

          <div className="success-order-id">
            <span>YOUR ORDER ID</span>
            <h2>#{orderDetails.order_id}</h2>
          </div>

          <div className="success-details">

            <div className="success-detail-row">
              <div className="success-detail-info">
                <span className="success-detail-icon">₹</span>
                <span>Order Total</span>
              </div>

              <strong>
                ₹{Number(orderDetails.total_amount).toLocaleString('en-IN', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </strong>
            </div>

            <div className="success-detail-row">
              <div className="success-detail-info">
                <span className="success-detail-icon">💳</span>
                <span>Payment Method</span>
              </div>

              <strong>Cash on Delivery</strong>
            </div>

            <div className="success-detail-row">
              <div className="success-detail-info">
                <span className="success-detail-icon">📦</span>
                <span>Order Status</span>
              </div>

              <span className="success-status">
                {orderDetails.status}
              </span>
            </div>

          </div>

          <div className="success-actions">
            <button
              className="success-primary-btn"
              onClick={() => navigate('/products')}
            >
              Continue Shopping
              <span>→</span>
            </button>

            <button
              className="success-secondary-btn"
              onClick={() => navigate('/')}
            >
              Back to Home
            </button>
          </div>

          <p className="success-footer">
            THANK YOU FOR SHOPPING WITH SAB&CARRITO
          </p>

        </div>
      </section>
    );
  }

  return (
    <section className="checkout-page">
      <h1>Checkout</h1>

      <p>Complete your details to place your order.</p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full Name"
          required
          value={customer.name}
          onChange={(e) =>
            setCustomer({ ...customer, name: e.target.value })
          }
        />

        <input
          type="tel"
          placeholder="Phone Number"
          required
          pattern="[0-9]{10}"
          value={customer.phone}
          onChange={(e) =>
            setCustomer({ ...customer, phone: e.target.value })
          }
        />

        <textarea
          placeholder="Delivery Address"
          required
          value={customer.address}
          onChange={(e) =>
            setCustomer({ ...customer, address: e.target.value })
          }
        />

        <h2>Order Total: ₹{totalPrice}</h2>

        <p>Payment Method: Cash on Delivery</p>

        {error && (
          <p style={{ color: '#ff6b6b' }}>{error}</p>
        )}

        <button type="submit" disabled={loading}>
          {loading ? 'Placing Order...' : 'Place Order'}
        </button>
      </form>
    </section>
  );
}

export default Checkout;
