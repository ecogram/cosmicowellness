import api from './api';
import { Cart, CartItemRequest } from '../types';

export const cartService = {
  // Get user's cart
  getCart: async (): Promise<Cart> => {
    const response = await api.get<Cart>('/api/cart');
    return response.data;
  },

  // Add item to cart
  addToCart: async (item: CartItemRequest): Promise<void> => {
    await api.post('/api/cart', item);
  },

  // Remove item from cart
  removeFromCart: async (productId: string): Promise<void> => {
    await api.delete(`/api/cart/items/${productId}`);
  },

  // Update cart item quantity
  updateCartItem: async (item: CartItemRequest): Promise<void> => {
    await api.post('/api/cart', item);
  },
};
