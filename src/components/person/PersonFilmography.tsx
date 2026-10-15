import { Film } from 'lucide-react';
import type { PersonMovieCredits } from '../../types';
import { MovieCard } from '../movie/MovieCard';

export interface PersonFilmographyProps {
  movieCredits: PersonMovieCredits;
  onSelectMovie: (movieId: number, title?: string) => void;
}

interface ProcessedCredit {
  id: number;
  title: string;
  role: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
}

export function PersonFilmography({ movieCredits, onSelectMovie }: PersonFilmographyProps) {
  const castCredits = movieCredits?.cast || [];
  const crewCredits = movieCredits?.crew || [];

  const seenMovieIds = new Set<number>();
  const allCredits: ProcessedCredit[] = [];

  for (const c of castCredits) {
    if (c.id && !seenMovieIds.has(c.id)) {
      seenMovieIds.add(c.id);
      allCredits.push({
        id: c.id,
        title: c.title || c.name || 'Untitled',
        role: c.character ? `as ${c.character}` : 'Cast',
        poster_path: c.poster_path,
        release_date: c.release_date || c.first_air_date || '',
        vote_average: c.vote_average || 0,
      });
    }
  }

  for (const c of crewCredits) {
    if (c.id && !seenMovieIds.has(c.id)) {
      seenMovieIds.add(c.id);
      allCredits.push({
        id: c.id,
        title: c.title || c.name || 'Untitled',
        role: c.job || c.department || 'Crew',
        poster_path: c.poster_path,
        release_date: c.release_date || c.first_air_date || '',
        vote_average: c.vote_average || 0,
      });
    }
  }

  // Sort by release date descending (newest first, then unreleased/unknown)
  allCredits.sort((a, b) => {
    if (!a.release_date) return 1;
    if (!b.release_date) return -1;
    return new Date(b.release_date).getTime() - new Date(a.release_date).getTime();
  });

  return (
    <section aria-labelledby="filmography-heading" className="pt-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Film className="h-5 w-5 text-primary" aria-hidden="true" />
          <h3 id="filmography-heading" className="text-base sm:text-lg font-bold text-foreground">
            Filmography ({allCredits.length} titles)
          </h3>
        </div>
        <span className="text-xs text-muted-foreground">Click a title to view details</span>
      </div>

      {allCredits.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {allCredits.map((movie) => (
            <MovieCard
              key={`${movie.id}-${movie.role}`}
              movie={movie}
              compact
              showActions={false}
              subtitle={movie.role}
              onClick={() => onSelectMovie(movie.id, movie.title)}
            />
          ))}
        </div>
      ) : (
        <div className="p-8 text-center rounded-xl border border-dashed border-border text-sm text-muted-foreground">
          No movie filmography available for this person.
        </div>
      )}
    </section>
  );
}
