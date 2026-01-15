/**
 * Application Constants
 * Centralized configuration values and constants used throughout the application
 */

// Product categories
export const CATEGORIES = {
  CAFES: 'cafés',
  BEBIDAS: 'bebidas',
  LANCHES: 'lanches',
};

export const CATEGORY_LABELS = {
  [CATEGORIES.CAFES]: 'Cafés',
  [CATEGORIES.BEBIDAS]: 'Bebidas',
  [CATEGORIES.LANCHES]: 'Lanches',
};

export const CATEGORY_LIST = [
  { id: CATEGORIES.CAFES, label: CATEGORY_LABELS[CATEGORIES.CAFES] },
  { id: CATEGORIES.BEBIDAS, label: CATEGORY_LABELS[CATEGORIES.BEBIDAS] },
  { id: CATEGORIES.LANCHES, label: CATEGORY_LABELS[CATEGORIES.LANCHES] },
];

// Order status
export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

// API endpoints
export const API_ENDPOINTS = {
  PRODUCTS: '/api/products',
  PRODUCTS_BY_CATEGORY: (category) => `/api/products/${category}`,
  ORDERS: '/api/orders',
  ORDER_BY_ID: (id) => `/api/orders/${id}`,
};

// API configuration
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// Error messages
export const ERROR_MESSAGES = {
  FETCH_PRODUCTS_FAILED: 'Não foi possível carregar os produtos. Tente novamente.',
  CREATE_ORDER_FAILED: 'Não foi possível finalizar o pedido. Tente novamente.',
  NETWORK_ERROR: 'Erro de conexão. Verifique sua internet.',
  INVALID_QUANTITY: 'Quantidade inválida.',
  EMPTY_CART: 'Seu carrinho está vazio.',
  GENERIC_ERROR: 'Ocorreu um erro. Tente novamente.',
};

// Success messages
export const SUCCESS_MESSAGES = {
  ITEM_ADDED: 'Item adicionado ao carrinho!',
  ITEM_REMOVED: 'Item removido do carrinho.',
  ORDER_PLACED: 'Pedido realizado com sucesso!',
};

// UI constants
export const UI_CONSTANTS = {
  MAX_OBSERVATION_LENGTH: 200,
  MIN_QUANTITY: 1,
  MAX_QUANTITY: 99,
  TOAST_DURATION: 3000,
};

// Currency format
export const CURRENCY = {
  LOCALE: 'pt-BR',
  CURRENCY_CODE: 'BRL',
};
