var e=`<div align="center">

# MOVIE SEARCH

**Modern TMDB Movie, Cast & Streaming Discovery Web App**

Built with React 19, TypeScript, Vite, TanStack Query v5, Zod, React Hook Form, Tailwind CSS v4, shadcn/ui, and Framer Motion.

<p>
  <a href="https://tommyullberg.github.io/movie-search/"><img src="https://img.shields.io/badge/Live_Demo-v2.x_Main-16a34a?style=for-the-badge&logo=githubpages&logoColor=white" alt="Live Demo v2" /></a>
  <a href="https://tommyullberg.github.io/movie-search/v1/"><img src="https://img.shields.io/badge/Legacy_Archive-v1.0.0-475569?style=for-the-badge" alt="Legacy v1 Demo" /></a>
  <a href="https://github.com/tommyullberg/movie-search/actions/workflows/deploy.yml"><img src="https://img.shields.io/github/actions/workflow/status/tommyullberg/movie-search/deploy.yml?style=for-the-badge&label=CI%2FCD%20Pipeline" alt="CI/CD Status" /></a>
</p>

<p>
  <img src="https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-Strict_100%25-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript Strict" />
  <img src="https://img.shields.io/badge/Vite-Bundler-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/TanStack_Query-v5-FF4154?style=flat-square&logo=reactquery&logoColor=white" alt="TanStack Query v5" />
  <img src="https://img.shields.io/badge/Zod-Runtime_Schemas-3E67B1?style=flat-square&logo=zod&logoColor=white" alt="Zod" />
  <img src="https://img.shields.io/badge/React_Router-7-CA4245?style=flat-square&logo=reactrouter&logoColor=white" alt="React Router 7" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/shadcn%2Fui-Radix-000000?style=flat-square&logo=shadcnui&logoColor=white" alt="shadcn/ui" />
  <img src="https://img.shields.io/badge/Framer_Motion-14-FFF312?style=flat-square&logo=framer&logoColor=black" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Vitest-Testing_Library-6E9F18?style=flat-square&logo=vitest&logoColor=white" alt="Vitest" />
</p>

</div>

<br />

![Movie Search v2 Showcase](docs/images/v2-showcase.png)

## Overview

Movie Search is a fast, type-safe discovery web application connected to [The Movie Database (TMDB) API](https://www.themoviedb.org/) and localized JustWatch streaming data across **41 countries**. Built with React 19, TypeScript, Vite, TanStack Query v5, Zod, React Hook Form, Tailwind CSS v4, and shadcn/ui, it focuses on cached infinite browsing, bookmarkable URL filters, personal library tracking, and WCAG AAA accessibility.

### Visual Preview

<table>
  <tr>
    <td width="50%">
      <img src="docs/images/v2-preview.png" alt="Home and Discovery Grid" width="100%" />
      <p align="center"><sub><strong>Home &amp; Discovery Grid</strong> &mdash; Rainbow-bordered search bar, category pills, rating gauges, and cached infinite scroll</sub></p>
    </td>
    <td width="50%">
      <img src="docs/images/v2-filters.png" alt="Advanced Filters and Regional Streaming" width="100%" />
      <p align="center"><sub><strong>Advanced Discover &amp; Regional Streaming</strong> &mdash; Country-tailored streaming providers, genres, year, and URL-synced facets</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/images/v2-surprise.png" alt="3D Surprise Movie Reel" width="100%" />
      <p align="center"><sub><strong>3D Surprise Movie Picker</strong> &mdash; Physics-driven horizontal reel with Mac Dock magnification and winner spotlight</sub></p>
    </td>
    <td width="50%">
      <img src="docs/images/v2-details.png" alt="Movie Detail Page" width="100%" />
      <p align="center"><sub><strong>Movie Details &amp; Where to Watch</strong> &mdash; High-res backdrops, embedded trailers, JustWatch providers, cast, and personal notes</sub></p>
    </td>
  </tr>
</table>

### Key Highlights

- **Multi-Mode Search & Bookmarkable URLs**: Search Movies, Cast & Crew, or Keywords/Themes with React Hook Form + Zod, plus persistent URL-synced Advanced Discover filters (\`?q=\`, \`?type=\`, \`?category=\`, \`?genre=\`, \`?year=\`, \`?minRating=\`, \`?sort=\`, \`?provider=\`).
- **41-Country Regional Streaming & Cinema Releases**: Auto-detects browser locale and adapts streaming providers (e.g., SVT Play / TV4 Play, SkyShowtime, Videoland, Megogo, etc.) and local \`In Theaters\` release windows.
- **Personal Library, Ratings & JSON Backup**: Persistent \`Watchlist\` and \`Watched\` tracking in \`localStorage\` with 1–10 personal ratings, custom notes, multi-criteria sorting, and schema-validated JSON export/import.
- **3D Surprise Movie Picker**: Pulls the top 50 titles from your active category, genre, or personal list into an animated 3D horizontal card reel with deceleration physics and direct winner navigation.
- **Accessible & Strictly Typed**: Light, Dark, and WCAG AAA High Contrast palettes, keyboard focus traps, screen-reader landmarks, Oxlint (\`--type-aware\`), and **100% TypeScript type coverage**.

---

<details>
<summary><strong>Full Movie &amp; Discovery Feature Breakdown</strong></summary>

<br />

- Real-time movie search by title, keyword, or director powered by React Hook Form and Zod validation.
- Integrated search type selector dropdown within the search bar: toggle between Movies, Cast & Crew (actors and directors), and Keywords/Themes.
- Responsive search controls: adapts smoothly to single-row on desktop and two-row stacked layout on mobile screens (\`<640px\`) with full placeholder readability.
- Persistent Advanced Discover & Filters panel (remembers open/collapsed state in \`localStorage\`): filter by official TMDB genres, release year, minimum user rating, sort order (popularity, rating, newest, box office), and streaming service for your active country.
- Bookmarkable URL query parameters (\`?q=\`, \`?type=\`, \`?category=\`, \`?genre=\`, \`?year=\`, \`?minRating=\`, \`?sort=\`, \`?provider=\`) validated with Zod so any search, genre, filter combination, or quick category can be shared or reloaded directly.
- Dynamic results heading displaying the active list, selected country, search query, active filters, and loaded title count.
- Multi-country regional settings & streaming providers: configure and discover content across 41 countries (EU, Schengen, Ukraine, Russia, US, UK, Canada, Australia, Japan) with automatic browser language detection.
- Dedicated regional streaming provider filtering: dynamically tailored per active country (e.g. Megogo/Sweet.tv in Ukraine, Kinopoisk/Ivi in Russia, Player/SkyShowtime in Poland, Videoland in Netherlands, TV4 Play/SVT Play in Sweden, etc.), with "All Providers" toggle and custom selection.
- Region-aware cinema releases: "In Theaters" category dynamically filters release dates and movie availability for your selected country.
- Instant category exploration: In Theaters, Trending, Popular, Top Rated, and Upcoming with subtle visual grouping.
- Personal Watchlist and Watched movie tracking with \`localStorage\` persistence, one-click quick actions directly from cards and detail views, dedicated library row, and custom empty states.
- Personal movie ratings (1 to 10 scale) and custom reviews/notes for watched movies, preserved in \`localStorage\` and displayed with badges in Watched view.
- Animated Surprise Movie Picker ("Surprise Me" / "Random movie from top 50"): pulls top 50 movies from your active category or genre (Watchlist, Watched, Trending, Popular, Top Rated, In Theaters, Upcoming, or Genre), loads them into a 3D horizontal card reel with Mac Dock magnification and deceleration physics, crowning a winner with celebratory glow, re-roll action, direct "Go to movie" access, and grid highlighting.
- Dedicated Watchlist Toolbar for personal lists with live tab switching between "To Watch" and "Watched".
- Multi-criteria library sorting: sort saved and watched movies by date added, personal rating (1–10), TMDB user rating, release year, or title.
- JSON Backup and Restore: export your entire movie library (Watchlist, Watched, and personal ratings/notes) to a JSON file and import/merge libraries anytime with built-in schema validation.
- Shimmering skeleton loaders during data fetching for smooth perceived performance.
- Reusable \`MovieCard\` and \`PersonCard\` components across search results, recommendations, top cast, and actor filmographies with posters, rating gauges, and compact detail layouts.
- Infinite pagination ("Load More Movies") powered by TanStack Query \`useInfiniteQuery\` with automatic response caching, request cancellation via \`AbortSignal\`, and duplicate result filtering.
- Dedicated full-page detail routes (\`/movie/:id\` and \`/person/:id\`) with automatic scroll position restoration when returning to cached search results, plus backward-compatible redirects for legacy \`?movie=\` and \`?person=\` links.
- Rich movie detail pages featuring high-resolution backdrop art, official posters, embedded YouTube trailers with responsive widescreen player, key financial facts (status, budget, box office, studios), and one-click "Share" links.
- Where to Watch streaming guide powered by JustWatch with official logos for subscription streaming, digital rental, and purchase localized to your selected region.
- Top cast section showcasing actor profile photos, real names, and character roles, plus director credits and "More Like This" recommendations.
- Dedicated Person / Actor & Director profile pages featuring high-resolution portrait photos, full biography, birthday with calculated age, birthplace, external IMDb links, and comprehensive chronological filmographies.
- Contextual navigation between movies, actors, directors, and recommendations with native browser back/forward history support and a "Back to search" action.
- Direct external links to official movie websites and IMDb pages.

</details>

<details>
<summary><strong>Architecture, Design &amp; Accessibility (WCAG AAA)</strong></summary>

<br />

- Typed API layer (\`src/services/api-client.ts\`, \`src/services/tmdb.service.ts\`) built on Axios with centralized endpoint constants, discriminated union \`ApiResponse<T>\` error handling, and Zod runtime schema validation.
- TanStack Query v5 caching layer with structured query key factories, background cache reuse, and \`AbortSignal\` cancellation.
- React Error Boundary protecting routes against unexpected rendering errors.
- Modern UI built with Tailwind CSS v4 and shadcn/ui (Radix UI primitives), featuring a subtle rotating rainbow border effect on interactive buttons, cards, and the main search field (automatically disabled in High Contrast mode and static under \`prefers-reduced-motion\`).
- Settings Panel: accessible drawer sliding out flush from header bottom-left rounded edge, containing regional content selection, streaming provider toggles, and privacy controls.
- Privacy & Local Data Management: explains client-side \`localStorage\` usage and zero tracking cookies, with a verified "Clear All Stored Data" action.
- Responsive mobile navigation drawer: animated hamburger trigger, flush right-edge layout, full focus trap, and integrated quick settings access.
- Automated Git-driven versioning: application version dynamically extracted from Git semantic version tags (e.g. \`v2.1.0\`) at build time via Vite.
- Dynamic site footer: reusable across pages with version tag and direct attributions to TMDB and JustWatch.
- Light mode, Dark mode, and dedicated WCAG AAA High Contrast mode for both dark and light palettes.
- Complete keyboard accessibility: fully operable without mouse, with prominent focus rings and skip-to-content link.
- Screen reader optimizations: semantic landmark roles, descriptive ARIA labels, and live region announcements.

</details>

<details>
<summary><strong>Screenshots, Video Walkthrough &amp; Legacy v1 Archive</strong></summary>

<br />

#### Surprise Movie Reel Video Walkthrough

Live screen recording showing the 3D card reel in action, rolling and decelerating to a winner:

https://github.com/user-attachments/assets/80cc393c-acb1-4b97-9636-557b7d72e2f4

<br />

#### Full Movie Details Page (v2)

Entire scroll height of the movie details page, including key financial facts, user rating notes, streaming providers, top cast with reusable person cards, and movie recommendations:

![v2 Details Full](docs/images/v2-details-full.png)

<br />

#### Version 1.0 (Legacy 2023 Archive)

<table>
  <tr>
    <td width="50%">
      <img src="docs/images/v1-preview.png" alt="v1 Home Page" width="100%" />
      <p align="center"><sub><strong>Home Page (v1.0.0)</strong> &mdash; Original 2023 movie search interface and poster grid</sub></p>
    </td>
    <td width="50%">
      <img src="docs/images/v1-details.png" alt="v1 Movie Details Modal" width="100%" />
      <p align="center"><sub><strong>Movie Details (v1.0.0)</strong> &mdash; Legacy modal layout</sub></p>
    </td>
  </tr>
</table>

</details>

<details>
<summary><strong>Technologies &amp; Stack</strong></summary>

<br />

- **Core**: React 19, TypeScript, Vite
- **Data & Validation**: TanStack Query v5, Axios, Zod, React Hook Form & \`@hookform/resolvers\`
- **Routing & State**: React Router 7, Context API (Search URL state, Settings, Theme & Watchlist)
- **UI & Motion**: Tailwind CSS v4, shadcn/ui (Radix UI primitives), Lucide React Icons, Framer Motion 14, Marked 18
- **Quality & CI/CD**: Vitest, Testing Library, Oxlint (\`--type-aware\`), \`type-coverage\` (100%), GitHub Actions

</details>

<details>
<summary><strong>Getting Started &amp; Local Development</strong></summary>

<br />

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

</details>

<details>
<summary><strong>CI/CD Pipeline, Release Runbook &amp; Planned Next Steps</strong></summary>

<br />

Modern releases are validated and published automatically to GitHub Pages using GitHub Actions (\`.github/workflows/deploy.yml\`). Pushing a Semantic Version tag (e.g. \`v2.1.0\`, \`v2.2.0\`) runs the full \`npm run quality\` gate (Oxlint type-aware linting, TypeScript \`tsc -b --noEmit\`, \`type-coverage >= 99%\`, and Vitest), builds the Vite bundle on Node.js 22, preserves legacy Version 1 in \`/v1/\`, and deploys cleanly to root.

For full architectural details, secrets setup, and release procedures, see the [Release Runbook](docs/runbook.md).

**Planned Next Steps**:

- Expand component and end-to-end test coverage alongside the existing Vitest unit test suites.
- Optionally mirror production builds to custom external web hosting via secure FTP/SFTP.

</details>

---

<p align="center">
  Crafted by <a href="https://github.com/tommyullberg">Tommy Ullberg</a> &middot; <a href="https://www.linkedin.com/in/tommy-ullberg/">LinkedIn</a>
</p>
`;export{e as default};