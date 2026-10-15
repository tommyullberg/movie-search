import { Sparkles, X } from 'lucide-react';
import type { RecommendedMovie } from '../../../types';
import { MovieCard } from '../MovieCard';

export interface MovieRecommendationsSectionProps {
  recommendations: RecommendedMovie[];
  onSelectMovie: (movieId: number, title?: string) => void;
  isVisible?: boolean;
  onToggleVisibility?: () => void;
}

export function MovieRecommendationsSection({
  recommendations,
  onSelectMovie,
  isVisible = true,
  onToggleVisibility,
}: MovieRecommendationsSectionProps) {
  if (!recommendations || recommendations.length === 0 || !isVisible) {
    return null;
  }

  return (
    <section aria-labelledby="recommendations-heading" className="mt-8 pt-6 border-t border-border">
      <div className="flex items-center justify-between mb-4">
        <h3
          id="recommendations-heading"
          className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2"
        >
          <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
          <span>More Like This</span>
        </h3>
        {onToggleVisibility && (
          <button
            type="button"
            onClick={onToggleVisibility}
            className="p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            title="Hide recommended movies"
            aria-label="Hide recommended movies"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
      <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-4 gap-3 sm:gap-4">
        {recommendations.map((rec) => (
          <MovieCard
            key={rec.id}
            movie={rec}
            compact
            showActions={false}
            onClick={() => onSelectMovie(rec.id, rec.title)}
          />
        ))}
      </div>
    </section>
  );
}
