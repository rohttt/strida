// API Configuration
export const API_CONFIG = {
  // Base URL for your API
  BASE_URL: process.env.EXPO_PUBLIC_API_URL || 'http://192.168.1.4:3001',
  
  // API Endpoints
  ENDPOINTS: {
    AUTH: {
      REGISTER: '/api/auth/register',
      LOGIN: '/api/auth/login',
      LOGOUT: '/api/auth/logout',
    },
    USERS: {
      SEARCH: '/api/users/search',
      NUDGE: '/api/user/nudge',
    },
    FRIENDS: {
      LIST: '/api/friends',
      REQUEST: '/api/friends/request',
      ACCEPT: '/api/friends/accept',
    },
    GROUPS: {
      CREATE: '/api/groups',
      LIST: '/api/groups',
    },
  },
  
  // Request timeout in milliseconds
  TIMEOUT: 10000,
};

// Helper function to get full API URL
export const getApiUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};
