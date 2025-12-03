import api from './axios';
import {
  LoginCredentials,
  User,
  Item,
  Stats,
  PaginationParams,
  ItemsResponse,
} from '../types';

export const authApi = {
  login: (credentials: LoginCredentials) =>
    api.post<{ token: string; user: User }>('/auth/login', credentials),

  getMe: () => api.get<{ user: User }>('/me'),
};

export const statsApi = {
  getStats: () => api.get<Stats>('/stats'),
};

export const itemsApi = {
  getItems: (params: PaginationParams) => {
    const apiParams: Record<string, string | number> = {};

    if (params.page) apiParams.page = params.page;
    if (params.limit) apiParams.limit = params.limit;
    if (params.search) apiParams.search = params.search;
    if (params.status && params.status !== 'all') apiParams.status = params.status;

    return api.get<ItemsResponse>('/items', { params: apiParams });
  },

  getItem: (id: string) => api.get<Item>(`/items/${id}`),

  updateItem: (id: string, data: Partial<Item>) =>
    api.patch<Item>(`/items/${id}`, data),
};
