/**
 * API Configuration
 * Axios instance configuration and base API setup
 */

import axios from 'axios';
import { API_BASE_URL, ERROR_MESSAGES } from '../utils/constants';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 seconds
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // You can add auth headers here in the future
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    // Return the data directly if response has success property
    if (response.data && response.data.success !== undefined) {
      return response.data;
    }
    return response;
  },
  (error) => {
    // Handle errors globally
    if (error.response) {
      // Server responded with error status
      const errorMessage =
        error.response.data?.error?.message ||
        error.response.data?.message ||
        ERROR_MESSAGES.GENERIC_ERROR;

      return Promise.reject({
        message: errorMessage,
        status: error.response.status,
        data: error.response.data,
      });
    } else if (error.request) {
      // Request was made but no response received
      return Promise.reject({
        message: ERROR_MESSAGES.NETWORK_ERROR,
        status: 0,
      });
    } else {
      // Something else happened
      return Promise.reject({
        message: ERROR_MESSAGES.GENERIC_ERROR,
        status: -1,
      });
    }
  }
);

export default api;
