import { API_CONFIG } from '@/config/api';
import { apiClient } from './apiClient';

interface RegisterData {
  name: string;
  username: string;
  email: string;
  phoneNumber: string;
  password: string;
}

interface LoginData {
  emailOrUsername: string;
  password: string;
}

interface ReceivedRequestsData {
  id: string;
  name: string;
  username: string;
  email: string;
}

interface SentRequestsData {
  id: string;
  name: string;
  username: string;
  email: string;
}

interface Notifications {
  receivedRequests: ReceivedRequestsData[];
  sentRequests: SentRequestsData[];
}
interface ApiResponse {
  success?: boolean;
  message?: string;
  user?: {
    id: string;
    name: string;
    email: string;
    username?: string;
    phoneNumber?: string;
    notifications?: Notifications;
    nudge?: string;
  };
  id?: string;
  name?: string;
  email?: string;
  phoneNumber?: string;
  token?: string;
  refreshToken?: string;
}

class AuthApi {
  async register(data: RegisterData): Promise<ApiResponse> {
    return apiClient.post<ApiResponse>(API_CONFIG.ENDPOINTS.AUTH.REGISTER, data, {
      requireAuth: false,
    });
  }

  async login(data: LoginData): Promise<ApiResponse> {
    return apiClient.post<ApiResponse>(API_CONFIG.ENDPOINTS.AUTH.LOGIN, data, {
      requireAuth: false,
    });
  }

  async logout(): Promise<void> {
    try {
      await apiClient.post(API_CONFIG.ENDPOINTS.AUTH.LOGOUT);
    } catch (error) {
      // Even if logout API fails, we should still clear local tokens
      console.warn('Logout API call failed:', error);
    }
  }
}

export const authApi = new AuthApi();
export type { ApiResponse, LoginData, RegisterData };

