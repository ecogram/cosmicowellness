import api from './api';
import { Product, ProductRequest } from '../types';

export const productService = {
  // Get all products
  getAllProducts: async (): Promise<Product[]> => {
    const response = await api.get<Product[]>('/api/products');
    return response.data;
  },

  // Get product by ID
  getProductById: async (id: number): Promise<Product> => {
    const response = await api.get<Product>(`/api/products/${id}`);
    return response.data;
  },

  // Search products
  searchProducts: async (keyword: string): Promise<Product[]> => {
    const response = await api.get<Product[]>('/api/products/search', {
      params: { keyword },
    });
    return response.data;
  },

  // Create product (admin only)
  createProduct: async (product: ProductRequest): Promise<Product> => {
    const response = await api.post<Product>('/api/products', product);
    return response.data;
  },

  // Update product (admin only)
  updateProduct: async (id: number, product: ProductRequest): Promise<Product> => {
    const response = await api.put<Product>(`/api/products/${id}`, product);
    return response.data;
  },

  // Delete product (admin only)
  deleteProduct: async (id: number): Promise<void> => {
    await api.delete(`/api/products/${id}`);
  },
};
