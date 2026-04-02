# HarmonyFlow

Interactive single‑page music dashboard that fetches open music tracks from the Jamendo API and gracefully falls back to bundled sample audio. Built with plain HTML/CSS and TypeScript that compiles to `app.js`, so you can run it with nothing more than a browser.

## Features
- Search, genre and artist filters, plus sorting by title/artist/play count/duration.
- Now Playing panel with playback controls and live metadata.
- Favorites toggle per track and a “Recently Played” list (last five selections).
- Responsive playlist grid with skeleton/loading state and cover art.
- Jamendo API fetch with local sample tracks as an offline/failed‑API fallback.

## Quick start
1. Clone or copy the folder.
2. Open `index.html` in a modern browser **or** serve the folder locally to avoid any CORS quirks:
   - `npx serve` (Node; zero-config static server)
3. Click any play icon to start playback; use the search and filters to refine the list.

## Development
- Source logic: `app.ts` (compiled to `app.js`). `tsconfig.json` is set to output to the project root.
- Rebuild after editing TypeScript (requires `typescript` installed globally or locally):
  - `npx tsc app.ts --watch`
- Styling: `style.css`.
- Markup: `index.html` (imports Font Awesome and Google Fonts).

## API notes
- Jamendo endpoint uses a demo `client_id` suitable for exploration. For production, create your own Jamendo application and swap the `client_id` in `app.ts`.
- When the API is unreachable, the app auto-loads sample tracks with working MP3 previews from public sources.

## Project layout
- `index.html` – main page shell and UI layout
- `style.css` – visual design, layout, and responsive states
- `app.ts` / `app.js` – music app logic, data fetching, and DOM rendering
- `tsconfig.json` – TypeScript compiler settings

## License
No license was provided with this microproject; add one here if you plan to distribute.
