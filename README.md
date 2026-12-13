# PIYUSH — SYNAPSE

The engineering portfolio of Piyush Madheshiya, an Electronics and Communication Engineering undergraduate at IIITDM Jabalpur. It includes a searchable project archive, case studies, competitions, a research notebook, engineering notes, and a professional summary.

The static frontend uses React, TypeScript, Vite, React Router, Lucide React, and custom CSS. Icons and fonts needed to render the site are served locally.

## Develop and test

Requires Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173). Run `npm run typecheck`, `npm run lint`, and `npm test` for checks. Run `npm run build` to generate `dist`, then `npm run preview` to inspect it at [localhost:4173](http://localhost:4173).

## Maintain content

Edit the typed records in `src/content/`. [Content guide](docs/CONTENT_GUIDE.md) · [Project sources](docs/PROJECT_SOURCES.md) · [Progress](docs/PROGRESS.md)

## Free hosting

The validated production branch is published to the [private GitHub repository](https://github.com/stackSentinel-32/Synapse). Public deployment awaits hosting sign-in.

Use Vercel Hobby with a personal account, Vite preset, and production branch `main`. The [configuration](vercel.json) specifies a clean install, the static build, output and deep-link handling. Cloudflare Pages Free supports the same output with its SPA fallback. The build emits route-specific HTML metadata and a sitemap when given a confirmed production origin. Preview builds suppress indexing. [Vercel Hobby](https://vercel.com/docs/plans/hobby) · [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/)
