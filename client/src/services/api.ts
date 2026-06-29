const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

export const api = {
  // Products
  getProducts: async (params?: { category?: string; search?: string; sort?: string }) => {
    const query = new URLSearchParams(params as any).toString();
    const res = await fetch(`${API_URL}/products?${query}`, { headers: getHeaders() });
    return res.json();
  },

  getProduct: async (id: string) => {
    const res = await fetch(`${API_URL}/products/${id}`, { headers: getHeaders() });
    return res.json();
  },

  getCategories: async () => {
    const res = await fetch(`${API_URL}/products/categories/all`, { headers: getHeaders() });
    return res.json();
  },

  // Auth
  login: async (email: string, password: string) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email, password }),
    });
    return res.json();
  },

  register: async (name: string, email: string, password: string) => {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ name, email, password }),
    });
    return res.json();
  },

  // Cart
  getCart: async () => {
    const res = await fetch(`${API_URL}/cart`, { headers: getHeaders() });
    return res.json();
  },

  addToCart: async (productId: number, quantity = 1) => {
    const res = await fetch(`${API_URL}/cart`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ productId, quantity }),
    });
    return res.json();
  },

  updateCartItem: async (id: number, quantity: number) => {
    const res = await fetch(`${API_URL}/cart/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ quantity }),
    });
    return res.json();
  },

  removeFromCart: async (id: number) => {
    const res = await fetch(`${API_URL}/cart/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return res.json();
  },

  checkout: async () => {
    const res = await fetch(`${API_URL}/cart/checkout`, {
      method: 'POST',
      headers: getHeaders(),
    });
    return res.json();
  },
};
