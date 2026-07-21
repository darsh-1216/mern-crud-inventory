import React, { useState, useEffect } from 'react';
import ProductCard from './components/ProductCard';
import { PlusCircle, Database, RotateCcw, AlertCircle, CheckCircle, Package } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || '/api';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  // Form State
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [inStock, setInStock] = useState(true);
  const [editingId, setEditingId] = useState(null);

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');

  // Trigger Toast Notification
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Fetch Products
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/products`);
      if (!res.ok) throw new Error('Failed to fetch products');
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error(err);
      showToast('Error loading products. Is the server running?', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle Form Submit (Add / Edit)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !price) {
      showToast('Product Name and Price are required!', 'error');
      return;
    }

    const productData = { name, price: Number(price), description, category, inStock };

    try {
      let res;
      if (editingId) {
        // Edit Product
        res = await fetch(`${API_URL}/products/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(productData),
        });
      } else {
        // Add Product
        res = await fetch(`${API_URL}/products`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(productData),
        });
      }

      if (!res.ok) throw new Error('Failed to save product');

      const savedProduct = await res.json();
      
      if (editingId) {
        setProducts(products.map(p => p._id === editingId ? savedProduct : p));
        showToast('Product updated successfully!');
      } else {
        setProducts([savedProduct, ...products]);
        showToast('Product created successfully!');
      }

      resetForm();
    } catch (err) {
      console.error(err);
      showToast('Error saving product.', 'error');
    }
  };

  // Populate form for editing
  const handleEdit = (product) => {
    setEditingId(product._id);
    setName(product.name);
    setPrice(product.price);
    setDescription(product.description || '');
    setCategory(product.category || 'Electronics');
    setInStock(product.inStock ?? true);
  };

  // Delete product
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      const res = await fetch(`${API_URL}/products/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete product');
      
      setProducts(products.filter(p => p._id !== id));
      showToast('Product deleted successfully!');
      
      // If we are currently editing the deleted product, reset the form
      if (editingId === id) resetForm();
    } catch (err) {
      console.error(err);
      showToast('Error deleting product.', 'error');
    }
  };

  // Seed default items
  const handleSeed = async () => {
    try {
      const res = await fetch(`${API_URL}/products/seed`, { method: 'POST' });
      if (!res.ok) throw new Error('Failed to seed database');
      const data = await res.json();
      setProducts(data);
      showToast('Database seeded successfully!');
    } catch (err) {
      console.error(err);
      showToast('Error seeding database.', 'error');
    }
  };

  // Reset form
  const resetForm = () => {
    setName('');
    setPrice('');
    setDescription('');
    setCategory('Electronics');
    setInStock(true);
    setEditingId(null);
  };

  // Aggregate stats
  const totalProducts = products.length;
  const inStockCount = products.filter(p => p.inStock).length;
  const averagePrice = totalProducts > 0 
    ? Math.round(products.reduce((acc, p) => acc + p.price, 0) / totalProducts) 
    : 0;

  // Filtered Products list
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (product.description && product.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = filterCategory === 'All' || product.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app-container">
      <header>
        <h1>Product Management</h1>
        <p>Simple MERN CRUD app powered by React + Node.js + MongoDB</p>
      </header>

      {/* Aggregate Stats Cards */}
      <section className="stats-grid">
        <div className="stat-card">
          <h3>Total Products</h3>
          <p>{totalProducts}</p>
        </div>
        <div className="stat-card">
          <h3>Average Price</h3>
          <p>${averagePrice}</p>
        </div>
        <div className="stat-card">
          <h3>In Stock</h3>
          <p>{inStockCount} / {totalProducts}</p>
        </div>
      </section>

      <div className="main-content">
        {/* Form Panel (Create / Update) */}
        <aside className="form-panel">
          <h2>
            <PlusCircle size={20} />
            {editingId ? 'Edit Product' : 'Add New Product'}
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="pname">Product Name</label>
              <input
                id="pname"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., iPhone 15 Pro"
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="pprice">Price ($)</label>
              <input
                id="pprice"
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="e.g., 999"
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="pcategory">Category</label>
              <select
                id="pcategory"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Electronics">Electronics</option>
                <option value="Accessories">Accessories</option>
                <option value="Audio">Audio</option>
                <option value="Furniture">Furniture</option>
                <option value="General">General</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="pdesc">Description</label>
              <textarea
                id="pdesc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief details about the product..."
                rows="3"
              />
            </div>

            <label className="checkbox-group" htmlFor="pstock">
              <input
                id="pstock"
                type="checkbox"
                checked={inStock}
                onChange={(e) => setInStock(e.target.checked)}
              />
              <span>Product is In Stock</span>
            </label>

            <div className="btn-group">
              <button className="btn btn-primary" type="submit">
                {editingId ? 'Update Product' : 'Create Product'}
              </button>
              {editingId && (
                <button className="btn btn-secondary" type="button" onClick={resetForm}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </aside>

        {/* Dashboard Grid Panel */}
        <main className="products-panel">
          <div className="products-header">
            <h2>Products Inventory</h2>
            
            <div className="actions-top">
              <button 
                className="btn btn-secondary btn-small"
                onClick={handleSeed}
                title="Populate with sample data"
              >
                <Database size={14} />
                Seed Sample Data
              </button>
              <button 
                className="btn btn-secondary btn-small"
                onClick={fetchProducts}
                title="Refresh product list"
              >
                <RotateCcw size={14} />
                Refresh
              </button>
            </div>
          </div>

          {/* Filters and Search */}
          <div className="products-header" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
            <div className="form-group" style={{ flexGrow: 1, margin: 0, minWidth: '200px' }}>
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="form-group" style={{ margin: 0, minWidth: '150px' }}>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="All">All Categories</option>
                <option value="Electronics">Electronics</option>
                <option value="Accessories">Accessories</option>
                <option value="Audio">Audio</option>
                <option value="Furniture">Furniture</option>
                <option value="General">General</option>
              </select>
            </div>
          </div>

          {/* Cards Area */}
          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem' }}>Loading products...</div>
          ) : filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Package size={48} />
              <p>No products found.</p>
              <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
                Try seeding sample data or changing your search terms.
              </p>
            </div>
          )}
        </main>
      </div>

      {/* Notifications Alert */}
      {toast && (
        <div className={`toast ${toast.type}`}>
          {toast.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}

export default App;
