import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../services/productService';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { PlusCircle, Pencil, Trash2, ArrowLeft, RefreshCw, Layers } from 'lucide-react';

function ManageProducts({ onShowToast }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Form State
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [stock, setStock] = useState(10);
  const [image, setImage] = useState('');
  const [editingId, setEditingId] = useState(null);

  // Restock State
  const [restockId, setRestockId] = useState(null);
  const [restockAmount, setRestockAmount] = useState(10);

  const fetchProducts = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await productService.getProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch inventory products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const resetForm = () => {
    setName('');
    setPrice('');
    setDescription('');
    setCategory('Electronics');
    setStock(10);
    setImage('');
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || price === '' || price < 0) {
      setError('Product Name and valid non-negative Price are required');
      return;
    }

    const payload = {
      name,
      price: Number(price),
      description,
      category,
      stock: Number(stock),
      image: image || undefined,
    };

    try {
      if (editingId) {
        const updated = await productService.updateProduct(editingId, payload);
        setProducts(products.map((p) => (p._id === editingId ? updated : p)));
        if (onShowToast) onShowToast(`Product "${updated.name}" updated successfully!`, 'success');
      } else {
        const created = await productService.createProduct(payload);
        setProducts([created, ...products]);
        if (onShowToast) onShowToast(`Product "${created.name}" created successfully!`, 'success');
      }
      resetForm();
    } catch (err) {
      setError(err.message || 'Failed to save product');
    }
  };

  const handleEdit = (p) => {
    setEditingId(p._id);
    setName(p.name);
    setPrice(p.price);
    setDescription(p.description || '');
    setCategory(p.category || 'Electronics');
    setStock(p.stock !== undefined ? p.stock : 10);
    setImage(p.image || '');
  };

  const handleDelete = async (id, prodName) => {
    if (!window.confirm(`Are you sure you want to delete product "${prodName}"?`)) return;
    try {
      await productService.deleteProduct(id);
      setProducts(products.filter((p) => p._id !== id));
      if (editingId === id) resetForm();
      if (onShowToast) onShowToast('Product deleted successfully!', 'success');
    } catch (err) {
      setError(err.message || 'Failed to delete product');
    }
  };

  const handleRestockSubmit = async (e) => {
    e.preventDefault();
    if (!restockId || restockAmount <= 0) return;

    try {
      const updated = await productService.restockProduct(restockId, restockAmount);
      setProducts(products.map((p) => (p._id === restockId ? updated : p)));
      if (onShowToast) onShowToast(`Restocked ${restockAmount} units for "${updated.name}"!`, 'success');
      setRestockId(null);
      setRestockAmount(10);
    } catch (err) {
      setError(err.message || 'Failed to restock product');
    }
  };

  return (
    <div className="container section">
      <Link to="/admin" className="btn btn-secondary btn-small margin-bottom">
        <ArrowLeft size={16} /> Back to Admin Portal
      </Link>

      <div className="page-header">
        <h1>Manage Product Inventory</h1>
        <p>Create, update, delete, and restock products.</p>
      </div>

      <ErrorMessage message={error} />

      <div className="main-content">
        {/* Form Panel Sidebar */}
        <aside className="form-panel">
          <h2>
            <PlusCircle size={20} />
            {editingId ? 'Edit Product' : 'Add New Product'}
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Product Name *</label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Wireless Mouse"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="price">Price ($) *</label>
              <input
                id="price"
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="49.99"
                min="0"
                step="0.01"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="stock">Stock Quantity *</label>
              <input
                id="stock"
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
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
              <label htmlFor="image">Image URL</label>
              <input
                id="image"
                type="url"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://images.unsplash.com/..."
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Item features..."
              />
            </div>

            <div className="btn-group">
              <button type="submit" className="btn btn-primary w-full">
                {editingId ? 'Update Product' : 'Create Product'}
              </button>
              {editingId && (
                <button type="button" onClick={resetForm} className="btn btn-secondary w-full">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </aside>

        {/* Inventory List Table / Grid */}
        <main className="products-panel">
          <div className="products-header">
            <h2>Inventory Items ({products.length})</h2>
            <button onClick={fetchProducts} className="btn btn-secondary btn-small">
              <RefreshCw size={14} /> Refresh
            </button>
          </div>

          {loading ? (
            <Loading message="Fetching inventory table..." />
          ) : (
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p._id} className={p.stock <= 0 ? 'out-of-stock-row' : ''}>
                      <td>
                        <img src={p.image} alt={p.name} className="table-thumb" />
                      </td>
                      <td>
                        <strong>{p.name}</strong>
                      </td>
                      <td>
                        <span className="badge badge-info">{p.category}</span>
                      </td>
                      <td>${p.price}</td>
                      <td>
                        <span className={p.stock <= 0 ? 'text-danger font-bold' : ''}>
                          {p.stock} units
                        </span>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            onClick={() => {
                              setRestockId(p._id);
                              setRestockAmount(10);
                            }}
                            className="btn btn-secondary btn-small"
                            title="Restock Inventory"
                          >
                            <Layers size={14} /> Restock
                          </button>
                          <button
                            onClick={() => handleEdit(p)}
                            className="btn btn-secondary btn-small"
                            title="Edit Product"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            onClick={() => handleDelete(p._id, p.name)}
                            className="btn btn-danger btn-small"
                            title="Delete Product"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>

      {/* Restock Dialog Modal */}
      {restockId && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>Restock Product Quantity</h3>
            <form onSubmit={handleRestockSubmit}>
              <div className="form-group margin-top">
                <label>Add Stock Units:</label>
                <input
                  type="number"
                  value={restockAmount}
                  onChange={(e) => setRestockAmount(parseInt(e.target.value) || 1)}
                  min="1"
                  required
                />
              </div>

              <div className="btn-group margin-top">
                <button type="submit" className="btn btn-primary w-full">
                  Add Stock
                </button>
                <button
                  type="button"
                  onClick={() => setRestockId(null)}
                  className="btn btn-secondary w-full"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageProducts;
