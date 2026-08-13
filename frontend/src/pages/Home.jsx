import React, { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import { productService } from '../services/productService';
import { ShieldCheck, Truck, RotateCcw, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

function Home({ onShowToast }) {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await productService.getProducts();
        setFeaturedProducts(data.slice(0, 4));
      } catch (err) {
        console.error('Failed to fetch featured products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  return (
    <div className="home-page">
      <Hero />

      {/* Featured Products */}
      <section className="section container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Featured Inventory</h2>
            <p className="section-subtitle">Hand-picked top inventory items with instant availability.</p>
          </div>
          <Link to="/products" className="btn btn-secondary">
            View All Products
          </Link>
        </div>

        <ProductGrid products={featuredProducts} loading={loading} onShowToast={onShowToast} />
      </section>

      {/* Why Choose Us */}
      <section className="section bg-card-dark">
        <div className="container">
          <h2 className="section-title text-center">Why Choose ApexStore</h2>
          <p className="section-subtitle text-center">Built for reliability, seamless shopping, and inventory precision.</p>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon"><Truck size={28} /></div>
              <h3>Fast & Secure Delivery</h3>
              <p>Orders are dispatched directly from our verified stock centers.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"><ShieldCheck size={28} /></div>
              <h3>Server-Verified Inventory</h3>
              <p>Real-time stock deduction guarantees item availability before order creation.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"><RotateCcw size={28} /></div>
              <h3>Easy Order Tracking</h3>
              <p>Track your purchase order status from pending to delivery in real time.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"><Award size={28} /></div>
              <h3>Premium Quality Guarantee</h3>
              <p>Carefully curated electronics, accessories, audio, and furniture items.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section container">
        <div className="about-grid">
          <div className="about-text">
            <h2>About ApexStore System</h2>
            <p>
              ApexStore is an enterprise MERN full-stack product browsing, e-commerce, and inventory management solution.
              It bridges client shopping experiences with robust administrative control—allowing users to browse, cart, and purchase items while giving store admins real-time restocking and order processing capabilities.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat-box">
              <h3>100%</h3>
              <p>MERN Stack Architecture</p>
            </div>
            <div className="stat-box">
              <h3>JWT</h3>
              <p>Role Security</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
