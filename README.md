# Travel Sri Lanka

A Sri Lanka travel website built with Next.js 16, React 19, Tailwind CSS 4, Framer Motion, and Lucide icons. It includes destinations, tours, stories, events, a gallery, and a trip planner.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Use `npm run lint` to check code and `npm run build` to make a production build.

## Trip planner setup

The `/trip-plan` page calls `POST /api/plan-trip`, which uses the Anthropic API. Add this server-side variable to `.env.local` to enable generated itineraries:

```text
ANTHROPIC_API_KEY=your_key_here
```

The rest of the site can run without this key. Keep `.env.local` out of version control.

## Project structure

| Path | Purpose |
| --- | --- |
| `app/page.tsx` | Home page section order |
| `app/sections/` | Home page sections; styled sections keep their component and CSS module together in `events/`, `plan-trip/`, and `whats-new/` |
| `app/components/` | Shared navigation, footer, cards, and feature components |
| `app/data/` | Local destination, tour, story, event, and gallery content |
| `app/api/plan-trip/route.ts` | Server endpoint for itinerary generation |
| `public/images/` | Local images used by pages and sections |
| `app/globals.css` | Tailwind import and global theme variables |

The main routes are `/`, `/destination`, `/tours`, `/blog`, `/events`, `/gallery`, `/trip-plan`, and `/contact`. Destination, tour, and blog detail pages use dynamic route folders.

To edit a home page section, update its component in `app/sections/`. Update the matching CSS module in the same folder when it has one. To change cards or copy, start with the matching file in `app/data/`. The root layout in `app/layout.tsx` defines the Inter, Playfair Display, and Poppins font variables.
