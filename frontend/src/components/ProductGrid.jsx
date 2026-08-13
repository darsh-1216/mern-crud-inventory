import React from 'react';
import ProductCard from './ProductCard';
import Loading from './Loading';
import { PackageX } from 'lucide-react';

function ProductGrid({ products, loading, onShowToast }) {
  if (loading) {
    return <Loading message="Fetching products..." />;
  }

  if (!products || products.length === 0) {
    return (
      <div className="empty-state">
        <PackageX size={48} className="empty-icon" />
        <h3>No products found</h3>
        <p>Try adjusting your search criteria or category filter.</p>
      </div>
    );
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} onShowToast={onShowToast} />
      ))}
    </div>
  );
}

export default ProductGrid;
