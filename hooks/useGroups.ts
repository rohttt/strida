import { fetchGroups, Group } from '@/services/api';
import { useQuery } from '@tanstack/react-query';

export const useGroups = () => {
  return useQuery<Group[], Error>({
    queryKey: ['groups'],
    queryFn: fetchGroups,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
};
