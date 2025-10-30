import { create } from 'zustand';
import { Cart } from '../types';
import { cartService } from '../services/cartService';
import toast from 'react-hot-toast';

interface CartState {
  cart: Cart | null;
  isLoading: boolean;
  fetchCart: () => Promise<void>;
  addItem: (productId: string, quantity: number) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  updateItemQuantity: (productId: string, quantity: number) => Promise<void>;
  clearCart: () => void;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  cart: null,
  isLoading: false,

  fetchCart: async () => {
    set({ isLoading: true });
    try {
      const cart = await cartService.getCart();
      set({ cart, isLoading: false });
    } catch (error) {
      console.error('Error fetching cart:', error);
      set({ isLoading: false });
    }
  },

  addItem: async (productId, quantity) => {
    set({ isLoading: true });
    try {
      await cartService.addToCart({ productId, quantity });
      await get().fetchCart();
      toast.success('Item added to cart!');
    } catch (error) {
      console.error('Error adding to cart:', error);
      set({ isLoading: false });
    }
  },

  removeItem: async (productId) => {
    set({ isLoading: true });
    try {
      await cartService.removeFromCart(productId);
      await get().fetchCart();
      toast.success('Item removed from cart!');
    } catch (error) {
      console.error('Error removing from cart:', error);
      set({ isLoading: false });
    }
  },

  updateItemQuantity: async (productId, quantity) => {
    if (quantity <= 0) {
      await get().removeItem(productId);
      return;
    }
    set({ isLoading: true });
    try {
      await cartService.updateCartItem({ productId, quantity });
      await get().fetchCart();
    } catch (error) {
      console.error('Error updating cart item:', error);
      set({ isLoading: false });
    }
  },

  clearCart: () => {
    set({ cart: null });
  },

  getItemCount: () => {
    const cart = get().cart;
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((total, item) => total + item.quantity, 0);
  },
}));
