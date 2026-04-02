import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard/ProductCard';
import { getProducts, getCategories } from '../utils/api';
import './Products.css';

const Products = () => {
  const [products, setProducts]     = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [filters, setFilters]       = useState({ category: '', search: '', minPrice: '', maxPrice: '' });
  const [page, setPage]             = useState(1);
  const [total, setTotal]           = useState(0);
  const LIMIT = 8;

  useEffect(() => {
    getCategories().then(r => setCategories(r.data.data)).catch(console.error);
  }, []);

  useEffect(() => {
    setLoading(true);
    getProducts({ ...filters, page, limit: LIMIT })
      .then(r => { setProducts(r.data.data); setTotal(r.data.pagination.total); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [filters, page]);

  const handleFilter = (key, val) => {
    setFilters(f => ({ ...f, [key]: val }));
    setPage(1);
  };

  const totalPages = Math.ceil(total / LIMIT);

  return (
    <div className="products-page">
      {/* Sidebar filters */}
      <aside className="sidebar">
        <h3>Filters</h3>

        <div className="filter-group">
          <label>Search</label>
          <input
            type="text" placeholder="Search products..."
            value={filters.search}
            onChange={e => handleFilter('search', e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label>Category</label>
          <select value={filters.category} onChange={e => handleFilter('category', e.target.value)}>
            <option value="">All Categories</option>
            {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
        </div>

        <div className="filter-group">
          <label>Min Price (₹)</label>
          <input type="number" placeholder="0" value={filters.minPrice}
            onChange={e => handleFilter('minPrice', e.target.value)} />
        </div>

        <div className="filter-group">
          <label>Max Price (₹)</label>
          <input type="number" placeholder="99999" value={filters.maxPrice}
            onChange={e => handleFilter('maxPrice', e.target.value)} />
        </div>

        <button className="btn-clear" onClick={() => setFilters({ category: '', search: '', minPrice: '', maxPrice: '' })}>
          Clear Filters
        </button>
      </aside>

      {/* Products grid */}
      <main className="products-main">
        <div className="products-header">
          <h2>All Products</h2>
          <span>{total} products found</span>
        </div>

        {loading ? (
          <div className="spinner">Loading products...</div>
        ) : products.length === 0 ? (
          <div className="empty">No products found. Try different filters.</div>
        ) : (
          <div className="product-grid">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="pagination">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>← Prev</button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button key={i} className={page === i + 1 ? 'active' : ''} onClick={() => setPage(i + 1)}>
                {i + 1}
              </button>
            ))}
            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Next →</button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Products;
