import { create } from 'zustand';
import { WishlistItem } from '../types';
import toast from 'react-hot-toast';

interface WishlistState {
  items: WishlistItem[];
  addItem: (productId: number) => void;
  removeItem: (productId: number) => void;
  isInWishlist: (productId: number) => boolean;
  clearWishlist: () => void;
}

// Load initial state from localStorage
const loadWishlist = (): WishlistItem[] => {
  try {
    const stored = localStorage.getItem('wishlist-storage');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const useWishlistStore = create<WishlistState>((set, get) => ({
  items: loadWishlist(),

  addItem: (productId) => {
    const items = get().items;
    if (items.some((item) => item.productId === productId)) {
      toast.error('Item already in wishlist');
      return;
    }
    const newItems = [...items, { productId, addedAt: new Date().toISOString() }];
    localStorage.setItem('wishlist-storage', JSON.stringify(newItems));
    set({ items: newItems });
    toast.success('Added to wishlist!');
  },

  removeItem: (productId) => {
    const newItems = get().items.filter((item) => item.productId !== productId);
    localStorage.setItem('wishlist-storage', JSON.stringify(newItems));
    set({ items: newItems });
    toast.success('Removed from wishlist!');
  },

  isInWishlist: (productId) => {
    return get().items.some((item) => item.productId === productId);
  },

  clearWishlist: () => {
    localStorage.removeItem('wishlist-storage');
    set({ items: [] });
  },
}));
