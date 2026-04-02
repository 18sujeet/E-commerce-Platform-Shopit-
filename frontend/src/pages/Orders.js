import React, { useEffect, useState } from 'react';
import { getMyOrders } from '../utils/api';
import './Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyOrders()
      .then(r => setOrders(r.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="orders-empty">Loading orders...</div>;
  if (!orders.length) return (
    <div className="orders-empty">
      <h2>No orders yet 📦</h2>
      <p>Your order history will appear here.</p>
    </div>
  );

  return (
    <div className="orders-page">
      <h2>My Orders</h2>
      {orders.map(order => (
        <div key={order.id} className="order-card">
          <div className="order-header">
            <span className="order-id">Order #{order.id}</span>
            <span className={`status ${order.status}`}>{order.status}</span>
            <span className="order-date">{new Date(order.created_at).toLocaleDateString()}</span>
            <span className="order-total">₹{Number(order.total_amount).toLocaleString()}</span>
          </div>
          <div className="order-items">
            {order.items?.map((item, i) => (
              <div key={i} className="order-item">
                <span>{item.name}</span>
                <span>x{item.quantity}</span>
                <span>₹{Number(item.unit_price).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Orders;
