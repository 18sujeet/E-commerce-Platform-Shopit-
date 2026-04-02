import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { placeOrder } from '../utils/api';
import toast from 'react-hot-toast';
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, total } = useCart();
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!isLoggedIn) { toast.error('Please login to checkout'); navigate('/login'); return; }
    try {
      const items = cartItems.map(i => ({ productId: i.id, quantity: i.quantity }));
      await placeOrder({ items });
      clearCart();
      toast.success('Order placed successfully! 🎉');
      navigate('/orders');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to place order');
    }
  };

  if (cartItems.length === 0) return (
    <div className="cart-empty">
      <h2>🛒 Your cart is empty</h2>
      <p>Looks like you haven't added anything yet.</p>
      <Link to="/products" className="btn-shop">Start Shopping</Link>
    </div>
  );

  return (
    <div className="cart-page">
      <h2>Your Cart ({cartItems.length} items)</h2>
      <div className="cart-layout">
        <div className="cart-items">
          {cartItems.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image_url || 'https://via.placeholder.com/80'} alt={item.name} />
              <div className="item-info">
                <h4>{item.name}</h4>
                <span className="item-price">₹{Number(item.price).toLocaleString()}</span>
              </div>
              <div className="item-qty">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              </div>
              <span className="item-subtotal">₹{(item.price * item.quantity).toLocaleString()}</span>
              <button className="btn-remove" onClick={() => removeFromCart(item.id)}>✕</button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row"><span>Subtotal</span><span>₹{total.toLocaleString()}</span></div>
          <div className="summary-row"><span>Delivery</span><span className="free">FREE</span></div>
          <div className="summary-row total"><span>Total</span><span>₹{total.toLocaleString()}</span></div>
          <button className="btn-checkout" onClick={handleCheckout}>Proceed to Checkout</button>
          <Link to="/products" className="btn-continue">← Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
