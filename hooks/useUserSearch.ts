import { searchApi, SearchUser } from '@/services/searchApi';
import { useEffect, useState } from 'react';

export function useUserSearch(query: string, debounceDelay: number = 500, minQueryLength: number = 2) {
  const [searchResults, setSearchResults] = useState<SearchUser[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!query.trim() || query.trim().length < minQueryLength) {
      setSearchResults([]);
      setError(null);
      setIsLoading(false);
      return;
    }

    const performSearch = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await searchApi.searchUsers(query);
        setSearchResults(response.data || []);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Search failed'));
        setSearchResults([]);
      } finally {
        setIsLoading(false);
      }
    };

    const timeoutId = setTimeout(performSearch, debounceDelay);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [query, debounceDelay, minQueryLength]);

  const clearSearch = () => {
    setSearchResults([]);
    setError(null);
    setIsLoading(false);
  };

  return {
    searchResults,
    isLoading,
    error,
    clearSearch,
  };
}
