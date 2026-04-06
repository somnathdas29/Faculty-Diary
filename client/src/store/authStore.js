import { create } from 'zustand';
import api from '../lib/axios';

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,

  setUser: (user) => set({ user }),

  checkAuth: async () => {
    set({ isLoading: true });
    try {
      const { data } = await api.get('/api/faculty/profile');
      set({ user: data, isAuthenticated: true, isLoading: false, error: null });
    } catch (error) {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },

  login: async (credentials) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await api.post('/api/auth/login', credentials);
      set({ user: data, isAuthenticated: true, isLoading: false, error: null });
      return { success: true };
    } catch (error) {
      set({ 
        error: error.response?.data?.message || 'Login failed', 
        isLoading: false 
      });
      return { success: false, error: error.response?.data?.message };
    }
  },

  signup: async (userData) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await api.post('/api/auth/signup', userData);
      set({ user: data, isAuthenticated: true, isLoading: false, error: null });
      return { success: true };
    } catch (error) {
      set({ 
        error: error.response?.data?.message || 'Signup failed', 
        isLoading: false 
      });
      return { success: false, error: error.response?.data?.message };
    }
  },

  logout: async () => {
    try {
      await api.post('/api/auth/logout');
      set({ user: null, isAuthenticated: false, error: null });
    } catch (error) {
      console.error('Logout error', error);
    }
  },
}));
