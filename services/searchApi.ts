import { API_CONFIG } from '@/config/api';
import { apiClient } from './apiClient';

interface SearchUser {
  id: string;
  name: string;
  username?: string;
  email?: string;
  phoneNumber?: string;
  avatar?: string;
  steps?: number;
}

interface SearchResponse {
  success?: boolean;
  message?: string;
  data?: SearchUser[];
  count?: number;
}

class SearchApi {
  async searchUsers(query: string): Promise<SearchResponse> {
    if (!query.trim()) {
      return { success: true, data: [], count: 0 };
    }

    const searchUrl = `${API_CONFIG.ENDPOINTS.USERS.SEARCH}?q=${encodeURIComponent(query.trim())}`;
    console.log('Search URL:', searchUrl);
    
    return apiClient.get<SearchResponse>(searchUrl);
  }
}

export const searchApi = new SearchApi();
export type { SearchResponse, SearchUser };

