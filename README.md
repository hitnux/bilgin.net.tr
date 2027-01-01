# bilgin.net.tr

Bilingual website for Bilgin’s own software, design, and 3D products. The site is built as a static export and deployed to GitHub Pages.

## Stack

- Next.js 16 App Router and TypeScript
- React 19
- Tailwind CSS 4, shadcn/ui (Base UI), and Framer Motion
- Turkish and English content
- Static export: `out/` → GitHub Pages

## Local development

Use Node.js 22 and npm. Install the locked dependencies:

```bash
npm ci
```

Create `.env.local` from `.env.example` if it does not exist, then set:

```env
NEXT_PUBLIC_MAINTENANCE=false
```

Run the development server:

```bash
npm run dev
```

Open <http://localhost:3000>.

## Checks and production build

```bash
npm run lint
npx tsc --noEmit
NEXT_PUBLIC_MAINTENANCE=false npm run build
```

The production build is exported to `out/`. To test the maintenance page locally, build with `NEXT_PUBLIC_MAINTENANCE=true`. Preview the exported site with:

```bash
npx serve out -p 3999
```

`next start` is not the deployment path; this project uses static export.

## Maintenance mode

`NEXT_PUBLIC_MAINTENANCE` is evaluated at build time:

- `false`: render the full site.
- `true`: render the “Coming Soon” page.

The GitHub Pages workflow reads the repository Actions variable `NEXT_PUBLIC_MAINTENANCE` and defaults to `true` when it is unset.

## Routes and content

- Turkish: `/`
- English: `/en`
- Legal and privacy pages: `/legal`, `/privacy` and their `/en/` equivalents
- Product pages: `/projects/<slug>` and `/en/projects/<slug>`

Translations live in `src/lib/i18n.ts`, `src/lib/project-i18n.ts`, and `src/lib/legal-i18n.ts`. Keep user-facing content available in both Turkish and English. Project entries and their static routes are defined through `src/lib/projects.ts` and the project route pages.

## Deployment

Pushing to `main` or manually starting the **Deploy to GitHub Pages** workflow builds the static site with Node.js 22, then deploys the `out/` directory to GitHub Pages. The workflow is defined in `.github/workflows/deploy.yml`.

See `ai-rules.md` for product, design, localization, and code conventions. `AGENTS.md` points AI assistants to those rules.
