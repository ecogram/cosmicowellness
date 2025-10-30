import api from './api';
import { Order } from '../types';

export const orderService = {
  // Create order from cart
  createOrder: async (): Promise<Order> => {
    const response = await api.post<Order>('/api/orders');
    return response.data;
  },

  // Get user's orders (when endpoint is available)
  getUserOrders: async (): Promise<Order[]> => {
    const response = await api.get<Order[]>('/api/orders');
    return response.data;
  },

  // Get order by ID (when endpoint is available)
  getOrderById: async (id: number): Promise<Order> => {
    const response = await api.get<Order>(`/api/orders/${id}`);
    return response.data;
  },
};
