import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productService } from '../services/productService';
import { useCart } from '../context/CartContext';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { ShoppingCart, ArrowLeft, CheckCircle, AlertTriangle, ShieldCheck } from 'lucide-react';

function ProductDetails({ onShowToast }) {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await productService.getProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message || 'Failed to load product details');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <Loading message="Loading product details..." />;
  if (error) return <div className="container section"><ErrorMessage message={error} /></div>;
  if (!product) return null;

  const isOutOfStock = product.stock <= 0;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(product, quantity);
    if (onShowToast) {
      onShowToast(`Added ${quantity} x "${product.name}" to cart!`, 'success');
    }
  };

  return (
    <div className="container section">
      <Link to="/products" className="btn btn-secondary btn-small margin-bottom">
        <ArrowLeft size={16} /> Back to Products
      </Link>

      <div className="product-details-grid">
        <div className="details-image-card">
          <img
            src={product.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80'}
            alt={product.name}
          />
        </div>

        <div className="details-content">
          <span className="details-category">{product.category}</span>
          <h1 className="details-title">{product.name}</h1>
          <div className="details-price">${product.price}</div>

          <div className="details-stock-status">
            {isOutOfStock ? (
              <span className="stock-tag out">
                <AlertTriangle size={16} /> Out of Stock
              </span>
            ) : (
              <span className="stock-tag in">
                <CheckCircle size={16} /> In Stock ({product.stock} available)
              </span>
            )}
          </div>

          <p className="details-description">
            {product.description || 'No detailed description provided.'}
          </p>

          {!isOutOfStock && (
            <div className="quantity-selector">
              <label htmlFor="qty">Quantity:</label>
              <div className="qty-controls">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="qty-btn"
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <input
                  id="qty"
                  type="number"
                  value={quantity}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 1;
                    setQuantity(Math.max(1, Math.min(val, product.stock)));
                  }}
                  min="1"
                  max={product.stock}
                />
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  className="qty-btn"
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>
            </div>
          )}

          <div className="details-actions">
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className={`btn btn-primary btn-large ${isOutOfStock ? 'disabled' : ''}`}
            >
              <ShoppingCart size={20} />
              {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>

          <div className="details-guarantee">
            <ShieldCheck size={20} />
            <span>Guaranteed Authentic & Verified Live Stock</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
