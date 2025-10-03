import { useState, FormEvent, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import useSWR from 'swr';
import { UseSearchDataProps, UseSearchDataReturn, SearchResponse } from '../types';

// SWR fetcher function
const fetcher = async (url: string): Promise<SearchResponse> => {
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
  }

  return response.json();
};

export const useSearchData = ({
  defaultLocation,
  navigateOnSearch,
  onSearchResults,
  onSearchError,
}: UseSearchDataProps): UseSearchDataReturn => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isSuggestionsVisible, setIsSuggestionsVisible] = useState<boolean>(false);
  const [manualError, setManualError] = useState<string>('');
  const [shouldFetch, setShouldFetch] = useState<boolean>(false);
  const [currentSearchTerm, setCurrentSearchTerm] = useState<string>('');
  const router = useRouter();

  // Create the API URL for SWR
  const apiUrl = shouldFetch && currentSearchTerm.trim() && defaultLocation
    ? `/api/search?name=${encodeURIComponent(currentSearchTerm.trim())}&location=${encodeURIComponent(defaultLocation)}`
    : null;

  // Use SWR for API calls
  const {
    error: swrError,
    isLoading,
    mutate,
  } = useSWR<SearchResponse>(apiUrl, fetcher, {
    revalidateOnFocus: false,
    revalidateOnReconnect: true,
    shouldRetryOnError: true,
    errorRetryCount: 2,
    errorRetryInterval: 1000,
    onSuccess: (data) => {
      const results = data.data || data.results || [];
      onSearchResults?.(results);
      setManualError('');
    },
    onError: (error) => {
      console.error('Search error:', error);
      let errorMessage = 'An error occurred while searching. Please try again.';
      if (error instanceof Error) {
        if (error.message.includes('fetch')) {
          errorMessage = 'Unable to connect to search service.';
        } else {
          errorMessage = error.message;
        }
      }
      setManualError(errorMessage);
      onSearchError?.(errorMessage);
    },
  });

  // Combine manual errors with SWR errors
  const error = manualError || (swrError ? swrError.message : '');

  const handleInputChange = useCallback((value: string) => {
    setSearchTerm(value);
    
    if (value.trim().length > 0) {
      setIsSuggestionsVisible(true);
    } else {
      setIsSuggestionsVisible(false);
      setShouldFetch(false);
    }

    if (error) {
      setManualError('');
    }
  }, [error]);

  const performSearch = useCallback(async (term: string) => {
    if (!term.trim()) {
      const errorMsg = 'Please enter a search term';
      setManualError(errorMsg);
      onSearchError?.(errorMsg);
      return;
    }

    if (!defaultLocation) {
      const errorMsg = 'Default location is not set';
      setManualError(errorMsg);
      onSearchError?.(errorMsg);
      return;
    }

    setManualError('');

    if (navigateOnSearch) {
      const searchParams = new URLSearchParams({
        q: term.trim(),
        location: defaultLocation,
      });
      router.push(`/SearchPage?${searchParams.toString()}`);
      setIsSuggestionsVisible(false);
      return;
    }

    // Trigger SWR fetch
    setCurrentSearchTerm(term);
    setShouldFetch(true);
    setIsSuggestionsVisible(false);
  }, [defaultLocation, navigateOnSearch, router, onSearchError]);

  const handleSearch = useCallback(async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await performSearch(searchTerm);
  }, [performSearch, searchTerm]);

  const handleSuggestionClick = useCallback((suggestion: string) => {
    setSearchTerm(suggestion);
    setIsSuggestionsVisible(false);
    performSearch(suggestion);
  }, [performSearch]);

  // Function to retry failed requests
  const retrySearch = useCallback(() => {
    if (currentSearchTerm) {
      setManualError('');
      mutate();
    }
  }, [currentSearchTerm, mutate]);

  // Function to clear search and reset state
  const clearSearch = useCallback(() => {
    setSearchTerm('');
    setCurrentSearchTerm('');
    setShouldFetch(false);
    setIsSuggestionsVisible(false);
    setManualError('');
  }, []);

  return {
    searchTerm,
    setSearchTerm,
    isLoading,
    error,
    setError: setManualError,
    isSuggestionsVisible,
    setIsSuggestionsVisible,
    handleSearch,
    handleSuggestionClick,
    handleInputChange,
    retrySearch,
    clearSearch,
    isValidating: isLoading,
  };
};
