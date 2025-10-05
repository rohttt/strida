import { API_CONFIG } from '@/config/api';
import { useAuthStore } from '@/stores/authStore';

interface RequestOptions extends RequestInit {
  requireAuth?: boolean;
}

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string = API_CONFIG.BASE_URL) {
    this.baseUrl = baseUrl;
  }

  private getAuthHeaders(): HeadersInit {
    const token = useAuthStore.getState().token;
    
    if (!token) {
      return {
        'Content-Type': 'application/json',
      };
    }

    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    };
  }

  async request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
    const { requireAuth = true, ...fetchOptions } = options;
    
    const url = `${this.baseUrl}${endpoint}`;
    const headers = requireAuth ? this.getAuthHeaders() : {
      'Content-Type': 'application/json',
    };

    console.log(`API Request: ${fetchOptions.method || 'GET'} ${url}`);
    
    const response = await fetch(url, {
      ...fetchOptions,
      headers: {
        ...headers,
        ...fetchOptions.headers,
      },
    });

    // Handle 401 Unauthorized - token might be expired
    if (response.status === 401 && requireAuth) {
      console.log('Token expired, attempting refresh...');
      const refreshed = await this.refreshToken();
      
      if (refreshed) {
        // Retry the original request with new token
        const newHeaders = this.getAuthHeaders();
        const retryResponse = await fetch(url, {
          ...fetchOptions,
          headers: {
            ...newHeaders,
            ...fetchOptions.headers,
          },
        });
        
        if (!retryResponse.ok) {
          throw new Error(`Request failed with status: ${retryResponse.status}`);
        }
        
        return await retryResponse.json();
      } else {
        // Refresh failed, logout user
        useAuthStore.getState().logout();
        throw new Error('Authentication failed. Please login again.');
      }
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `Request failed with status: ${response.status}`);
    }

    return await response.json();
  }

  async get<T>(endpoint: string, options: Omit<RequestOptions, 'method'> = {}): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'GET' });
  }

  async post<T>(endpoint: string, data?: any, options: Omit<RequestOptions, 'method' | 'body'> = {}): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async put<T>(endpoint: string, data?: any, options: Omit<RequestOptions, 'method' | 'body'> = {}): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async delete<T>(endpoint: string, options: Omit<RequestOptions, 'method'> = {}): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'DELETE' });
  }

  private async refreshToken(): Promise<boolean> {
    const { refreshToken } = useAuthStore.getState();
    
    if (!refreshToken) {
      return false;
    }

    try {
      const response = await fetch(`${this.baseUrl}/api/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refreshToken }),
      });

      if (!response.ok) {
        return false;
      }

      const data = await response.json();
      
      if (data.token) {
        useAuthStore.getState().setToken(data.token);
        if (data.refreshToken) {
          useAuthStore.getState().setRefreshToken(data.refreshToken);
        }
        return true;
      }

      return false;
    } catch (error) {
      console.error('Token refresh failed:', error);
      return false;
    }
  }
}

export const apiClient = new ApiClient();
