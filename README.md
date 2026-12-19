# CODE ASIA – Next.js frontend

Migration of the original static site (`../index.html`, `../assets`, `../forms`) to Next.js 16 (App Router), React 19, TypeScript (strict) and Tailwind CSS 4, styled after the supplied "Campty" design. The original files are untouched.

## Commands
```bash
npm install
cp .env.example .env.local   # then fill in values (see below)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
npm run lint
```

## Environment variables
| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public origin (no trailing slash). Enables canonical URL, sitemap, robots `Allow`, Open Graph URL and JSON-LD URLs. **While empty the site is `noindex` and robots disallows everything.** Build-time. |
| `FORMS_BACKEND_URL` | Server that runs the original `forms/*.php`. `/forms/*` is proxied there, so the forms post to the same URLs as before. Build-time. |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics ID. Nothing is loaded when empty. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional Search Console token. |

## Layout
- `src/data/` – all business content, copied verbatim from the original HTML. Edit text here.
- `src/components/{layout,sections,ui}` – header, footer, sections, form, tabs, slider.
- `src/lib/seo.ts` – JSON-LD (Organization/LocalBusiness, WebSite, WebPage, Service).
- `src/styles/` – hero artwork and entrance animations. Design tokens are in `src/app/globals.css`.
- `public/assets/img` – the original images, byte-identical.
