import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { orderService } from '../services/orderService';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { User, ShoppingBag, Package, Clock, ArrowRight } from 'lucide-react';

function CustomerDashboard() {
  const { user } = useAuth();
  const { totalItems, subtotal } = useCart();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await orderService.getMyOrders();
        setOrders(data);
      } catch (err) {
        setError(err.message || 'Failed to load order history');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="container section">
      <div className="dashboard-header">
        <div>
          <h1>Welcome, {user?.name}</h1>
          <p>Customer Account & Order Portal</p>
        </div>
        <Link to="/orders" className="btn btn-secondary">
          <Package size={18} /> View All Orders
        </Link>
      </div>

      <ErrorMessage message={error} />

      {/* Metrics Cards */}
      <div className="stats-grid margin-bottom">
        <div className="stat-card">
          <h3>Total Orders Placed</h3>
          <p>{loading ? '...' : orders.length}</p>
        </div>
        <div className="stat-card">
          <h3>Active Cart Items</h3>
          <p>{totalItems}</p>
        </div>
        <div className="stat-card">
          <h3>Cart Value</h3>
          <p>${subtotal.toFixed(2)}</p>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Recent Orders Overview */}
        <div className="dashboard-card">
          <div className="card-header-flex">
            <h2>Recent Orders</h2>
            <Link to="/orders" className="link-arrow">
              See all <ArrowRight size={14} />
            </Link>
          </div>

          {loading ? (
            <Loading message="Loading recent orders..." />
          ) : orders.length === 0 ? (
            <div className="empty-state-small">
              <Clock size={32} />
              <p>No past orders yet.</p>
              <Link to="/products" className="btn btn-primary btn-small margin-top">
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="orders-mini-list">
              {orders.slice(0, 3).map((order) => (
                <div key={order._id} className="order-mini-item">
                  <div>
                    <span className="order-id">Order #{order._id.slice(-6)}</span>
                    <span className="order-date">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="order-status-price">
                    <span className={`status-badge status-${order.status}`}>
                      {order.status}
                    </span>
                    <span className="order-price">${order.totalAmount.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Account Details & Quick Actions */}
        <div className="dashboard-card">
          <h2>Account Details</h2>
          <div className="profile-details">
            <div className="profile-row">
              <User size={18} />
              <div>
                <label>Name</label>
                <p>{user?.name}</p>
              </div>
            </div>
            <div className="profile-row">
              <ShoppingBag size={18} />
              <div>
                <label>Email</label>
                <p>{user?.email}</p>
              </div>
            </div>
          </div>

          <hr className="margin-y" />

          <h3>Quick Actions</h3>
          <div className="btn-group-vertical">
            <Link to="/products" className="btn btn-primary w-full">
              Browse Products
            </Link>
            <Link to="/cart" className="btn btn-secondary w-full">
              View Shopping Cart ({totalItems})
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomerDashboard;
