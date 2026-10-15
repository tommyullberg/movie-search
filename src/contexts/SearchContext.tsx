import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  DEFAULT_ADVANCED_FILTERS,
  buildSearchParamsForUrl,
  hasActiveAdvancedFilters,
  parseSearchParamsFromUrl,
  type AdvancedFilterOptions,
  type ParsedSearchUrlState,
  type SearchCategory,
  type SearchType,
} from '../schemas/search.schema';
import type { SearchResult } from '../types';

export interface DetailHistoryItem {
  type: 'movie' | 'person';
  id: number;
  title: string;
}

interface SearchContextData {
  searchCategory: SearchCategory;
  searchTerm: string;
  searchType: SearchType;
  isAdvancedOpen: boolean;
  advancedFilters: Required<AdvancedFilterOptions>;
  detailHistory: DetailHistoryItem[];
  highlightedMovieId: number;
  surprisePoolOverride: SearchResult[] | null;
  lastSearchUrl: string;
  updateHighlightedMovieId: (id: number) => void;
  setSurprisePoolOverride: (pool: SearchResult[] | null) => void;
  updateIsAdvancedOpen: (open: boolean) => void;
  applySearchState: (next: Partial<ParsedSearchUrlState>) => void;
  resetSearchState: () => void;
  openMovieDetailDirect: (movieId: number, title?: string) => void;
  openPersonDetailDirect: (personId: number, name?: string) => void;
  navigateToMovie: (movieId: number, title?: string) => void;
  navigateToPerson: (personId: number, name?: string) => void;
  goBackDetail: () => void;
  goBackToSearch: () => void;
  recordCurrentDetailTitle: (type: 'movie' | 'person', id: number, title: string) => void;
}

const SearchContext = createContext<SearchContextData | undefined>(undefined);

interface SearchProviderProps {
  children: React.ReactNode;
}

export function SearchContextProvider({ children }: SearchProviderProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();

  const parsedUrlState = useMemo(() => parseSearchParamsFromUrl(searchParams), [searchParams]);

  const [isAdvancedOpen, setIsAdvancedOpen] = useState<boolean>(() => {
    const saved = localStorage.getItem('movie-search-advanced-open') === 'true';
    return saved || hasActiveAdvancedFilters(parsedUrlState.advancedFilters);
  });
  const [detailHistory, setDetailHistory] = useState<DetailHistoryItem[]>([]);
  const [highlightedMovieId, setHighlightedMovieId] = useState<number>(0);
  const [surprisePoolOverride, setSurprisePoolOverride] = useState<SearchResult[] | null>(null);
  const [lastSearchUrl, setLastSearchUrl] = useState<string>('/');

  // Remember last search URL when browsing the home route
  useEffect(() => {
    if (location.pathname === '/') {
      const nextUrl = location.search ? `/${location.search}` : '/';
      setLastSearchUrl(nextUrl);
    }
  }, [location.pathname, location.search]);

  // Ensure advanced panel opens automatically if a bookmarked URL includes active filters
  useEffect(() => {
    if (hasActiveAdvancedFilters(parsedUrlState.advancedFilters)) {
      setIsAdvancedOpen(true);
    }
  }, [parsedUrlState.advancedFilters]);

  const updateIsAdvancedOpen = useCallback((open: boolean) => {
    setIsAdvancedOpen(open);
    try {
      localStorage.setItem('movie-search-advanced-open', String(open));
    } catch (e) {
      console.warn('Could not save advanced search state to localStorage', e);
    }
  }, []);

  const applySearchState = useCallback(
    (next: Partial<ParsedSearchUrlState>) => {
      setSurprisePoolOverride(null);
      const merged: ParsedSearchUrlState = {
        searchTerm: next.searchTerm !== undefined ? next.searchTerm : parsedUrlState.searchTerm,
        searchType: next.searchType !== undefined ? next.searchType : parsedUrlState.searchType,
        searchCategory:
          next.searchCategory !== undefined ? next.searchCategory : parsedUrlState.searchCategory,
        advancedFilters:
          next.advancedFilters !== undefined
            ? { ...DEFAULT_ADVANCED_FILTERS, ...next.advancedFilters }
            : parsedUrlState.advancedFilters,
      };

      const nextParams = buildSearchParamsForUrl(merged);
      if (location.pathname === '/') {
        setSearchParams(nextParams);
      } else {
        const queryString = nextParams.toString();
        void navigate(queryString ? `/?${queryString}` : '/');
      }
    },
    [location.pathname, navigate, parsedUrlState, setSearchParams]
  );

  const resetSearchState = useCallback(() => {
    setSurprisePoolOverride(null);
    if (location.pathname === '/') {
      setSearchParams(new URLSearchParams());
    } else {
      void navigate('/');
    }
  }, [location.pathname, navigate, setSearchParams]);

  const openMovieDetailDirect = useCallback(
    (movieId: number, title?: string) => {
      setDetailHistory([{ type: 'movie', id: movieId, title: title ?? '' }]);
      void navigate(`/movie/${movieId}`);
    },
    [navigate]
  );

  const openPersonDetailDirect = useCallback(
    (personId: number, name?: string) => {
      setDetailHistory([{ type: 'person', id: personId, title: name ?? '' }]);
      void navigate(`/person/${personId}`);
    },
    [navigate]
  );

  const navigateToMovie = useCallback(
    (movieId: number, title?: string) => {
      setDetailHistory((prev) => [...prev, { type: 'movie', id: movieId, title: title ?? '' }]);
      void navigate(`/movie/${movieId}`);
    },
    [navigate]
  );

  const navigateToPerson = useCallback(
    (personId: number, name?: string) => {
      setDetailHistory((prev) => [...prev, { type: 'person', id: personId, title: name ?? '' }]);
      void navigate(`/person/${personId}`);
    },
    [navigate]
  );

  const goBackDetail = useCallback(() => {
    if (detailHistory.length > 1) {
      const nextHistory = detailHistory.slice(0, -1);
      const target = nextHistory[nextHistory.length - 1];
      setDetailHistory(nextHistory);
      void navigate(target.type === 'movie' ? `/movie/${target.id}` : `/person/${target.id}`);
      return;
    }
    setDetailHistory([]);
    void navigate(lastSearchUrl);
  }, [detailHistory, lastSearchUrl, navigate]);

  const goBackToSearch = useCallback(() => {
    setDetailHistory([]);
    void navigate(lastSearchUrl);
  }, [lastSearchUrl, navigate]);

  const recordCurrentDetailTitle = useCallback(
    (type: 'movie' | 'person', id: number, title: string) => {
      if (!title) return;
      setDetailHistory((prev) => {
        if (prev.length === 0) {
          return [{ type, id, title }];
        }
        const last = prev[prev.length - 1];
        if (last.type === type && last.id === id && last.title !== title) {
          const updated = [...prev];
          updated[updated.length - 1] = { ...last, title };
          return updated;
        }
        return prev;
      });
    },
    []
  );

  const contextValue = useMemo<SearchContextData>(
    () => ({
      searchCategory: parsedUrlState.searchCategory,
      searchTerm: parsedUrlState.searchTerm,
      searchType: parsedUrlState.searchType,
      isAdvancedOpen,
      advancedFilters: parsedUrlState.advancedFilters,
      detailHistory,
      highlightedMovieId,
      surprisePoolOverride,
      lastSearchUrl,
      updateHighlightedMovieId: setHighlightedMovieId,
      setSurprisePoolOverride,
      updateIsAdvancedOpen,
      applySearchState,
      resetSearchState,
      openMovieDetailDirect,
      openPersonDetailDirect,
      navigateToMovie,
      navigateToPerson,
      goBackDetail,
      goBackToSearch,
      recordCurrentDetailTitle,
    }),
    [
      parsedUrlState,
      isAdvancedOpen,
      detailHistory,
      highlightedMovieId,
      surprisePoolOverride,
      lastSearchUrl,
      updateIsAdvancedOpen,
      applySearchState,
      resetSearchState,
      openMovieDetailDirect,
      openPersonDetailDirect,
      navigateToMovie,
      navigateToPerson,
      goBackDetail,
      goBackToSearch,
      recordCurrentDetailTitle,
    ]
  );

  return <SearchContext.Provider value={contextValue}>{children}</SearchContext.Provider>;
}

export function useSearchContext(): SearchContextData {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearchContext must be used within a SearchContextProvider');
  }
  return context;
}
