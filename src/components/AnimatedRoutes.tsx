import { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { useSearchContext } from '../contexts/SearchContext';
import About from '../pages/About';
import Home from '../pages/Home';
import MovieDetailsPage from '../pages/MovieDetailsPage';
import NoPage404 from '../pages/NoPage404';
import PersonDetailsPage from '../pages/PersonDetailsPage';

export function AnimatedRoutes() {
  const location = useLocation();
  const navigate = useNavigate();
  const { hasSavedScrollPosition } = useSearchContext();

  // Redirect legacy ?movie=<id> and ?person=<id> query URLs to dedicated detail routes
  useEffect(() => {
    if (location.pathname !== '/') return;
    const params = new URLSearchParams(location.search);
    const legacyMovie = params.get('movie');
    const legacyPerson = params.get('person');

    if (legacyMovie && /^\d+$/.test(legacyMovie)) {
      void navigate(`/movie/${legacyMovie}`, { replace: true });
    } else if (legacyPerson && /^\d+$/.test(legacyPerson)) {
      void navigate(`/person/${legacyPerson}`, { replace: true });
    }
  }, [location.pathname, location.search, navigate]);

  useEffect(() => {
    if (location.hash) return;
    if (location.pathname === '/') {
      const currentKey = location.search ? `/${location.search}` : '/';
      if (hasSavedScrollPosition(currentKey)) {
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [hasSavedScrollPosition, location.pathname, location.search, location.hash]);

  return (
    <Routes>
      <Route path="/" index element={<Home />} />
      <Route path="/movie/:id" element={<MovieDetailsPage />} />
      <Route path="/person/:id" element={<PersonDetailsPage />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<NoPage404 />} />
    </Routes>
  );
}
