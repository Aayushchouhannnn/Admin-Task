export interface User {
  id: string;
  name: string;
  email: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface Item {
  id: string;
  title: string;
  description: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
  metadata: {
    tags?: string[];
    category?: string;
    priority?: number;
  };
}

export interface ItemsResponse {
  data: Item[];
  total: number;
  page: number;
  limit: number;
}

export interface Stats {
  total: number;
  createdThisWeek: number;
  activeCount: number;
  inactiveCount: number;
  trend: TrendPoint[];
}

export interface TrendPoint {
  date: string;
  value: number;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: 'all' | 'active' | 'inactive';
}

export interface ApiError {
  message: string;
  status: number;
}
