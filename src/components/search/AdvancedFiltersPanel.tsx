import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, SlidersHorizontal, Tv } from 'lucide-react';
import type { UseFormRegister } from 'react-hook-form';
import { TMDB_GENRES } from '../../constants/api';
import { useSettings } from '../../contexts/SettingsContext';
import type { SearchFormValues } from '../../schemas/search.schema';
import { Button } from '../ui/button';

export interface AdvancedFiltersPanelProps {
  isOpen: boolean;
  register: UseFormRegister<SearchFormValues>;
  hasActiveFilters: boolean;
  onReset: () => void;
}

export function AdvancedFiltersPanel({
  isOpen,
  register,
  hasActiveFilters,
  onReset,
}: AdvancedFiltersPanelProps) {
  const { regionName, activeProviders } = useSettings();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="advanced-search-panel"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="mt-3 p-4 rounded-xl border border-border bg-card shadow-lg text-left"
        >
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-border">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-primary" aria-hidden="true" />
              <span className="font-bold text-xs md:text-sm text-foreground">
                Advanced Discover & Filters
              </span>
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onReset}
                className="text-xs text-muted-foreground hover:text-primary transition-colors font-medium flex items-center gap-1"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset filters
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
            {/* Streaming provider */}
            <div>
              <label
                htmlFor="filter-provider"
                className="text-xs font-semibold text-muted-foreground mb-1.5 flex items-center gap-1.5"
              >
                <Tv className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>Stream in {regionName}</span>
              </label>
              <select
                id="filter-provider"
                {...register('watchProvider')}
                className="w-full h-9 px-3 rounded-lg border border-border bg-background text-foreground text-xs font-medium focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Any / All Providers</option>
                <option value="any">Any Stream in {regionName}</option>
                {activeProviders.map((p) => (
                  <option key={p.id} value={p.id.toString()}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Genre */}
            <div>
              <label
                htmlFor="filter-genre"
                className="block text-xs font-semibold text-muted-foreground mb-1.5"
              >
                Genre
              </label>
              <select
                id="filter-genre"
                {...register('genre')}
                className="w-full h-9 px-3 rounded-lg border border-border bg-background text-foreground text-xs font-medium focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">All Genres</option>
                {TMDB_GENRES.map((g) => (
                  <option key={g.id} value={g.id.toString()}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Release Year */}
            <div>
              <label
                htmlFor="filter-year"
                className="block text-xs font-semibold text-muted-foreground mb-1.5"
              >
                Release Year
              </label>
              <select
                id="filter-year"
                {...register('year')}
                className="w-full h-9 px-3 rounded-lg border border-border bg-background text-foreground text-xs font-medium focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Any Year</option>
                {Array.from({ length: 45 }, (_, i) => new Date().getFullYear() + 1 - i).map(
                  (yr) => (
                    <option key={yr} value={yr.toString()}>
                      {yr}
                    </option>
                  )
                )}
              </select>
            </div>

            {/* Minimum Rating */}
            <div>
              <label
                htmlFor="filter-rating"
                className="block text-xs font-semibold text-muted-foreground mb-1.5"
              >
                Minimum Rating
              </label>
              <select
                id="filter-rating"
                {...register('minRating', { valueAsNumber: true })}
                className="w-full h-9 px-3 rounded-lg border border-border bg-background text-foreground text-xs font-medium focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="0">Any Rating</option>
                <option value="8">8+ (Top Rated)</option>
                <option value="7">7+ (Good)</option>
                <option value="6">6+ (Above Average)</option>
                <option value="5">5+ (Average)</option>
              </select>
            </div>

            {/* Sort By */}
            <div>
              <label
                htmlFor="filter-sort"
                className="block text-xs font-semibold text-muted-foreground mb-1.5"
              >
                Sort By
              </label>
              <select
                id="filter-sort"
                {...register('sortBy')}
                className="w-full h-9 px-3 rounded-lg border border-border bg-background text-foreground text-xs font-medium focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="popularity.desc">Most Popular</option>
                <option value="vote_average.desc">Highest Rated</option>
                <option value="primary_release_date.desc">Release Date (Newest)</option>
                <option value="revenue.desc">Top Box Office</option>
              </select>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-border flex justify-end">
            <Button type="submit" size="sm" className="font-bold rounded-lg px-4">
              Apply Filters
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
