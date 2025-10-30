import api from './api';
import { User, UserRequest } from '../types';

export const userService = {
  // Get all users (admin only)
  getAllUsers: async (): Promise<User[]> => {
    const response = await api.get<User[]>('/api/users');
    return response.data;
  },

  // Get user by ID
  getUserById: async (id: string): Promise<User> => {
    const response = await api.get<User>(`/api/users/${id}`);
    return response.data;
  },

  // Create user
  createUser: async (user: UserRequest): Promise<User> => {
    const response = await api.post<User>('/api/users', user);
    return response.data;
  },

  // Update user
  updateUser: async (id: string, user: UserRequest): Promise<User> => {
    const response = await api.put<User>(`/api/users/${id}`, user);
    return response.data;
  },
};
