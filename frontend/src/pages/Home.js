import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard/ProductCard';
import { getProducts } from '../utils/api';
import './Home.css';

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    getProducts({ limit: 4 })
      .then(r => setFeatured(r.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <h1>Shop Smarter.<br />Live Better.</h1>
          <p>Discover thousands of products at unbeatable prices.</p>
          <Link to="/products" className="btn-hero">Shop Now →</Link>
        </div>
      </section>

      {/* Featured */}
      <section className="featured">
        <h2>Featured Products</h2>
        {loading ? (
          <div className="spinner">Loading...</div>
        ) : (
          <div className="product-grid">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
        <div className="center">
          <Link to="/products" className="btn-outline">View All Products</Link>
        </div>
      </section>

      {/* Features strip */}
      <section className="features-strip">
        {[
          { icon: '🚚', title: 'Free Delivery', desc: 'On orders above ₹999' },
          { icon: '🔒', title: 'Secure Payment', desc: 'JWT protected checkout' },
          { icon: '↩️', title: 'Easy Returns', desc: '7-day return policy' },
          { icon: '🎧', title: '24/7 Support', desc: 'Always here to help' },
        ].map((f, i) => (
          <div key={i} className="feature-item">
            <span>{f.icon}</span>
            <h4>{f.title}</h4>
            <p>{f.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Home;
