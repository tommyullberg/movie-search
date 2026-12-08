var e=`# Movie Search - React App

![Movie Search v2 Showcase](docs/images/v2-showcase.png)

> **Visual Showcase**: Additional full-resolution screenshots and an interactive video recording can be found in the [Screenshots & Media](#screenshots--media) section at the bottom of this page.

Source code:

- [GitHub Repository](https://github.com/tommyullberg/movie-search)

Live demo:

- [GitHub Pages (v2.x main)](https://tommyullberg.github.io/movie-search/)
- [GitHub Pages (v1.0.0 legacy)](https://tommyullberg.github.io/movie-search/v1/)

## About

Movie Search is a modern web application built with React and TypeScript that connects to the [The Movie Database (TMDB) API](https://www.themoviedb.org/). Built with React 19, TypeScript, Vite, TanStack Query, Zod, React Hook Form, React Router, Tailwind CSS v4, and shadcn/ui, it focuses on fast cached browsing, type-safe API handling, bookmarkable URLs, and accessible UI design.

## Features

### Movie & Discovery Features

- Real-time movie search by title, keyword, or director powered by React Hook Form and Zod validation.
- Integrated search type selector dropdown within the search bar: toggle between Movies, Cast & Crew (actors and directors), and Keywords/Themes.
- Responsive search controls: adapts smoothly to single-row on desktop and two-row stacked layout on mobile screens (<640px) with full placeholder readability.
- Persistent Advanced Discover & Filters panel (remembers open/collapsed state in localStorage): filter by official TMDB genres, release year, minimum user rating, sort order (popularity, rating, newest, box office), and streaming service for your active country.
- Bookmarkable URL query parameters (\`?q=\`, \`?type=\`, \`?category=\`, \`?genre=\`, \`?year=\`, \`?minRating=\`, \`?sort=\`, \`?provider=\`) validated with Zod so any search, genre, filter combination, or quick category can be shared or reloaded directly.
- Dynamic results heading displaying the active list, selected country, search query, active filters, and loaded title count.
- Multi-country regional settings & streaming providers: configure and discover content across 41 countries (EU, Schengen, Ukraine, Russia, US, UK, Canada, Australia, Japan) with automatic browser language detection.
- Dedicated regional streaming provider filtering: dynamically tailored per active country (e.g. Megogo/Sweet.tv in Ukraine, Kinopoisk/Ivi in Russia, Player/SkyShowtime in Poland, Videoland in Netherlands, TV4 Play/SVT Play in Sweden, etc.), with 'All Providers' toggle and custom selection.
- Region-aware cinema releases: 'In Theaters' category dynamically filters release dates and movie availability for your selected country.
- Instant category exploration: In Theaters, Trending, Popular, Top Rated, and Upcoming with subtle visual grouping.
- Personal Watchlist and Watched movie tracking with localStorage persistence, one-click quick actions directly from cards and detail views, dedicated library row, and custom empty states.
- Personal movie ratings (1 to 10 scale) and custom reviews/notes for watched movies, preserved in localStorage and displayed with badges in Watched view.
- Animated Surprise Movie Picker ('Surprise Me' / 'Random movie from top 50'): pulls top 50 movies from your active category or genre (Watchlist, Watched, Trending, Popular, Top Rated, In Theaters, Upcoming, or Genre), loads them into a 3D horizontal card reel with Mac Dock magnification and deceleration physics, crowning a winner with celebratory glow, re-roll action, direct 'Go to movie' access, and grid highlighting.
- Dedicated Watchlist Toolbar for personal lists with live tab switching between 'To Watch' and 'Watched'.
- Multi-criteria library sorting: sort saved and watched movies by date added, personal rating (1-10), TMDB user rating, release year, or title.
- JSON Backup and Restore: export your entire movie library (Watchlist, Watched, and personal ratings/notes) to a JSON file and import/merge libraries anytime with built-in schema validation.
- Shimmering skeleton loaders during data fetching for smooth perceived performance.
- Reusable \`MovieCard\` and \`PersonCard\` components across search results, recommendations, top cast, and actor filmographies with posters, rating gauges, and compact detail layouts.
- Infinite pagination ('Load More Movies') powered by TanStack Query \`useInfiniteQuery\` with automatic response caching, request cancellation via \`AbortSignal\`, and duplicate result filtering.
- Dedicated full-page detail routes (\`/movie/:id\` and \`/person/:id\`) with automatic scroll position restoration when returning to cached search results, plus backward-compatible redirects for legacy \`?movie=\` and \`?person=\` links.
- Rich movie detail pages featuring high-resolution backdrop art, official posters, embedded YouTube trailers with responsive widescreen player, key financial facts (status, budget, box office, studios), and one-click 'Share' links.
- Where to Watch streaming guide powered by JustWatch with official logos for subscription streaming, digital rental, and purchase localized to your selected region.
- Top cast section showcasing actor profile photos, real names, and character roles, plus director credits and 'More Like This' recommendations.
- Dedicated Person / Actor & Director profile pages featuring high-resolution portrait photos, full biography, birthday with calculated age, birthplace, external IMDb links, and comprehensive chronological filmographies.
- Contextual navigation between movies, actors, directors, and recommendations with native browser back/forward history support and a 'Back to search' action.
- Direct external links to official movie websites and IMDb pages.

### Architecture, Design & Accessibility

- Typed API layer (\`src/services/api-client.ts\`, \`src/services/tmdb.service.ts\`) built on Axios with centralized endpoint constants, discriminated union \`ApiResponse<T>\` error handling, and Zod runtime schema validation.
- TanStack Query v5 caching layer with structured query key factories, background cache reuse, and \`AbortSignal\` cancellation.
- React Error Boundary protecting routes against unexpected rendering errors.
- Modern UI built with Tailwind CSS v4 and shadcn/ui (Radix UI primitives), featuring a subtle rotating rainbow border effect on interactive buttons, cards, and the main search field (automatically disabled in High Contrast mode and static under \`prefers-reduced-motion\`).
- Settings Panel: accessible drawer sliding out flush from header bottom-left rounded edge, containing regional content selection, streaming provider toggles, and privacy controls.
- Privacy & Local Data Management: explains client-side LocalStorage usage and zero tracking cookies, with a verified 'Clear All Stored Data' action.
- Responsive mobile navigation drawer: animated hamburger trigger, flush right-edge layout, full focus trap, and integrated quick settings access.
- Automated Git-driven versioning: application version dynamically extracted from Git semantic version tags (e.g. \`v2.1.0\`) at build time via Vite.
- Dynamic site footer: reusable across pages with version tag and direct attributions to TMDB and JustWatch.
- Light mode, Dark mode, and dedicated WCAG AAA High Contrast mode for both dark and light palettes.
- Complete keyboard accessibility: fully operable without mouse, with prominent focus rings and skip-to-content link.
- Screen reader optimizations: semantic landmark roles, descriptive ARIA labels, and live region announcements.

## Technologies

- React 19 / TypeScript
- Vite (Bundler & Dev Server)
- TanStack Query v5 (Server-state caching & infinite pagination)
- Axios & Zod (Typed HTTP client & runtime schema validation)
- React Hook Form & \`@hookform/resolvers\`
- React Router 7
- Tailwind CSS v4 & shadcn/ui (Radix UI primitives)
- Lucide React Icons & Framer Motion 14
- Context API (Search URL state, Settings, Theme & Watchlist)
- Marked 18 (Markdown parser for About view)
- Vitest & Testing Library (Unit & component testing)
- Oxlint (\`--type-aware\`) & \`type-coverage\` (Automated code quality & 100% type coverage)
- GitHub Actions (Automated CI/CD Quality & Release Pipeline)

## CI/CD Pipeline & Release Runbook

Modern releases are validated and published automatically to GitHub Pages using GitHub Actions (\`.github/workflows/deploy.yml\`). Pushing a Semantic Version tag (e.g. \`v2.1.0\`, \`v2.2.0\`) runs the full \`npm run quality\` gate (Oxlint type-aware linting, TypeScript \`tsc -b --noEmit\`, \`type-coverage >= 99%\`, and Vitest), builds the Vite bundle on Node.js 22, preserves legacy Version 1 in \`/v1/\`, and deploys cleanly to root.

For full architectural details, secrets setup, and release procedures, see the [Release Runbook](docs/runbook.md).

## Planned next steps

- Expand component and end-to-end test coverage alongside the existing Vitest unit test suites.
- Optionally mirror production builds to custom external web hosting via secure FTP/SFTP.

## Getting Started

1. Clone the repository and install dependencies:

   \`\`\`bash
   git clone https://github.com/tommyullberg/movie-search.git
   cd movie-search
   npm install
   \`\`\`

2. Configure your TMDB API credentials:

   \`\`\`bash
   cp .env.example .env.local
   \`\`\`

   Open \`.env.local\` and add your TMDB API Read Access Token:

   \`\`\`env
   VITE_TMDB_READ_ACCESS_TOKEN=your_token_here
   \`\`\`

3. Start the development server:

   \`\`\`bash
   npm run dev
   \`\`\`

   Visit [http://localhost:5173/movie-search/](http://localhost:5173/movie-search/) in your browser.

4. Run quality checks (lint, typecheck, type-coverage, tests):

   \`\`\`bash
   npm run quality
   \`\`\`

5. Build for production:

   \`\`\`bash
   npm run build
   \`\`\`

## <a id="screenshots--media"></a>Screenshots & Media

<details>
<summary><strong>Click to expand all screenshots and video walkthrough</strong></summary>

### 1. Version 2 (Modern)

<br />

#### 🎬 **Home & Discovery Grid**

Main search view featuring dark theme, rotating rainbow search bar border, category selector, dynamic list heading, rating gauges, and modern movie cards.

![v2 Preview](docs/images/v2-preview.png)

<br />

#### 🔍 **Advanced Filters & Regional Streaming**

Discover movies by your selected country's streaming services, genre, year, minimum rating, and sort order with bookmarkable URL query parameters.

![v2 Filters](docs/images/v2-filters.png)

<br />

#### 🎲 **3D Surprise Movie Reel**

Interactive 3D spinning card reel with deceleration physics, reticle highlighting, and spotlight winner.

![v2 Surprise Reel](docs/images/v2-surprise.png)

<br />

#### 📋 **Movie Details Page**

Full-page movie detail view (\`/movie/:id\`) featuring backdrop, trailer toggle, budget overview, personal rating and notes, where to watch streaming options, and quick actions.

![v2 Details](docs/images/v2-details.png)

<br />

#### 🎥 **Surprise Movie Reel Video Walkthrough**

Live screen recording showing the 3D card reel in action, rolling and decelerating to a winner.

https://github.com/user-attachments/assets/80cc393c-acb1-4b97-9636-557b7d72e2f4

<br />

#### 📜 **Full Movie Details Page**

Entire scroll height of the movie details page, including key financial facts, user rating notes, streaming providers, top cast with reusable person cards, and movie recommendations.

![v2 Details Full](docs/images/v2-details-full.png)

<br />
<br />

### 2. Version 1.0 (Legacy)

<br />

#### 🏛️ **Home Page (v1.0.0)**

The original 2023 movie search interface with classic categories and poster grid.

![v1 Preview](docs/images/v1-preview.png)

<br />

#### 📑 **Movie Details (v1.0.0)**

The legacy movie details modal layout.

![v1 Details](docs/images/v1-details.png)

<br />

</details>

--------------------------------

_Tommy Ullberg_
`;export{e as default};