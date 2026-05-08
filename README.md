# Bodega Cats Collective

A site where users visit NYC bodegas, collect stamps, and customize their own bodega cat avatar. Once all stamps are collected, users unlock a special reward.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Leaflet (via react-leaflet) for the map
- Zustand for client state, persisted to localStorage
- Designed to swap in Supabase auth + Postgres later without UI changes

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```
app/
  page.tsx              # Home: Bodega Cats Collective landing
  map/page.tsx          # Map of bodega locations + stamp collection
  profile/page.tsx      # User profile, stamp book, visit count
  customize/page.tsx    # Cat avatar customizer
  stamps/page.tsx       # Full stamp book view
components/
  CatAvatar.tsx         # Parameterized SVG cat
  Map.tsx               # Leaflet map (client-only)
  Navigation.tsx        # Top nav
  StampBook.tsx         # Grid of stamp slots
lib/
  locations.ts          # Bodega location data (placeholder)
  store.ts              # Zustand store for profile + stamps
  data.ts               # Data access layer (swap to Supabase later)
```

## Adding real locations

Edit `lib/locations.ts` and add entries with `name`, `address`, `lat`, `lng`, optional `catName`, `description`, `photoUrl`, and a `stampDesign` (emoji or short label for now; image later).

## Next steps

- Supabase auth + database (replace `lib/data.ts` localStorage backend)
- Real stamp art when you provide it
- Photo uploads per location
- The unlock reward when all stamps collected (placeholder screen for now)
