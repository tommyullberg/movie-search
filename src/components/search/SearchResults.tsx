import { useMemo, type FormEvent, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Bookmark, Eye, Film, Loader2, User } from 'lucide-react';
import { TMDB_GENRES } from '../../constants/api';
import { useSearchContext } from '../../contexts/SearchContext';
import { useSettings } from '../../contexts/SettingsContext';
import { useWatchlist } from '../../contexts/WatchlistContext';
import { useMovieSearch } from '../../hooks';
import { hasActiveAdvancedFilters } from '../../schemas/search.schema';
import type { SearchResult } from '../../types';
import { MovieCard } from '../movie';
import { PersonCard } from '../person';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Button } from '../ui/button';
import { EmptyState } from '../ui/empty-state';
import { Skeleton } from '../ui/skeleton';
import { WatchlistToolbar } from '../watchlist';

export type { SearchResult };

export function SearchResults() {
  const {
    searchTerm,
    searchCategory,
    searchType,
    advancedFilters,
    openMovieDetailDirect,
    openPersonDetailDirect,
    highlightedMovieId,
    surprisePoolOverride,
  } = useSearchContext();

  const { getReview, getSortedList, watchlist, watchedList, librarySort } = useWatchlist();
  const { region, regionName, activeProviders } = useSettings();

  const isLocalLibrary = searchCategory === 'watchlist' || searchCategory === 'watched';

  const {
    data,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    error,
  } = useMovieSearch({
    searchTerm,
    searchCategory,
    searchType,
    advancedFilters,
    region,
    enabled: !isLocalLibrary,
  });

  const searchResults = useMemo<SearchResult[]>(() => {
    if (surprisePoolOverride) {
      return surprisePoolOverride;
    }

    if (searchCategory === 'watchlist') {
      return getSortedList('watchlist');
    }

    if (searchCategory === 'watched') {
      return getSortedList('watched');
    }

    if (!data) {
      return [];
    }

    const seen = new Set<string>();
    const combined: SearchResult[] = [];
    for (const page of data.pages) {
      for (const item of page.results) {
        const key = `${item.id}-${item.media_type ?? 'movie'}`;
        if (!seen.has(key)) {
          seen.add(key);
          combined.push(item);
        }
      }
    }
    return combined;
  }, [data, getSortedList, librarySort, searchCategory, surprisePoolOverride, watchedList, watchlist]);

  const openMovie = (
    movieId: number,
    title?: string,
    event?: FormEvent<Element> | KeyboardEvent<Element>
  ) => {
    if (event) event.preventDefault();
    openMovieDetailDirect(movieId, title);
  };

  const handleKeyDown = (movieId: number, title?: string, e?: KeyboardEvent<Element>) => {
    if (e && (e.key === 'Enter' || e.key === ' ')) {
      openMovie(movieId, title, e);
    }
  };

  const openPerson = (
    personId: number,
    name?: string,
    event?: FormEvent<Element> | KeyboardEvent<Element>
  ) => {
    if (event) event.preventDefault();
    openPersonDetailDirect(personId, name);
  };

  const handlePersonKeyDown = (personId: number, name?: string, e?: KeyboardEvent<Element>) => {
    if (e && (e.key === 'Enter' || e.key === ' ')) {
      openPerson(personId, name, e);
    }
  };

  const hasActiveSearch = Boolean(
    searchTerm || searchCategory || hasActiveAdvancedFilters(advancedFilters)
  );

  const resultsHeader = useMemo(() => {
    if (surprisePoolOverride) {
      return {
        title: 'Surprise Me Picks',
        subtitle: `Showing ${searchResults.length} movies from your random reel`,
      };
    }

    if (searchTerm) {
      const typeLabel =
        searchType === 'person'
          ? 'Cast & Crew'
          : searchType === 'keyword'
            ? 'Theme / Keyword'
            : 'Movies';
      return {
        title: `${typeLabel}: "${searchTerm}"`,
        subtitle: searchResults.length > 0 ? `Showing ${searchResults.length} results` : '',
      };
    }

    if (hasActiveAdvancedFilters(advancedFilters)) {
      const parts: string[] = [];
      if (advancedFilters.genre) {
        const genreObj = TMDB_GENRES.find((g) => g.id.toString() === advancedFilters.genre);
        if (genreObj) parts.push(genreObj.name);
      }
      if (advancedFilters.year) {
        parts.push(advancedFilters.year);
      }
      if (advancedFilters.minRating > 0) {
        parts.push(`Rating ${advancedFilters.minRating}+`);
      }
      if (advancedFilters.watchProvider) {
        if (advancedFilters.watchProvider === 'any') {
          parts.push(`Streaming in ${regionName}`);
        } else {
          const provider = activeProviders.find(
            (p) => p.id.toString() === advancedFilters.watchProvider
          );
          parts.push(
            provider ? `${provider.name} (${regionName})` : `Streaming in ${regionName}`
          );
        }
      }

      const sortLabels: Record<string, string> = {
        'popularity.desc': 'Most Popular',
        'vote_average.desc': 'Highest Rated',
        'primary_release_date.desc': 'Newest Releases',
        'revenue.desc': 'Top Box Office',
      };
      const sortLabel = sortLabels[advancedFilters.sortBy] ?? '';

      return {
        title: parts.length > 0 ? parts.join(' • ') : 'Discover Movies',
        subtitle: [
          sortLabel && advancedFilters.sortBy !== 'popularity.desc' ? `Sorted by ${sortLabel}` : '',
          searchResults.length > 0 ? `Showing ${searchResults.length} movies` : '',
        ]
          .filter(Boolean)
          .join(' • '),
      };
    }

    switch (searchCategory) {
      case 'nowplaying':
        return {
          title: `In Theaters in ${regionName}`,
          subtitle: searchResults.length > 0 ? `Showing ${searchResults.length} movies` : '',
        };
      case 'trending':
        return {
          title: 'Trending This Week',
          subtitle: searchResults.length > 0 ? `Showing ${searchResults.length} movies` : '',
        };
      case 'popular':
        return {
          title: 'Popular Movies',
          subtitle: searchResults.length > 0 ? `Showing ${searchResults.length} movies` : '',
        };
      case 'toprated':
        return {
          title: 'Top Rated Movies',
          subtitle: searchResults.length > 0 ? `Showing ${searchResults.length} movies` : '',
        };
      case 'upcoming':
        return {
          title: 'Upcoming Movies',
          subtitle: searchResults.length > 0 ? `Showing ${searchResults.length} movies` : '',
        };
      case 'watchlist':
        return {
          title: 'My Watchlist',
          subtitle: `${searchResults.length} saved ${searchResults.length === 1 ? 'movie' : 'movies'}`,
        };
      case 'watched':
        return {
          title: 'Watched Movies',
          subtitle: `${searchResults.length} watched ${searchResults.length === 1 ? 'movie' : 'movies'}`,
        };
      default:
        return null;
    }
  }, [
    activeProviders,
    advancedFilters,
    regionName,
    searchCategory,
    searchResults.length,
    searchTerm,
    searchType,
    surprisePoolOverride,
  ]);

  if (error) {
    return (
      <div className="my-6">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" aria-hidden="true" />
          <AlertTitle>Could not load movies</AlertTitle>
          <AlertDescription>
            {error instanceof Error ? error.message : 'An unexpected error occurred.'}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <section id="search-results-section" aria-label="Search results" className="mt-4 pb-16">
      {/* Toolbar for Watchlist & Watched lists */}
      {isLocalLibrary && <WatchlistToolbar />}

      {/* Dynamic Results Heading */}
      {resultsHeader && (
        <div className="mb-5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 border-b border-border/60 pb-3">
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">
            {resultsHeader.title}
          </h2>
          {resultsHeader.subtitle && (
            <p className="text-xs sm:text-sm font-medium text-muted-foreground">
              {resultsHeader.subtitle}
            </p>
          )}
        </div>
      )}

      {/* Cards Grid */}
      <div
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6"
        role="region"
        aria-live="polite"
        aria-label="List of search results"
      >
        {searchResults.map((result) => (
          <motion.div
            key={`${result.id}-${result.media_type ?? 'movie'}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="group"
          >
            {result.media_type === 'person' || (result.name && !result.title) ? (
              <PersonCard
                person={result}
                onClick={(e) => openPerson(result.id, result.name, e)}
                onKeyDown={(e) => handlePersonKeyDown(result.id, result.name, e)}
              />
            ) : (
              <MovieCard
                movie={result}
                isHighlighted={highlightedMovieId === result.id}
                searchCategory={searchCategory}
                review={getReview(result.id)}
                onClick={(e) => openMovie(result.id, result.title, e)}
                onKeyDown={(e) => handleKeyDown(result.id, result.title, e)}
              />
            )}
          </motion.div>
        ))}

        {/* Skeleton Loaders */}
        {isLoading &&
          Array.from({ length: 10 }).map((_, i) => (
            <div key={`skeleton-${i}`} className="flex flex-col space-y-3" aria-hidden="true">
              <Skeleton className="aspect-[2/3] w-full rounded-xl" />
              <div className="space-y-2 p-1">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
          ))}
      </div>

      {/* Empty State */}
      {!isLoading && searchResults.length === 0 && hasActiveSearch && (
        <EmptyState
          icon={
            searchCategory === 'watchlist' ? (
              <Bookmark className="h-8 w-8 text-amber-500" />
            ) : searchCategory === 'watched' ? (
              <Eye className="h-8 w-8 text-emerald-500" />
            ) : searchType === 'person' ? (
              <User className="h-8 w-8" />
            ) : (
              <Film className="h-8 w-8" />
            )
          }
          title={
            searchCategory === 'watchlist'
              ? 'Your watchlist is empty'
              : searchCategory === 'watched'
                ? 'No watched movies yet'
                : searchType === 'person'
                  ? 'No actors or directors found'
                  : 'No movies found'
          }
          description={
            searchCategory === 'watchlist'
              ? 'Click the bookmark icon on any movie card or in movie details to save it to your personal watchlist.'
              : searchCategory === 'watched'
                ? 'Click the eye icon on any movie card or in movie details to keep track of movies you have watched.'
                : searchType === 'person'
                  ? 'Try searching with another actor or director name.'
                  : 'Try adjusting your search query, filters, or streaming provider.'
          }
        />
      )}

      {/* Load More Button */}
      {Boolean(!isLocalLibrary && !surprisePoolOverride && hasNextPage && searchResults.length > 0 && !isLoading) && (
        <div className="mt-12 flex justify-center">
          <Button
            size="lg"
            onClick={() => {
              void fetchNextPage();
            }}
            disabled={isFetchingNextPage}
            aria-busy={isFetchingNextPage}
            aria-label="Load more movies from the database"
            className="rounded-full px-8 font-bold shadow-md"
          >
            {isFetchingNextPage ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                Loading movies...
              </>
            ) : (
              'Load More Movies'
            )}
          </Button>
        </div>
      )}
    </section>
  );
}
