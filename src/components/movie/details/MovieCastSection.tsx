import { Users, X } from 'lucide-react';
import type { CastMember } from '../../../types';
import { PersonCard } from '../../person/PersonCard';

export interface MovieCastSectionProps {
  cast: CastMember[];
  onSelectPerson: (personId: number, name?: string) => void;
  isVisible?: boolean;
  onToggleVisibility?: () => void;
}

export function MovieCastSection({
  cast,
  onSelectPerson,
  isVisible = true,
  onToggleVisibility,
}: MovieCastSectionProps) {
  if (!cast || cast.length === 0 || !isVisible) {
    return null;
  }

  return (
    <section aria-labelledby="cast-heading" className="mt-8 pt-6 border-t border-border">
      <div className="flex items-center justify-between mb-4">
        <h3
          id="cast-heading"
          className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2"
        >
          <Users className="h-4 w-4 text-primary" aria-hidden="true" />
          <span>Top Cast</span>
        </h3>
        {onToggleVisibility && (
          <button
            type="button"
            onClick={onToggleVisibility}
            className="p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            title="Hide cast members"
            aria-label="Hide cast members"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
      <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 sm:gap-4">
        {cast.map((actor) => (
          <PersonCard
            key={actor.id}
            person={actor}
            compact
            subtitle={actor.character}
            onClick={() => onSelectPerson(actor.id, actor.name)}
          />
        ))}
      </div>
    </section>
  );
}
