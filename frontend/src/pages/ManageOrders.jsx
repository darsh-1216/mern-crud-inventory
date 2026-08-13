import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderService } from '../services/orderService';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { ArrowLeft, RefreshCw, ShoppingBag, Calendar, User, Tag } from 'lucide-react';

function ManageOrders({ onShowToast }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await orderService.getAllOrders();
      setOrders(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch customer orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    try {
      const updated = await orderService.updateOrderStatus(orderId, newStatus);
      setOrders(orders.map((o) => (o._id === orderId ? updated : o)));
      if (onShowToast) {
        onShowToast(`Order #${orderId.slice(-6)} status updated to "${newStatus}"!`, 'success');
      }
    } catch (err) {
      setError(err.message || 'Failed to update order status');
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <div className="container section"><Loading message="Loading customer orders..." /></div>;

  return (
    <div className="container section">
      <Link to="/admin" className="btn btn-secondary btn-small margin-bottom">
        <ArrowLeft size={16} /> Back to Admin Portal
      </Link>

      <div className="page-header">
        <h1>Manage Customer Orders</h1>
        <p>Review customer purchases and update order fulfillment statuses.</p>
      </div>

      <ErrorMessage message={error} />

      {orders.length === 0 ? (
        <div className="empty-state">
          <ShoppingBag size={48} className="empty-icon" />
          <h2>No orders found</h2>
          <p>No customer orders have been placed yet.</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id} className="order-card admin-order-card">
              <div className="order-card-header">
                <div>
                  <span className="order-card-id">Order #{order._id}</span>
                  <div className="order-card-user">
                    <User size={14} /> {order.user?.name || 'Customer'} ({order.user?.email || 'N/A'})
                  </div>
                  <span className="order-card-date">
                    <Calendar size={14} /> {new Date(order.createdAt).toLocaleString()}
                  </span>
                </div>

                <div className="order-status-changer">
                  <label htmlFor={`status-${order._id}`}>Status:</label>
                  <select
                    id={`status-${order._id}`}
                    value={order.status}
                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    disabled={updatingId === order._id}
                    className={`status-select status-${order.status}`}
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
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

export default ManageOrders;
