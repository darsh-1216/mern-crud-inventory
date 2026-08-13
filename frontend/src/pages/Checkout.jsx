import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services/orderService';
import ErrorMessage from '../components/ErrorMessage';
import { CheckCircle2, ShieldCheck, ShoppingCart, ArrowLeft } from 'lucide-react';

function Checkout({ onShowToast }) {
  const { cart, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!cart || cart.length === 0) {
    return (
      <div className="container section">
        <div className="empty-state">
          <h2>No items to checkout</h2>
          <p>Please add products to your cart before proceeding.</p>
          <Link to="/products" className="btn btn-primary margin-top">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const itemsPayload = cart.map((item) => ({
        productId: item.product._id,
        quantity: item.quantity,
      }));

      const createdOrder = await orderService.createOrder(itemsPayload);
      clearCart();
      if (onShowToast) {
        onShowToast(`Order #${createdOrder._id.slice(-6)} placed successfully!`, 'success');
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container section">
      <Link to="/cart" className="btn btn-secondary btn-small margin-bottom">
        <ArrowLeft size={16} /> Back to Cart
      </Link>

      <div className="page-header">
        <h1>Checkout</h1>
        <p>Review and finalize your order placement.</p>
      </div>

      <ErrorMessage message={error} />

      <div className="checkout-grid">
        {/* Delivery / User Information */}
        <div className="checkout-card">
          <h2>Shipping & Customer Details</h2>
          <div className="user-details-box">
            <p><strong>Customer Name:</strong> {user?.name}</p>
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>Account Role:</strong> <span className="badge badge-info">{user?.role}</span></p>
          </div>

          <div className="checkout-notice margin-top">
            <ShieldCheck size={20} className="notice-icon" />
            <div>
              <h4>Server-Verified Checkout</h4>
              <p>
                Product availability and pricing totals are re-calculated on the server to ensure guaranteed stock deduction.
              </p>
            </div>
          </div>

          <button
            onClick={handlePlaceOrder}
            disabled={loading}
            className="btn btn-primary btn-large w-full margin-top"
          >
            {loading ? 'Processing Order...' : 'Confirm & Place Order'}
          </button>
        </div>

        {/* Order Items Summary */}
        <div className="checkout-summary-card">
          <h2>Order Items ({cart.length})</h2>
          <div className="checkout-items-list">
            {cart.map(({ product, quantity }) => (
              <div key={product._id} className="checkout-item-line">
                <div>
                  <span className="checkout-item-name">{product.name}</span>
                  <span className="checkout-item-qty">Qty: {quantity}</span>
                </div>
                <span className="checkout-item-price">
                  ${(product.price * quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <hr />
          <div className="summary-line total-line">
            <span>Total Amount</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
