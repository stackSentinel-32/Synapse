# PIYUSH — SYNAPSE

Synapse is the personal portfolio of Piyush Madheshiya, an Electronics and Communication Engineering undergraduate at IIITDM Jabalpur. It is a static site built with React, TypeScript, Vite, React Router, Lucide React, and custom CSS. ESLint, Vitest, and React Testing Library support local validation.

## Local setup

Use Node.js 24 and npm. From the repository root, run:

```sh
npm ci
npm run dev
```

Open http://localhost:5173.

| Command | Purpose |
| --- | --- |
| `npm ci` | Install dependencies from the lockfile |
| `npm run dev` | Start the Vite development server |
| `npm run typecheck` | Run strict TypeScript checks |
| `npm run lint` | Run ESLint |
| `npm test` | Run the Vitest smoke suite |
| `npm run build` | Generate the static site in `dist` |
| `npm run preview` | Preview the production build locally |

## Hosting

Vercel Hobby is the primary target. The Vite framework preset, build command, output directory, and SPA rewrite are defined in `vercel.json`. No environment variables are required. [Vercel SPA rewrite guidance](https://vercel.com/kb/guide/why-is-my-deployed-project-giving-404)

Cloudflare Pages is the alternative. Use `npm run build` and publish `dist`. Pages serves the SPA entry point for deep links by default when the output has no top-level `404.html`. [Cloudflare Pages serving behavior](https://developers.cloudflare.com/pages/configuration/serving-pages/)

The intended production branch is `main`. See [the roadmap](docs/ROADMAP.md) and [current progress](docs/PROGRESS.md).
