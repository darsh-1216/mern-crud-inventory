import { request } from './api';

export const orderService = {
  createOrder: async (items) => {
    return await request('/orders', {
      method: 'POST',
      body: { items },
    });
  },

  getMyOrders: async () => {
    return await request('/orders/my-orders', { method: 'GET' });
  },

  getOrderById: async (id) => {
    return await request(`/orders/${id}`, { method: 'GET' });
  },

  getAllOrders: async () => {
    return await request('/orders', { method: 'GET' });
  },

  updateOrderStatus: async (id, status) => {
    return await request(`/orders/${id}/status`, {
      method: 'PATCH',
      body: { status },
    });
  },
};
