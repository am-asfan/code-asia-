# CODE ASIA – Next.js frontend

Migration of the original static site to Next.js 16 (App Router), React 19, TypeScript (strict) and Tailwind CSS 4, styled after the supplied "Campty" design.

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
| `NEXT_PUBLIC_SITE_URL` | Public origin (no trailing slash). Enables canonical URL, sitemap, robots `Allow`, Open Graph URL and JSON-LD URLs. Optional on Vercel, where production falls back to the project's production domain. **Without either, the site is `noindex` and robots disallows everything.** Build-time. |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics ID. Nothing is loaded when empty. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional Search Console token. |

## Deploying to Vercel
1. In Vercel, choose **Add New > Project** and import this GitHub repository.
2. Keep the detected settings: framework Next.js, root directory `./`, default build command.
3. Add the environment variables you need from the table above, then deploy. They are read at build time, so redeploy after changing one.
4. Add your domain under **Settings > Domains**, then redeploy so canonical URLs and the sitemap use it.

The contact form needs no server: it opens WhatsApp with the details filled in, addressed to `contact.whatsApp` in `src/data/home.ts`.

## Layout
- `src/data/` – all business content, copied verbatim from the original HTML. Edit text here.
- `src/components/{layout,sections,ui}` – header, footer, sections, form, tabs, slider.
- `src/lib/seo.ts` – JSON-LD (Organization/LocalBusiness, WebSite, WebPage, Service).
- `src/styles/` – hero artwork and entrance animations. Design tokens are in `src/app/globals.css`.
- `public/assets/img` – the original images, byte-identical.
