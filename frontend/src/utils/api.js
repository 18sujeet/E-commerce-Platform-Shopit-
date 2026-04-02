import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

// Attach JWT to every request if present
API.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const register = (data)  => API.post('/auth/register', data);
export const login    = (data)  => API.post('/auth/login', data);

// Products
export const getProducts    = (params) => API.get('/products', { params });
export const getProduct     = (id)     => API.get(`/products/${id}`);
export const getCategories  = ()       => API.get('/products/categories/all');

// Orders
export const placeOrder = (data) => API.post('/orders', data);
export const getMyOrders = ()    => API.get('/orders/my');

// Cart
export const validateCart = (data) => API.post('/cart/validate', data);
