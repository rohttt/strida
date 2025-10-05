import { fetchFriends, Friend } from '@/services/api';
import { useQuery } from '@tanstack/react-query';

export const useFriends = () => {
  return useQuery<Friend[], Error>({
    queryKey: ['friends'],
    queryFn: fetchFriends,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
};
