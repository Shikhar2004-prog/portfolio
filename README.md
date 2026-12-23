# Research portfolio — Next.js 16 · TypeScript · Tailwind v4 · Motion

## Run locally on the machine
```bash
npm install
npm run dev          # http://localhost:3000
npm run typecheck    # TypeScript
npm run build && npm start   # production build
```

## Where to edit (all content lives in `src/content/`)
| File | What it controls |
|---|---|
| `site.ts` | Name, URL, email, Google Scholar / GitHub / LinkedIn, CV path, `showPlaceholders` |
| `publications.ts` | Every paper. **To add one: copy an object, give it a new `id`, save.** Filters, counts, sorting update automatically |
| `projects.ts` | Project cards + detail modals (problem, method, contributions, verified results, repo, optional `demo`) |
| `profile.ts` | Research interests, skills, experience, awards, academic timeline |

Conventions: an empty string `""` is a placeholder. Links render as disabled "to be added" chips until filled. Set `showPlaceholders: false` in `site.ts` to hide every placeholder once you're done.

Publication status values: `accepted`, `major-revision`, `under-review`, `submitted`, `ongoing`.

## Live demos
- LOCUS: `public/demos/locus/` → `/portfolio/demos/locus/index.html`
- UDP-GAT (Hindi): `public/demos/udpgat/` → `/portfolio/demos/udpgat/index.html`

Each demo is a self-contained static page (shown in an iframe on the site), plus an explainer video. Add a `demo` field in `src/content/projects.ts` to show one.

## CV
`public/cv.pdf` is generated from `scripts/make-cv.py` (`python3 scripts/make-cv.py`). Edit the script and re-run it to update the CV, keeping the file name `cv.pdf`.

## Deploy (Vercel — recommended)
1. Push to GitHub. 2. Import the repo at vercel.com/new (framework auto-detected). 3. Set `site.url` in `src/content/site.ts` to your final domain, redeploy.
Any Node host works too: `npm run build && npm start`. For static hosting add `output: "export"` to `next.config.ts` (then remove the dynamic OG route or pre-render it).

## Notes
- Theme: dark by default, toggle persists in localStorage; no flash on load.
- Animations respect `prefers-reduced-motion`; hero canvas pauses when off-screen.
- Fonts (Geist) are bundled via the `geist` package — no external font requests.
