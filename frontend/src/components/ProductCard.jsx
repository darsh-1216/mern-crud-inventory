import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Eye, AlertTriangle } from 'lucide-react';

function ProductCard({ product, onShowToast }) {
  const { addToCart } = useCart();
  const { _id, name, price, description, category, stock, image } = product;

  const isOutOfStock = stock <= 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (isOutOfStock) return;
    addToCart(product, 1);
    if (onShowToast) {
      onShowToast(`Added "${name}" to your cart!`, 'success');
    }
  };

  return (
    <div className={`product-card ${isOutOfStock ? 'out-of-stock' : ''}`}>
      <div className="product-image-container">
        <img
          src={image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80'}
          alt={name}
          className="product-image"
        />
        <span className="product-category">{category}</span>

        {isOutOfStock ? (
          <span className="stock-badge badge-out">
            <AlertTriangle size={12} /> Out of Stock
          </span>
        ) : (
          <span className="stock-badge badge-in">
            {stock} in stock
          </span>
        )}
      </div>

      <div className="product-info">
        <h3 className="product-title">
          <Link to={`/products/${_id}`}>{name}</Link>
        </h3>
        <p className="product-desc">
          {description || 'High quality inventory product item.'}
        </p>

        <div className="product-card-footer">
          <div className="product-price">${price}</div>

          <div className="product-actions">
            <Link to={`/products/${_id}`} className="btn-icon" title="View Details">
              <Eye size={18} />
            </Link>
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className={`btn-cart ${isOutOfStock ? 'disabled' : ''}`}
              title={isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            >
              <ShoppingCart size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
