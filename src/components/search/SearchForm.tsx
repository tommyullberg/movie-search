import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import {
  Bookmark,
  Calendar,
  ChevronDown,
  Clapperboard,
  Dices,
  Eye,
  Flame,
  Loader2,
  Search,
  SlidersHorizontal,
  Star,
  TrendingUp,
} from 'lucide-react';
import { useSearchContext } from '../../contexts/SearchContext';
import { useSettings } from '../../contexts/SettingsContext';
import { useWatchlist } from '../../contexts/WatchlistContext';
import { useMovieSearch } from '../../hooks';
import {
  DEFAULT_ADVANCED_FILTERS,
  hasActiveAdvancedFilters,
  searchFormSchema,
  type SearchCategory,
  type SearchFormValues,
} from '../../schemas/search.schema';
import type { SearchResult } from '../../types';
import { CategoryPill } from '../buttons/CategoryPill';
import { SurprisePickerModal } from '../surprise';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { AdvancedFiltersPanel } from './AdvancedFiltersPanel';

const CATEGORIES = [
  { key: 'nowplaying', label: 'In Theaters', icon: Clapperboard },
  { key: 'trending', label: 'Trending', icon: TrendingUp },
  { key: 'popular', label: 'Popular', icon: Flame },
  { key: 'toprated', label: 'Top Rated', icon: Star },
  { key: 'upcoming', label: 'Upcoming', icon: Calendar },
] as const;

export function SearchForm() {
  const {
    searchCategory,
    searchTerm,
    searchType,
    isAdvancedOpen,
    advancedFilters,
    updateHighlightedMovieId,
    setSurprisePoolOverride,
    openMovieDetailDirect,
    updateIsAdvancedOpen,
    applySearchState,
  } = useSearchContext();

  const { watchlist, watchedList } = useWatchlist();
  const { region } = useSettings();
  const [isSurpriseModalOpen, setIsSurpriseModalOpen] = useState(false);

  const { isFetching: isQueryFetching } = useMovieSearch({
    searchTerm,
    searchCategory,
    searchType,
    advancedFilters,
    region,
  });

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<SearchFormValues>({
    resolver: zodResolver(searchFormSchema),
    defaultValues: {
      searchTerm,
      searchType,
      genre: advancedFilters.genre,
      year: advancedFilters.year,
      minRating: advancedFilters.minRating,
      sortBy: advancedFilters.sortBy,
      watchProvider: advancedFilters.watchProvider,
    },
  });

  // Synchronize React Hook Form fields whenever URL query state changes
  useEffect(() => {
    reset({
      searchTerm,
      searchType,
      genre: advancedFilters.genre,
      year: advancedFilters.year,
      minRating: advancedFilters.minRating,
      sortBy: advancedFilters.sortBy,
      watchProvider: advancedFilters.watchProvider,
    });
  }, [searchTerm, searchType, advancedFilters, reset]);

  const watchedValues = useWatch({ control });
  const activeSearchType = watchedValues.searchType ?? searchType;
  const currentTerm = watchedValues.searchTerm ?? '';
  const hasFormFilters = hasActiveAdvancedFilters({
    genre: watchedValues.genre,
    year: watchedValues.year,
    minRating: watchedValues.minRating,
    sortBy: watchedValues.sortBy,
    watchProvider: watchedValues.watchProvider,
  });

  const scrollToResults = () => {
    const resultsElement = document.getElementById('search-results-section');
    if (resultsElement) {
      const rect = resultsElement.getBoundingClientRect();
      if (rect.top < 0) {
        resultsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const onSubmit = (values: SearchFormValues) => {
    const trimmed = values.searchTerm.trim();
    const filters = {
      genre: values.genre,
      year: values.year,
      minRating: Number.isFinite(values.minRating) ? values.minRating : 0,
      sortBy: values.sortBy,
      watchProvider: values.watchProvider,
    };

    if (!trimmed && !hasActiveAdvancedFilters(filters) && !isAdvancedOpen) {
      return;
    }

    scrollToResults();
    applySearchState({
      searchTerm: trimmed,
      searchType: values.searchType,
      searchCategory: '',
      advancedFilters: filters,
    });
  };

  const handleCategoryClick = (category: SearchCategory) => {
    scrollToResults();
    applySearchState({
      searchCategory: category,
      searchTerm: '',
      searchType: 'movie',
      advancedFilters: { ...DEFAULT_ADVANCED_FILTERS },
    });
  };

  const handleResetFilters = () => {
    applySearchState({
      searchTerm: currentTerm.trim(),
      searchType: activeSearchType,
      searchCategory: '',
      advancedFilters: { ...DEFAULT_ADVANCED_FILTERS },
    });
  };

  const handleSelectWinner = (movie: SearchResult, pool: SearchResult[]) => {
    const uniquePool = Array.from(new Map(pool.map((m) => [m.id, m])).values());
    setSurprisePoolOverride(uniquePool);
    updateHighlightedMovieId(movie.id);

    setTimeout(() => {
      const cardElement = document.getElementById(`movie-card-${movie.id}`);
      if (cardElement) {
        cardElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 150);
  };

  const surpriseInitialSource =
    searchCategory || (advancedFilters.genre ? `genre_${advancedFilters.genre}` : 'trending');

  return (
    <section aria-labelledby="search-section-title" className="mb-8 pt-4">
      <div className="mx-auto max-w-3xl text-center">
        <h1
          id="search-section-title"
          className="mb-2 font-extrabold tracking-tight text-foreground"
        >
          Find your next favorite movie
        </h1>
        <p className="mb-6 text-sm text-muted-foreground md:text-base font-medium">
          Search millions of titles, explore trending releases, and check out top-rated movies.
        </p>

        <form
          onSubmit={(event) => {
            void handleSubmit(onSubmit)(event);
          }}
          role="search"
          aria-label="Movie search"
          className="mb-6"
        >
          <div className="relative flex flex-col sm:flex-row sm:items-center shadow-md rounded-2xl sm:rounded-xl bg-card border border-border focus-within:ring-2 focus-within:ring-primary focus-within:border-primary transition-all overflow-hidden sm:overflow-visible">
            {/* Search Icon + Input */}
            <div className="flex items-center w-full px-3 py-1 sm:p-0 sm:flex-1 sm:min-w-0 sm:order-2">
              <Search
                className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground pointer-events-none shrink-0 mr-2 sm:mr-0 sm:ml-3 sm:hidden md:block"
                aria-hidden="true"
              />
              <Input
                id="movie-search-input"
                type="search"
                placeholder={
                  activeSearchType === 'person'
                    ? 'Search actors or directors (e.g. Nolan, DiCaprio)...'
                    : activeSearchType === 'keyword'
                      ? 'Search by theme (e.g. space, zombie, superhero)...'
                      : 'Search by title, director, or keyword...'
                }
                {...register('searchTerm')}
                aria-invalid={Boolean(errors.searchTerm)}
                className="h-11 sm:h-14 border-0 bg-transparent backdrop-blur-none text-sm md:text-base focus-visible:ring-0 shadow-none px-1 sm:px-3 text-foreground placeholder:text-muted-foreground flex-1 min-w-0"
              />
            </div>

            {/* Subtle Divider on mobile */}
            <div className="h-px w-full bg-border/60 sm:hidden" aria-hidden="true" />

            {/* Search Type Dropdown + Action Buttons */}
            <div className="flex items-center justify-between w-full px-2.5 py-1.5 sm:p-0 sm:w-auto sm:contents">
              <div className="relative shrink-0 flex items-center sm:order-1">
                <label htmlFor="search-type-select" className="sr-only">
                  Select search type
                </label>
                <select
                  id="search-type-select"
                  aria-label="Search type"
                  {...register('searchType')}
                  className="h-9 sm:h-14 pl-2.5 sm:pl-3.5 pr-6 sm:pr-7 bg-muted/40 sm:bg-transparent text-xs md:text-sm font-bold text-foreground focus:outline-none appearance-none rounded-lg sm:rounded-none sm:rounded-l-xl sm:border-r sm:border-border hover:bg-muted/60 sm:hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <option value="movie" className="bg-popover text-popover-foreground">
                    Movies
                  </option>
                  <option value="person" className="bg-popover text-popover-foreground">
                    Cast & Crew
                  </option>
                  <option value="keyword" className="bg-popover text-popover-foreground">
                    Keywords
                  </option>
                </select>
                <ChevronDown
                  className="absolute right-1.5 sm:right-2 h-3.5 w-3.5 text-muted-foreground pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              <div className="flex items-center gap-1.5 sm:gap-0 sm:order-3 shrink-0">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => updateIsAdvancedOpen(!isAdvancedOpen)}
                  aria-expanded={isAdvancedOpen}
                  aria-controls="advanced-search-panel"
                  aria-label={isAdvancedOpen ? 'Close advanced filters' : 'Open advanced filters'}
                  className={`relative z-10 h-9 sm:h-10 px-2.5 sm:mx-1.5 rounded-lg font-semibold transition-colors shrink-0 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-card ${
                    isAdvancedOpen
                      ? 'bg-primary/15 text-primary hover:bg-primary/25 border border-primary/30'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <SlidersHorizontal className="h-4 w-4 md:mr-1.5" aria-hidden="true" />
                  <span className="hidden md:inline text-xs font-bold">Filters</span>
                </Button>

                <Button
                  type="submit"
                  disabled={isQueryFetching || (!currentTerm.trim() && !isAdvancedOpen)}
                  aria-label={isQueryFetching ? 'Searching...' : 'Submit movie search'}
                  className="relative z-10 h-9 sm:h-10 px-4 md:px-5 sm:mr-2 rounded-lg font-bold shrink-0 shadow-sm focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-card"
                >
                  {isQueryFetching ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    'Search'
                  )}
                </Button>
              </div>
            </div>
          </div>

          {errors.searchTerm && (
            <p role="alert" className="mt-2 text-xs font-medium text-destructive text-left px-1">
              {errors.searchTerm.message}
            </p>
          )}

          {/* Persistent Expandable Advanced Discover & Filters Panel */}
          <AdvancedFiltersPanel
            isOpen={isAdvancedOpen}
            register={register}
            hasActiveFilters={hasFormFilters}
            onReset={handleResetFilters}
          />
        </form>

        {/* Discovery Categories Row */}
        <div
          role="group"
          aria-label="Quick movie categories"
          className="mt-3 flex flex-wrap items-center justify-center gap-2"
        >
          {CATEGORIES.map(({ key, label, icon: Icon }) => (
            <CategoryPill
              key={key}
              label={label}
              icon={Icon}
              isActive={searchCategory === key}
              disabled={isQueryFetching}
              aria-label={`Show ${label} movies`}
              onClick={() => handleCategoryClick(key)}
            />
          ))}
        </div>

        {/* Dedicated Library Row: Watchlist, Watched and Surprise Me */}
        <div
          role="group"
          aria-label="Personal movie lists"
          className="mt-2.5 flex flex-wrap items-center justify-center gap-2.5"
        >
          <CategoryPill
            label="Watchlist"
            icon={Bookmark}
            isActive={searchCategory === 'watchlist'}
            activeVariant="amber"
            count={watchlist.length}
            disabled={isQueryFetching}
            aria-label={`Show Watchlist, ${watchlist.length} saved movies`}
            onClick={() => handleCategoryClick('watchlist')}
          />

          <CategoryPill
            label="Watched"
            icon={Eye}
            isActive={searchCategory === 'watched'}
            activeVariant="emerald"
            count={watchedList.length}
            disabled={isQueryFetching}
            aria-label={`Show Watched movies, ${watchedList.length} movies watched`}
            onClick={() => handleCategoryClick('watched')}
          />

          <CategoryPill
            label="Surprise Me"
            icon={Dices}
            isActive={isSurpriseModalOpen}
            disabled={isQueryFetching}
            aria-label="Pick a random movie from top 50 with animated card reel"
            onClick={() => setIsSurpriseModalOpen(true)}
          />
        </div>

        {/* Surprise Picker Slot Machine Reel Modal */}
        <SurprisePickerModal
          isOpen={isSurpriseModalOpen}
          onClose={() => setIsSurpriseModalOpen(false)}
          watchlist={watchlist}
          watchedList={watchedList}
          initialSource={surpriseInitialSource}
          onSelectWinner={handleSelectWinner}
          onOpenDetails={(movieId, title) => openMovieDetailDirect(movieId, title)}
        />
      </div>
    </section>
  );
}
