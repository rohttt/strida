import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface Notifications {
  receivedRequests: ReceivedRequestsData[];
  sentRequests: SentRequestsData[];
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

interface User {
  id: string;
  email: string;
  name: string;
  phoneNumber?: string;
  notifications?: Notifications;
  nudge?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: User, token: string, refreshToken?: string) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
  setToken: (token: string) => void;
  setRefreshToken: (refreshToken: string) => void;
  initialize: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: true,
      
      login: (user: User, token: string, refreshToken?: string) => {
        set({
          user,
          token,
          refreshToken: refreshToken || null,
          isAuthenticated: true,
          isLoading: false,
        });
      },
      
      logout: () => {
        // Reset state (AsyncStorage is cleared by comprehensive logout)
        set({
          user: null,
          token: null,
          refreshToken: null,
          isAuthenticated: false,
          isLoading: false,
        });
      },
      
      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },
      
      setToken: (token: string) => {
        set({ token });
      },
      
      setRefreshToken: (refreshToken: string) => {
        set({ refreshToken });
      },
      
      initialize: () => {
        set({ isLoading: false });
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export type { User };
