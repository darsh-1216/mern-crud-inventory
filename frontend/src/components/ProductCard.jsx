import React from 'react';
import { Pencil, Trash2 } from 'lucide-react';

function ProductCard({ product, onEdit, onDelete }) {
  const { name, price, description, category, inStock } = product;

  return (
    <div className="card">
      <div>
        <div className="card-header">
          <span className="card-category">{category}</span>
          <span className={`card-stock ${inStock ? 'in' : 'out'}`}>
            {inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
        
        <h3 className="card-title">{name}</h3>
        <p className="card-desc">{description || 'No description provided.'}</p>
      </div>

      <div className="card-footer">
        <span className="card-price">${price}</span>
        <div className="card-actions">
          <button 
            onClick={() => onEdit(product)} 
            title="Edit Product"
            aria-label="Edit"
          >
            <Pencil size={16} />
          </button>
          <button 
            className="delete" 
            onClick={() => onDelete(product._id)} 
            title="Delete Product"
            aria-label="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
