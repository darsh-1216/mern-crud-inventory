import { request } from './api';

export const productService = {
  getProducts: async () => {
    return await request('/products', { method: 'GET' });
  },

  getProductById: async (id) => {
    return await request(`/products/${id}`, { method: 'GET' });
  },

  createProduct: async (productData) => {
    return await request('/products', {
      method: 'POST',
      body: productData,
    });
  },

  updateProduct: async (id, productData) => {
    return await request(`/products/${id}`, {
      method: 'PUT',
      body: productData,
    });
  },

  deleteProduct: async (id) => {
    return await request(`/products/${id}`, { method: 'DELETE' });
  },

  restockProduct: async (id, amount) => {
    return await request(`/products/${id}/restock`, {
      method: 'PATCH',
      body: { amount },
    });
  },

  seedProducts: async () => {
    return await request('/products/seed', { method: 'POST' });
  },
};
