# Project progress

## Stage 00 — Foundation complete

- Initialized a static React, TypeScript, and Vite application with a lockfile and strict TypeScript.
- Added the shared layout, accessible primary navigation, all requested placeholder routes, and a custom not-found page.
- Configured Vercel SPA rewrites and documented the Cloudflare Pages alternative.
- Created the requested directory structure. Git will track the currently empty folders when they receive content.
- Git is on the initial `stage/00-foundation` branch with no commits and no remote. The intended production branch is `main`.

| Check | Result |
| --- | --- |
| `npm ci` | Passed |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed |
| `npm test` | 13 passed |
| `npm run build` | Passed, output in `dist` |

Smoke tests cover rendering, all primary navigation links, project, research, and blog detail routes, and recovery from an unknown URL.

No Stage 00 blockers. Hosted deep-link behavior remains unverified until deployment. Stages 01–09 are pending owner approval.
