import React from 'react';
import { Dices, Film, MessageSquare, Star } from 'lucide-react';
import { imageConfig } from '../../config/imageConfig';
import type { MovieReview } from '../../contexts/WatchlistContext';
import { cn } from '../../lib/utils';
import type { SearchResult } from '../../types';
import { formatDate, formatYear } from '../../utils/helpers';
import { ActionButton } from '../buttons/ActionButton';
import { Card, CardContent } from '../ui/card';
import { GaugeSVG } from '../ui/gauge';

export interface MovieCardData {
  id: number;
  title?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  release_date?: string;
  vote_average?: number;
  popularity?: number;
  overview?: string;
  genre_ids?: number[];
  vote_count?: number;
}

export interface MovieCardProps {
  movie: MovieCardData;
  isHighlighted?: boolean;
  searchCategory?: string;
  review?: MovieReview;
  onClick?: (e: React.MouseEvent) => void;
  onKeyDown?: (e: React.KeyboardEvent) => void;
  className?: string;
  showActions?: boolean;
  showRatingGauge?: boolean;
  compact?: boolean;
  subtitle?: string;
}

export function MovieCard({
  movie,
  isHighlighted = false,
  searchCategory,
  review,
  onClick,
  onKeyDown,
  className,
  showActions = true,
  showRatingGauge = true,
  compact = false,
  subtitle,
}: MovieCardProps) {
  const { URL_IMAGE_POSTER_w342, URL_IMAGE_POSTER_w500 } = imageConfig;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (onKeyDown) {
      onKeyDown(e);
      return;
    }
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick(e as unknown as React.MouseEvent);
    }
  };

  const displayTitle = movie.title ?? 'Untitled';
  const displayDate = compact
    ? formatYear(movie.release_date || '') || 'TBA'
    : formatDate(movie.release_date || '') || 'Unknown date';

  const actionMoviePayload: SearchResult = {
    id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path ?? undefined,
    backdrop_path: movie.backdrop_path ?? undefined,
    release_date: movie.release_date,
    vote_average: movie.vote_average,
    vote_count: movie.vote_count,
    popularity: movie.popularity ?? 0,
    overview: movie.overview,
    genre_ids: movie.genre_ids,
  };

  return (
    <Card
      id={compact ? undefined : `movie-card-${movie.id}`}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${displayTitle}, released ${displayDate}`}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      className={cn(
        'rainbow-border-hover border transition-all duration-300 flex flex-col h-full focus-visible:ring-4 focus-visible:ring-ring group text-left',
        isHighlighted
          ? 'ring-4 ring-primary border-primary shadow-2xl scale-[1.03] bg-primary/5 -translate-y-2'
          : 'border-border bg-card text-card-foreground hover:border-transparent hover:shadow-xl hover:-translate-y-1.5',
        className
      )}
    >
      {/* Poster Image Container */}
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-t-xl bg-muted">
        {movie.poster_path ? (
          <img
            src={`${URL_IMAGE_POSTER_w342}${movie.poster_path}`}
            srcSet={`${URL_IMAGE_POSTER_w342}${movie.poster_path} 1x, ${URL_IMAGE_POSTER_w500}${movie.poster_path} 2x`}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground"
            aria-hidden="true"
          >
            <Film className={cn(compact ? 'h-8 w-8' : 'h-10 w-10', 'opacity-50')} />
          </div>
        )}

        {/* Watchlist & Watched toggles positioned top-left */}
        {showActions && !compact && (
          <div className="absolute top-2 left-2 z-10 flex items-center gap-1.5">
            <ActionButton type="watchlist" variant="icon" movie={actionMoviePayload} />
            <ActionButton type="watched" variant="icon" movie={actionMoviePayload} />
          </div>
        )}

        {/* Rating indicator positioned top-right */}
        {showRatingGauge &&
          (compact ? (
            (movie.vote_average ?? 0) > 0 && (
              <div className="absolute top-1.5 right-1.5 rounded-md bg-black/80 px-1.5 py-0.5 text-[11px] font-bold text-amber-400 flex items-center gap-1 backdrop-blur-sm border border-white/10">
                <Star className="h-3 w-3 fill-amber-400" aria-hidden="true" />
                <span>{(movie.vote_average ?? 0).toFixed(1)}</span>
              </div>
            )
          ) : (
            <div className="absolute top-2 right-2 w-11 h-11 drop-shadow-md">
              <GaugeSVG id={movie.id} vote_average={movie.vote_average || 0} />
            </div>
          ))}

        {/* Highlighted Random Pick Badge */}
        {isHighlighted && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-primary text-primary-foreground shadow-xl ring-2 ring-primary-foreground/30 animate-pulse">
              <Dices className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>Random Pick</span>
            </span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <CardContent
        className={cn(
          'flex flex-col justify-between flex-1',
          compact ? 'p-2.5' : 'p-3.5'
        )}
      >
        <div>
          <h2
            className={cn(
              'font-bold tracking-tight text-foreground group-hover:text-primary transition-colors',
              compact ? 'line-clamp-1 text-xs sm:text-sm' : 'line-clamp-2 text-sm sm:text-base'
            )}
          >
            {displayTitle}
          </h2>

          {subtitle && (
            <p className="mt-0.5 line-clamp-1 text-[11px] text-muted-foreground font-medium">
              {subtitle}
            </p>
          )}

          {/* Personal Rating & Note Indicator in Watched View */}
          {!compact && searchCategory === 'watched' && review && (review.rating || review.notes) && (
            <div className="mt-2 pt-2 border-t border-border/60 flex flex-wrap items-center gap-1.5 text-xs">
              {review.rating && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-bold bg-amber-100 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300 border border-amber-300/80 dark:border-amber-700/50">
                  <Star className="h-3 w-3 fill-amber-600 dark:fill-amber-400 text-amber-600 dark:text-amber-400" />
                  <span>{review.rating}/10</span>
                </span>
              )}
              {review.notes && (
                <span
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold text-foreground bg-muted/90 border border-border"
                  title={review.notes}
                >
                  <MessageSquare className="h-3 w-3 text-primary shrink-0" />
                  <span className="line-clamp-1 max-w-[9.5rem]">{review.notes}</span>
                </span>
              )}
            </div>
          )}
        </div>

        <p
          className={cn(
            'font-semibold text-muted-foreground',
            compact ? 'mt-1 text-[11px]' : 'mt-2 text-xs sm:text-sm'
          )}
        >
          {displayDate}
        </p>
      </CardContent>
    </Card>
  );
}
