import React from 'react';
import { User } from 'lucide-react';
import { imageConfig } from '../../config/imageConfig';
import { cn } from '../../lib/utils';
import type { SearchResult } from '../../types';
import { Badge } from '../ui/badge';
import { Card, CardContent } from '../ui/card';

export interface PersonCardData {
  id: number;
  name?: string;
  profile_path?: string | null;
  known_for_department?: string;
  known_for?: SearchResult['known_for'];
}

export interface PersonCardProps {
  person: PersonCardData;
  onClick?: (e: React.MouseEvent<Element>) => void;
  onKeyDown?: (e: React.KeyboardEvent<Element>) => void;
  compact?: boolean;
  subtitle?: string;
  className?: string;
}

export function PersonCard({
  person,
  onClick,
  onKeyDown,
  compact = false,
  subtitle,
  className,
}: PersonCardProps) {
  const { URL_IMAGE_PROFILE_h632, URL_IMAGE_PROFILE_w185 } = imageConfig;

  const handleKeyDown = (e: React.KeyboardEvent<Element>) => {
    if (onKeyDown) {
      onKeyDown(e);
      return;
    }
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick(e as unknown as React.MouseEvent<Element>);
    }
  };

  if (compact) {
    return (
      <Card
        role="button"
        tabIndex={0}
        aria-label={`View profile for ${person.name}${subtitle ? `, ${subtitle}` : ''}`}
        onClick={onClick}
        onKeyDown={handleKeyDown}
        className={cn(
          'rainbow-border-hover group flex flex-col items-center rounded-xl border border-border/70 bg-card/60 p-2.5 text-center transition-all duration-300 hover:bg-card hover:border-transparent hover:shadow-md hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          className
        )}
      >
        <div className="mx-auto mb-2 aspect-square w-14 sm:w-16 rounded-full overflow-hidden bg-muted border border-border/80 shrink-0 group-hover:border-primary transition-colors">
          {person.profile_path ? (
            <img
              src={`${URL_IMAGE_PROFILE_w185}${person.profile_path}`}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover group-hover:scale-105 transition-transform"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground bg-muted">
              <User className="h-6 w-6 opacity-40" aria-hidden="true" />
            </div>
          )}
        </div>
        <p className="line-clamp-1 text-xs sm:text-sm font-bold text-foreground group-hover:text-primary transition-colors">
          {person.name}
        </p>
        {subtitle && (
          <p className="line-clamp-1 text-xs text-muted-foreground font-medium">{subtitle}</p>
        )}
      </Card>
    );
  }

  return (
    <Card
      role="button"
      tabIndex={0}
      aria-label={`View profile for ${person.name}`}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      className={cn(
        'rainbow-border-hover group border border-border bg-card text-card-foreground hover:border-transparent transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 flex flex-col h-full focus-visible:ring-4 focus-visible:ring-ring',
        className
      )}
    >
      {/* Profile Image Container */}
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-t-xl bg-muted">
        {person.profile_path ? (
          <img
            src={`${URL_IMAGE_PROFILE_h632}${person.profile_path}`}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground"
            aria-hidden="true"
          >
            <User className="h-12 w-12 opacity-40" />
          </div>
        )}

        {person.known_for_department && (
          <div className="absolute top-2 left-2 z-10">
            <Badge
              variant="secondary"
              className="text-[10px] font-bold shadow-md bg-background/85 backdrop-blur-xs border border-border"
            >
              {person.known_for_department}
            </Badge>
          </div>
        )}
      </div>

      {/* Person Card Body */}
      <CardContent className="p-3.5 flex flex-col justify-between flex-1">
        <div>
          <h2 className="line-clamp-2 text-sm sm:text-base font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
            {person.name}
          </h2>
        </div>
        {person.known_for && person.known_for.length > 0 && (
          <p className="mt-2 line-clamp-2 text-xs text-muted-foreground font-medium">
            <span className="font-semibold text-foreground/80">Known for: </span>
            {person.known_for
              .map((k) => k.title || k.name)
              .filter(Boolean)
              .slice(0, 3)
              .join(', ')}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
