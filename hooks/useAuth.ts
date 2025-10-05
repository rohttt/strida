import { useAuthStore } from '@/stores/authStore';
import { performLogout } from '@/utils/logout';

export const useAuth = () => {
  const { user, isAuthenticated, isLoading, login, setLoading, initialize } = useAuthStore();
  
  // Use comprehensive logout function
  const logout = async () => {
    await performLogout();
  };
  
  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    setLoading,
    initialize,
  };
};
