import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import toast from 'react-hot-toast';
import './Navbar.css';

const Navbar = () => {
  const { isLoggedIn, user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out');
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">🛒 ShopLite</Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        {isLoggedIn && <Link to="/orders">My Orders</Link>}
      </div>
      <div className="nav-actions">
        <Link to="/cart" className="cart-btn">
          🛍️ Cart {itemCount > 0 && <span className="badge">{itemCount}</span>}
        </Link>
        {isLoggedIn ? (
          <div className="user-menu">
            <span>Hi, {user?.name?.split(' ')[0]}</span>
            <button onClick={handleLogout} className="btn-logout">Logout</button>
          </div>
        ) : (
          <div className="auth-links">
            <Link to="/login" className="btn-login">Login</Link>
            <Link to="/register" className="btn-register">Register</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
