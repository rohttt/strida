import { queryClient } from '@/services/queryClient';
import { useAuthStore } from '@/stores/authStore';
import { useInvitedFriendsStore } from '@/stores/invitedFriendsStore';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Comprehensive logout function that clears all states and stored data
 */
export const performLogout = async () => {
  try {
    console.log('Starting comprehensive logout...');
    
    // 1. Clear React Query cache
    console.log('Clearing React Query cache...');
    queryClient.clear();
    queryClient.removeQueries();
    queryClient.cancelQueries();
    
    // 2. Clear all AsyncStorage data
    console.log('Clearing AsyncStorage...');
    await AsyncStorage.clear();
    
    // 3. Clear auth store state
    console.log('Clearing auth store...');
    useAuthStore.getState().logout();
    
    // 4. Clear invited friends store
    console.log('Clearing invited friends store...');
    useInvitedFriendsStore.getState().clearInvitedFriends();
    
    console.log('Logout completed successfully - isAuthenticated should now be false');
    
    // Small delay to ensure state updates are processed
    await new Promise(resolve => setTimeout(resolve, 100));
    
  } catch (error) {
    console.error('Error during logout:', error);
    // Even if there's an error, we should still try to clear the auth state
    useAuthStore.getState().logout();
  }
};

/**
 * Clear only specific data without full logout
 * Useful for clearing cached data while keeping user logged in
 */
export const clearCachedData = async () => {
  try {
    console.log('Clearing cached data...');
    
    // Clear React Query cache
    queryClient.clear();
    queryClient.removeQueries();
    
    // Clear invited friends (this is temporary data)
    useInvitedFriendsStore.getState().clearInvitedFriends();
    
    console.log('Cached data cleared successfully');
  } catch (error) {
    console.error('Error clearing cached data:', error);
  }
};
