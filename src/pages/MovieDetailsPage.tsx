import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Loader2 } from 'lucide-react';
import { MovieDetails } from '../components/movie/MovieDetails';
import { Alert, AlertDescription, AlertTitle } from '../components/ui/alert';
import { Button } from '../components/ui/button';
import { useSearchContext } from '../contexts/SearchContext';
import { useMovieDetails } from '../hooks';

export default function MovieDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const movieId = id && /^\d+$/.test(id) ? Number(id) : null;
  const { goBackToSearch, recordCurrentDetailTitle } = useSearchContext();
  const { data: movieData, isLoading, isError, error } = useMovieDetails(movieId);

  useEffect(() => {
    if (movieData) {
      recordCurrentDetailTitle('movie', movieData.id, movieData.title);
    }
  }, [movieData, recordCurrentDetailTitle]);

  return (
    <div className="w-full pb-12">
      <div className="mb-4">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={goBackToSearch}
          className="inline-flex items-center gap-2 rounded-lg font-semibold"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to search</span>
        </Button>
      </div>

      {movieId === null ? (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" aria-hidden="true" />
          <AlertTitle>Invalid movie ID</AlertTitle>
          <AlertDescription>The requested movie URL is not valid.</AlertDescription>
        </Alert>
      ) : isLoading ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-16 text-center shadow-sm">
          <Loader2 className="h-8 w-8 animate-spin text-primary mb-3" aria-hidden="true" />
          <p className="text-sm font-semibold text-muted-foreground">Loading movie details...</p>
        </div>
      ) : isError || !movieData ? (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" aria-hidden="true" />
          <AlertTitle>Could not load movie details</AlertTitle>
          <AlertDescription>
            {error instanceof Error ? error.message : 'The movie could not be found.'}
          </AlertDescription>
        </Alert>
      ) : (
        <div className="rounded-2xl border border-border bg-card shadow-lg overflow-hidden">
          <MovieDetails movieData={movieData} />
        </div>
      )}
    </div>
  );
}
