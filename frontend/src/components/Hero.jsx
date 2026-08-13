import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, ShieldCheck, Zap } from 'lucide-react';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-pill">
          <Sparkles size={14} />
          <span>Next-Gen MERN E-Commerce & Inventory</span>
        </div>
        <h1 className="hero-title">
          Explore Premium Gear with Instant Live Inventory Tracking
        </h1>
        <p className="hero-description">
          Shop high-quality electronics, accessories, audio, and furniture with real-time stock verification, fast checkout, and customer order management.
        </p>

        <div className="hero-buttons">
          <Link to="/products" className="btn btn-primary btn-large">
            Explore Products <ArrowRight size={18} />
          </Link>
          <a href="#features" className="btn btn-secondary btn-large">
            Learn More
          </a>
        </div>

        <div className="hero-features">
          <div className="hero-feature-item">
            <Zap size={18} />
            <span>Instant Order Dispatch</span>
          </div>
          <div className="hero-feature-item">
            <ShieldCheck size={18} />
            <span>Verified Server Stock</span>
          </div>
        </div>
      </div>

      <div className="hero-image-wrapper">
        <img
          src="https://images.unsplash.com/photo-1498049860654-af1a5c566876?w=800&auto=format&fit=crop&q=80"
          alt="Tech Showcase"
          className="hero-image"
        />
      </div>
    </section>
  );
}

export default Hero;
