export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  USER_DATA: 'user_data',
};

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    ME: '/auth/me',
    PROFILE: '/auth/profile',
  },
  RECIPES: {
    ALL: '/api/recipes/',
    CATEGORIES: '/api/categories/',
    DETAIL: '/api/recipes/',
    PRICING: '/api/recipes/',
  },
  CART: {
    GET: '/api/cart/',
    ADD: '/api/cart/add',
    UPDATE: '/api/cart/item/',
    REMOVE: '/api/cart/item/',
    CLEAR: '/api/cart/clear',
  },
  ORDERS: {
    CREATE: '/api/orders/',
    LIST: '/api/orders/',
    DETAIL: '/api/orders/',
    STATUS: '/api/orders/',
  },
};