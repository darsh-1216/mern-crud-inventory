import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../services/productService';
import { orderService } from '../services/orderService';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { Package, ShoppingBag, AlertTriangle, Clock, Shield, Database, RefreshCw } from 'lucide-react';

function AdminDashboard({ onShowToast }) {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [seeding, setSeeding] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const [productsData, ordersData] = await Promise.all([
        productService.getProducts(),
        orderService.getAllOrders(),
      ]);
      setProducts(productsData);
      setOrders(ordersData);
    } catch (err) {
      setError(err.message || 'Failed to load administrative analytics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSeed = async () => {
    if (!window.confirm('Wipe current product inventory and re-seed sample products?')) return;
    setSeeding(true);
    try {
      await productService.seedProducts();
      if (onShowToast) onShowToast('Database seeded successfully!', 'success');
      fetchData();
    } catch (err) {
      if (onShowToast) onShowToast(`Seeding failed: ${err.message}`, 'error');
    } finally {
      setSeeding(false);
    }
  };

  const totalProducts = products.length;
  const totalStock = products.reduce((acc, p) => acc + (p.stock || 0), 0);
  const outOfStockCount = products.filter((p) => p.stock <= 0).length;
  const totalOrders = orders.length;
  const pendingOrdersCount = orders.filter((o) => o.status === 'pending').length;

  if (loading) return <div className="container section"><Loading message="Loading admin analytics..." /></div>;

  return (
    <div className="container section">
      <div className="dashboard-header">
        <div>
          <h1 className="flex-title">
            <Shield size={28} className="admin-icon" /> Admin Portal
          </h1>
          <p>Inventory, Restocking & Customer Orders Overview</p>
        </div>

        <div className="actions-top">
          <button onClick={fetchData} className="btn btn-secondary btn-small">
            <RefreshCw size={14} /> Refresh Data
          </button>
          <button onClick={handleSeed} disabled={seeding} className="btn btn-secondary btn-small">
            <Database size={14} /> {seeding ? 'Seeding...' : 'Seed Starter Data'}
          </button>
        </div>
      </div>

      <ErrorMessage message={error} />

      {/* Analytics Metric Cards */}
      <div className="stats-grid margin-bottom">
        <div className="stat-card">
          <h3>Total Products</h3>
          <p>{totalProducts}</p>
        </div>
        <div className="stat-card">
          <h3>Total Inventory Units</h3>
          <p>{totalStock}</p>
        </div>
        <div className="stat-card">
          <h3>Out-of-Stock Products</h3>
          <p style={{ color: outOfStockCount > 0 ? 'var(--danger)' : 'inherit' }}>
            {outOfStockCount}
          </p>
        </div>
        <div className="stat-card">
          <h3>Total Customer Orders</h3>
          <p>{totalOrders}</p>
        </div>
        <div className="stat-card">
          <h3>Pending Dispatch</h3>
          <p style={{ color: pendingOrdersCount > 0 ? 'var(--warning)' : 'inherit' }}>
            {pendingOrdersCount}
          </p>
        </div>
      </div>

      {/* Admin Quick Action Panels */}
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h2>Product Inventory Management</h2>
          <p className="margin-bottom">
            Add new products, edit pricing/descriptions, delete inventory items, or execute restocking quantities.
          </p>
          <Link to="/admin/products" className="btn btn-primary w-full">
            <Package size={18} /> Manage Inventory & Restock
          </Link>
        </div>

        <div className="dashboard-card">
          <h2>Customer Order Management</h2>
          <p className="margin-bottom">
            View all placed orders, inspect ordered item lists, customer emails, and update fulfillment statuses.
          </p>
          <Link to="/admin/orders" className="btn btn-primary w-full">
            <ShoppingBag size={18} /> Manage Customer Orders ({totalOrders})
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
