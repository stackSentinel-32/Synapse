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

## Deployment

SYNAPSE runs on the existing Vercel Hobby project. The production branch is `main`. [Live site](https://piyushmadheshiya.vercel.app/) · [GitHub repository](https://github.com/stackSentinel-32/portfolio.dev)

For updates, run the checks above, push a topic branch, and review its Vercel preview. Merge into `main` when ready, then verify the public deployment. The build emits route-specific HTML, a sitemap, and a custom 404. Vercel previews use noindex. [Content and release guide](docs/CONTENT_GUIDE.md)
