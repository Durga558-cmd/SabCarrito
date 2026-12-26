
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMyOrders } from '../api';
import './MyOrders.css';

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchOrders() {
      try {
        const data = await getMyOrders();
        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, []);

  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  };

  if (loading) {
    return (
      <section className="my-orders-page">
        <p className="orders-message">Loading your orders...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="my-orders-page">
        <h1>My Orders</h1>
        <p className="orders-error">{error}</p>
        <Link to="/products" className="orders-btn">
          Explore Products
        </Link>
      </section>
    );
  }

  return (
    <section className="my-orders-page">
      <div className="orders-header">
        <p className="section-tag">YOUR PURCHASES</p>
        <h1>My Orders</h1>
        <p>Track your orders and explore your purchase history.</p>
      </div>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <div className="empty-orders-icon">📦</div>
          <h2>No Orders Yet</h2>
          <p>
            You haven't placed any orders yet.
            Start exploring products and delicious food!
          </p>

          <Link to="/products" className="orders-btn">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="orders-container">
          {orders.map((order) => (
            <div className="order-card" key={order.id}>
              <div className="order-top">
                <div>
                  <p className="order-label">ORDER ID</p>
                  <h2>#{order.id}</h2>
                  <p className="order-date">
                    {formatDate(order.created_at)}
                  </p>
                </div>

                <span
                  className={`order-status ${order.status.toLowerCase()}`}
                >
                  {order.status}
                </span>
              </div>

              <div className="order-items">
                <h3>Ordered Items</h3>

                {order.items.map((item) => (
                  <div className="order-item" key={item.id}>
                    <div>
                      <h4>{item.item_name}</h4>
                      <p>
                        {item.item_type === 'product'
                          ? '🛍️ Product'
                          : '🍽️ Food'}
                      </p>
                      <p>Quantity: {item.quantity}</p>
                    </div>

                    <span>
                      ₹{Number(item.price).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>

              <div className="order-bottom">
                <div>
                  <p>Payment Method</p>
                  <strong>{order.payment_method}</strong>
                </div>

                <div className="order-total">
                  <p>Total Amount</p>
                  <h3>
                    ₹{Number(order.total_amount).toLocaleString('en-IN')}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="orders-footer">
        <Link to="/products">Explore Products</Link>
        <Link to="/restaurants">Explore Restaurants</Link>
      </div>
    </section>
  );
}

export default MyOrders;
