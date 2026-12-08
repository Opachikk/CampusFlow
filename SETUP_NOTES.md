# CampusFlow — Setup Notes

## Run it
1. Install Node.js 20+ (https://nodejs.org)
2. Unzip this folder, open a terminal inside it, then run:
   ```
   npm install
   npm run dev
   ```
3. Open http://localhost:3000. On desktop it shows inside a phone frame; on a phone it fills the screen.

## What's in this build (demo data, no backend yet)
| Screen | Route |
|---|---|
| For You (home, filters, featured event) | `/` |
| Sidebar + notifications | tap the ring icon, top right |
| Discover (search + category chips) — NEW | `/discover` |
| My Week / Plans | `/plans` |
| Club tab (your clubs, explore, join) — NEW | `/clubs` |
| Club detail — NEW | `/clubs/<id>` |
| Event detail + RSVP | `/events/<id>` |
| RSVP confirmation (+ Add to Calendar .ics) | `/events/<id>/confirmed` |
| Club Studio (readiness, tasks, run-of-show) | `/studio` |
| Settings & Privacy | `/settings` |
| Login / Sign up (2 steps) — NEW | `/login`, `/signup` |
| Profile (stats, interests, edit, my RSVPs) — NEW | `/profile` |
| Create event — NEW | `/studio/new` |

RSVPs, joined clubs, tasks and notifications are saved in the browser (localStorage).
"Log Out" or Settings → "Reset demo data" restores the starting state.

## Login (demo)
Accounts are stored on this device only, and passwords are NOT checked yet. This is a UI placeholder until the backend step (email + password through Supabase Auth, no Google). "Explore with a demo student" signs in instantly.

## Fonts
The font stack is `-apple-system → SF Pro → Inter`. Apple devices render real SF Pro. Other devices fall back to Inter. Apple's license doesn't allow hosting SF Pro files on a public site, so they are not bundled.

## Page transitions
Screens blur-fade (styles in `app/transitions.css`, wiring in `components/Shell.tsx` and `app/layout.tsx`) into each other using the browser View Transitions API (Chrome, Edge, Brave, Safari 18+). The tab bar and background glow stay in place while content changes. Other browsers get a simple fade.

## Liquid glass
`components/LiquidGlass.tsx` refracts content scrolling underneath (lens-style rim, colour fringing). It works in Chromium browsers (Chrome, Edge, Brave, Android); Safari and Firefox get a clean blur instead. Tune it in `components/TabBar.tsx`: `refraction` (strength), `bezel` (width of the bent rim), `radius`.

## Where things live
- `lib/data.ts` — all demo clubs, events, tasks. Edit this to change content.
- `app/globals.css` + `tailwind.config.ts` — the design language (glass surface, accent cyan, ink background).
- `components/AmbientLayer.tsx` — the coloured glow blobs per screen.
- `lib/store.tsx` — app state. This is what gets swapped for Supabase next.

## Next phase
1. Supabase: Google login, tables for users / clubs / events / RSVPs / tasks
2. Replace demo data and the store with real queries
3. Club Studio: create real events
4. Deploy to Vercel, add screenshots + README for the portfolio
