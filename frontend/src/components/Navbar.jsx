import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingBag, ShoppingCart, User, LogOut, LayoutDashboard, Menu, X, Shield } from 'lucide-react';

function Navbar() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-brand" onClick={() => setMobileMenuOpen(false)}>
          <ShoppingBag className="brand-icon" size={24} />
          <span>ApexStore</span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="nav-links desktop-links">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
            Home
          </Link>
          <Link to="/products" className={`nav-link ${isActive('/products') ? 'active' : ''}`}>
            Products
          </Link>
          <a href="#about" className="nav-link">
            About
          </a>
        </div>

        {/* Action Controls */}
        <div className="nav-actions desktop-actions">
          <Link to="/cart" className="cart-btn" title="View Cart">
            <ShoppingCart size={20} />
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </Link>

          {user ? (
            <div className="user-dropdown">
              <span className="user-greeting">
                {user.role === 'admin' ? <Shield size={16} className="admin-badge-icon" /> : <User size={16} />}
                Hi, {user.name.split(' ')[0]}
              </span>

              {user.role === 'admin' ? (
                <Link to="/admin" className="btn btn-secondary btn-small">
                  <LayoutDashboard size={14} /> Admin Portal
                </Link>
              ) : (
                <Link to="/dashboard" className="btn btn-secondary btn-small">
                  <LayoutDashboard size={14} /> Dashboard
                </Link>
              )}

              <button onClick={handleLogout} className="btn btn-secondary btn-small btn-danger-text">
                <LogOut size={14} /> Logout
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-secondary btn-small">
                Log In
              </Link>
              <Link to="/signup" className="btn btn-primary btn-small">
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu">
          <Link to="/" onClick={() => setMobileMenuOpen(false)}>
            Home
          </Link>
          <Link to="/products" onClick={() => setMobileMenuOpen(false)}>
            Products
          </Link>
          <Link to="/cart" onClick={() => setMobileMenuOpen(false)}>
            Cart ({totalItems})
          </Link>

          {user ? (
            <>
              {user.role === 'admin' ? (
                <Link to="/admin" onClick={() => setMobileMenuOpen(false)}>
                  Admin Portal
                </Link>
              ) : (
                <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                  My Dashboard
                </Link>
              )}
              <button onClick={handleLogout} className="btn btn-danger btn-small w-full">
                Logout
              </button>
            </>
          ) : (
            <div className="mobile-auth-btns">
              <Link to="/login" className="btn btn-secondary w-full" onClick={() => setMobileMenuOpen(false)}>
                Log In
              </Link>
              <Link to="/signup" className="btn btn-primary w-full" onClick={() => setMobileMenuOpen(false)}>
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
