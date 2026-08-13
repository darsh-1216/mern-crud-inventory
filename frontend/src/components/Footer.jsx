import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Github, Shield, Package, Heart } from 'lucide-react';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="brand-logo">
            <ShoppingBag size={24} className="brand-icon" />
            <span>ApexStore</span>
          </div>
          <p>
            Modern, reliable, and seamless product browsing, shopping, and inventory management powered by MERN stack.
          </p>
        </div>

        <div className="footer-links-group">
          <h4>Navigation</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">All Products</Link></li>
            <li><Link to="/cart">Cart</Link></li>
          </ul>
        </div>

        <div className="footer-links-group">
          <h4>Account</h4>
          <ul>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/signup">Sign Up</Link></li>
            <li><Link to="/dashboard">Customer Portal</Link></li>
          </ul>
        </div>

        <div className="footer-links-group">
          <h4>System</h4>
          <ul>
            <li><Link to="/admin">Admin Dashboard</Link></li>
            <li><span style={{ color: 'var(--text-secondary)' }}>MERN Stack Platform</span></li>
            <li><span style={{ color: 'var(--success)' }}>● API Online</span></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} ApexStore Inventory & Shopping System. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
