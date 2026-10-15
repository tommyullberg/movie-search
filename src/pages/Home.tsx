import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SearchForm, SearchResults } from '../components';
import { useSearchContext } from '../contexts/SearchContext';

export default function Home() {
  const location = useLocation();
  const { getSavedScrollPosition, clearSavedScrollPosition } = useSearchContext();

  // Restore scroll position when returning from a detail view to cached search results
  useEffect(() => {
    const currentKey = location.search ? `/${location.search}` : '/';
    const savedY = getSavedScrollPosition(currentKey);
    if (savedY === null) return;

    let innerFrameId = 0;
    const outerFrameId = window.requestAnimationFrame(() => {
      innerFrameId = window.requestAnimationFrame(() => {
        window.scrollTo({ top: savedY, left: 0, behavior: 'instant' });
        clearSavedScrollPosition(currentKey);
      });
    });

    return () => {
      window.cancelAnimationFrame(outerFrameId);
      if (innerFrameId) {
        window.cancelAnimationFrame(innerFrameId);
      }
    };
  }, [clearSavedScrollPosition, getSavedScrollPosition, location.search]);

  return (
    <div className="w-full">
      <SearchForm />
      <SearchResults />
    </div>
  );
}
