import React, { useState, useEffect } from 'react';
import { orderService } from '../services/orderService';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { Package, Calendar, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await orderService.getMyOrders();
        setOrders(data);
      } catch (err) {
        setError(err.message || 'Failed to fetch order history');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) return <div className="container section"><Loading message="Fetching your orders..." /></div>;

  return (
    <div className="container section">
      <div className="page-header">
        <h1>My Order History</h1>
        <p>Track your past purchases and current order statuses.</p>
      </div>

      <ErrorMessage message={error} />

      {orders.length === 0 ? (
        <div className="empty-state">
          <Package size={48} className="empty-icon" />
          <h2>No orders found</h2>
          <p>You haven't placed any orders yet.</p>
          <Link to="/products" className="btn btn-primary margin-top">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-card-header">
                <div>
                  <span className="order-card-id">Order #{order._id}</span>
                  <span className="order-card-date">
                    <Calendar size={14} /> {new Date(order.createdAt).toLocaleString()}
                  </span>
                </div>
                <span className={`status-badge status-${order.status}`}>
                  {order.status}
                </span>
              </div>

              <div className="order-items-table">
                {order.items.map((item, idx) => (
                  <div key={idx} className="order-item-row">
                    <div className="order-item-name">
                      <Tag size={14} /> {item.name}
                    </div>
                    <div className="order-item-qty">Qty: {item.quantity}</div>
                    <div className="order-item-price">${(item.price * item.quantity).toFixed(2)}</div>
                  </div>
                ))}
              </div>

              <div className="order-card-footer">
                <span>Total Amount:</span>
                <span className="order-total-price">${order.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyOrders;
