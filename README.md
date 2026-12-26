# TEDxUFE

Modern, high-contrast, frontend-only single-page site for **TEDx French University in Egypt**.
Built with React + Vite, Tailwind CSS and Framer Motion. No backend, no database.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build   # outputs to dist/
npm run preview # preview the production build locally
```

## Deploy on Vercel

1. Push this folder to GitHub.
2. In Vercel, **Add New → Project** and import that repo.
3. Vercel auto-detects Vite. Settings (also in `vercel.json`):
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy. No environment variables are needed.

## Updating content

All editable content lives in `src/data/` — you never need to touch the React components:

| File | What to edit |
| --- | --- |
| `src/data/committees.js` | Committee name, tagline, head, role summary, bulleted job description. |
| `src/data/team.js` | Member `id`, `name`, `role`, `committee`, `image`, optional `linkedin`. |
| `src/data/events.js` | Past editions (theme, year, speaker count, summary, cover, recap links, optional gallery) and the `upcomingEvent` banner + Google Form URL. |
| `src/data/site.js` | Nav links, hero copy, About copy, footer social links. |

### Photos

- Team photos → `public/images/team/`, using the exact filenames listed in `team.js`
  (e.g. `mina-farag.jpg`). Recommended: portrait, ≥600×800 px.
- Event covers → `public/images/events/`, using the filenames in `events.js`
  (e.g. `tedxufe-2024-cover.jpg`). Recommended: landscape, ≥1600×900 px.

Until a file exists, the UI automatically shows a styled fallback (initials avatar for
team members, cinematic gradient for event covers). Team images always use
`aspect-[3/4] object-cover object-top` and `loading="lazy"`.

### Colors

Light theme: white page background `#FFFFFF`, alternating sections `#F7F7F8`,
white cards with `border-black/10`, ink text `#0A0A0A` and muted gray `#5F636B`.
Colors are defined once in `tailwind.config.js` under `theme.extend.colors.tedx`;
red `#E62B1E` stays the primary accent for highlights and CTAs.

The navbar/footer logo is a white badge (`src/components/ui/Logo.jsx`) with red
`TEDx`, the full name in French flag blue `#002395`, and a small blue/white/red
tricolor stripe. French blue `#002395` is also the secondary accent for text links
and hover states, with a lighter `#5B7CFA` used for subtle rules and borders.
