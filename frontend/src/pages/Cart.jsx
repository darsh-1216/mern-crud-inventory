import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Trash2, ArrowRight, ArrowLeft } from 'lucide-react';

function Cart() {
  const { cart, updateQuantity, removeFromCart, clearCart, subtotal } = useCart();
  const navigate = useNavigate();

  if (!cart || cart.length === 0) {
    return (
      <div className="container section">
        <div className="empty-state">
          <ShoppingBag size={56} className="empty-icon" />
          <h2>Your Cart is Empty</h2>
          <p>Explore our products catalog to add items to your cart.</p>
          <Link to="/products" className="btn btn-primary margin-top">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container section">
      <div className="page-header">
        <h1>Your Shopping Cart</h1>
        <p>Review items before placing your order.</p>
      </div>

      <div className="cart-layout">
        <div className="cart-items-list">
          <div className="cart-items-header">
            <span>Product</span>
            <span>Quantity</span>
            <span>Subtotal</span>
            <span>Action</span>
          </div>

          {cart.map(({ product, quantity }) => (
            <div key={product._id} className="cart-item-row">
              <div className="cart-product-info">
                <img
                  src={product.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80'}
                  alt={product.name}
                  className="cart-product-img"
                />
                <div>
                  <Link to={`/products/${product._id}`} className="cart-product-name">
                    {product.name}
                  </Link>
                  <span className="cart-product-price">${product.price} each</span>
                </div>
              </div>

              <div className="cart-qty-picker">
                <button
                  onClick={() => updateQuantity(product._id, quantity - 1)}
                  className="qty-btn"
                >
                  -
                </button>
                <span>{quantity}</span>
                <button
                  onClick={() => updateQuantity(product._id, quantity + 1)}
                  className="qty-btn"
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>

              <div className="cart-item-total">
                ${(product.price * quantity).toFixed(2)}
              </div>

              <div>
                <button
                  onClick={() => removeFromCart(product._id)}
                  className="btn-icon-danger"
                  title="Remove Item"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}

          <div className="cart-actions-row">
            <Link to="/products" className="btn btn-secondary btn-small">
              <ArrowLeft size={16} /> Continue Shopping
            </Link>
            <button onClick={clearCart} className="btn btn-secondary btn-small btn-danger-text">
              Clear Cart
            </button>
          </div>
        </div>

        <div className="cart-summary-card">
          <h3>Order Summary</h3>
          <div className="summary-line">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-line">
            <span>Estimated Shipping</span>
            <span style={{ color: 'var(--success)' }}>Free</span>
          </div>
          <hr />
          <div className="summary-line total-line">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <button
            onClick={() => navigate('/checkout')}
            className="btn btn-primary w-full btn-large margin-top"
          >
            Proceed to Checkout <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
