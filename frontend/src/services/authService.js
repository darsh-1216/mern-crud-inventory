import { request } from './api';

export const authService = {
  login: async (credentials) => {
    return await request('/auth/login', {
      method: 'POST',
      body: credentials,
    });
  },

  signup: async (userData) => {
    return await request('/auth/signup', {
      method: 'POST',
      body: userData,
    });
  },

  getMe: async () => {
    return await request('/auth/me', {
      method: 'GET',
    });
  },
};
