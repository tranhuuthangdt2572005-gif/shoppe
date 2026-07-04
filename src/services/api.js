import axios from 'axios';

const api = axios.create({
  baseURL: 'https://fakestoreapi.com',
  timeout: 12000,
});

export const productApi = {
  getProducts: async () => {
    const { data } = await api.get('/products');
    return data;
  },
  getProduct: async (id) => {
    const { data } = await api.get(`/products/${id}`);
    return data;
  },
  getCategories: async () => {
    const { data } = await api.get('/products/categories');
    return data;
  },
  getProductsByCategory: async (category) => {
    const { data } = await api.get(`/products/category/${encodeURIComponent(category)}`);
    return data;
  },
};

export const authApi = {
  login: async (credentials) => {
    const { data } = await api.post('/auth/login', credentials);
    return data;
  },
};

export const userApi = {
  getUsers: async () => {
    const { data } = await api.get('/users');
    return data;
  },
  getUser: async (id) => {
    const { data } = await api.get(`/users/${id}`);
    return data;
  },
  createUser: async (payload) => {
    const { data } = await api.post('/users', payload);
    return data;
  },
  updateUser: async (id, payload) => {
    const { data } = await api.put(`/users/${id}`, payload);
    return data;
  },
  deleteUser: async (id) => {
    const { data } = await api.delete(`/users/${id}`);
    return data;
  },
};
