# Portfolio

A simple static site (Next.js, exported to HTML). One page: About, Papers, Projects, Education, Experience.

```bash
npm install
npm run dev          # http://localhost:3000/portfolio/
npm run typecheck
npm run build        # writes out/
```

## Where to edit
| File | What it controls |
|---|---|
| `src/content/site.ts` | Name, title, affiliation, intro, email, links, CV path |
| `src/content/publications.ts` | Papers. Status `accepted` papers appear in the list. |
| `src/content/projects.ts` | Projects and their demo / code links |
| `src/content/profile.ts` | Education timeline and experience |
| `src/app/page.tsx` | Page layout |
| `src/app/globals.css` | Plain styles |

## Files served from `public/`
- `cv.pdf` — CV
- `papers/` — two paper PDFs
- `demos/` — LOCUS and UDP-GAT demo pages
- `photos/` — not used by the page

Deploy: push to `main`. GitHub Actions builds and publishes `out/` to GitHub Pages.
