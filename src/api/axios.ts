import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { store } from '../app/store';
import { logout } from '../features/auth/authSlice';
import { ApiError } from '../types';

export const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const state = store.getState();
    const token = state.auth.token || localStorage.getItem('token');

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      store.dispatch(logout());

      if (window.location.pathname !== '/login') {
        window.location.href = '/login?sessionExpired=true';
      }
    }

    const status = error.response?.status || 500;
    let message = error.response?.data
      ? (error.response.data as { message?: string }).message || ''
      : error.message || '';

    if (!message) {
      if (status === 500) {
        message = 'Something went wrong. Please try again later.';
      } else if (status >= 500) {
        message = 'Server error. Please try again later.';
      } else {
        message = 'An error occurred';
      }
    }

    const apiError: ApiError = {
      message,
      status,
    };

    return Promise.reject(apiError);
  }
);

export default api;
