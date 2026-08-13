import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import CustomerDashboard from './pages/CustomerDashboard';
import MyOrders from './pages/MyOrders';
import AdminDashboard from './pages/AdminDashboard';
import ManageProducts from './pages/ManageProducts';
import ManageOrders from './pages/ManageOrders';

import { CheckCircle, AlertCircle } from 'lucide-react';

function App() {
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <div className="app-wrapper">
            <Navbar />

            <main className="main-content-container">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home onShowToast={showToast} />} />
                <Route path="/products" element={<Products onShowToast={showToast} />} />
                <Route path="/products/:id" element={<ProductDetails onShowToast={showToast} />} />
                <Route path="/login" element={<Login onShowToast={showToast} />} />
                <Route path="/signup" element={<Signup onShowToast={showToast} />} />
                <Route path="/cart" element={<Cart />} />

                {/* Customer Routes */}
                <Route
                  path="/checkout"
                  element={
                    <ProtectedRoute>
                      <Checkout onShowToast={showToast} />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <CustomerDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/orders"
                  element={
                    <ProtectedRoute>
                      <MyOrders />
                    </ProtectedRoute>
                  }
                />

                {/* Admin Routes */}
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <AdminDashboard onShowToast={showToast} />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/products"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <ManageProducts onShowToast={showToast} />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/orders"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <ManageOrders onShowToast={showToast} />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </main>

            <Footer />

            {/* Global Toast Alert Notification */}
            {toast && (
              <div className={`toast toast-${toast.type}`}>
                {toast.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                <span>{toast.message}</span>
              </div>
            )}
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
