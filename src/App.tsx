import { useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { AnimatedRoutes, Footer, Header, SettingsPanel } from './components';
import { ErrorBoundary } from './components/ErrorBoundary';
import { SearchContextProvider } from './contexts/SearchContext';
import { SettingsProvider } from './contexts/SettingsContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { WatchlistProvider } from './contexts/WatchlistContext';
import { queryClient } from './lib/query-client';

export default function App() {
  useEffect(() => {
    const isMobile = /Mobi|Android/i.test(navigator.userAgent);
    document.documentElement.classList.add(isMobile ? 'is-mobile' : 'is-not-mobile');
    const isChromium =
      /Chrome|Chromium|Edg/i.test(navigator.userAgent) && !/Firefox/i.test(navigator.userAgent);
    if (isChromium) {
      document.documentElement.classList.add('is-chromium');
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <WatchlistProvider>
          <Router basename={import.meta.env.BASE_URL}>
            <SettingsProvider>
              <SearchContextProvider>
                <div className="min-h-screen bg-background text-foreground flex flex-col">
                  {/* Skip to Main Content Link for WCAG Keyboard Accessibility */}
                  <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-lg focus:font-semibold focus:shadow-xl focus:outline-none focus:ring-4 focus:ring-ring"
                  >
                    Skip to main content
                  </a>

                  <Header />
                  <SettingsPanel />
                  <main
                    id="main-content"
                    tabIndex={-1}
                    className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 outline-none"
                  >
                    <ErrorBoundary>
                      <AnimatedRoutes />
                    </ErrorBoundary>
                  </main>
                  <Footer />
                </div>
              </SearchContextProvider>
            </SettingsProvider>
          </Router>
        </WatchlistProvider>
      </ThemeProvider>
      {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
    </QueryClientProvider>
  );
}
