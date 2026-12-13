# Project progress

## Stage 00 — Foundation complete

- Initialized a static React, TypeScript, and Vite application with a lockfile and strict TypeScript.
- Added the shared layout, accessible primary navigation, all requested placeholder routes, and a custom not-found page.
- Configured Vercel SPA rewrites and documented the Cloudflare Pages alternative.
- Created the requested directory structure. Git will track the currently empty folders when they receive content.
- The accepted foundation is checkpointed at `51be77c` on local `main` and `stage/00-foundation`.

| Check | Result |
| --- | --- |
| `npm ci` | Passed |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed |
| `npm test` | 13 passed |
| `npm run build` | Passed, output in `dist` |

Smoke tests cover rendering, all primary navigation links, project, research, and blog detail routes, and recovery from an unknown URL.

No Stage 00 blockers. Hosted deep-link behavior remains unverified until deployment.

## Stage 01 — Design system and shared layout complete

- Added responsive CSS tokens and shared layout components. Inter and Manrope are self-hosted as Latin WOFF2 subsets with their OFL notices in `public/fonts/`.
- Added the shared wordmark, desktop navigation, keyboard-operable mobile menu, résumé link, and footer with the five primary social links. The existing routes use the new placeholder styling.
- Kept the accepted foundation on local `main` and left the Stage 01 changes uncommitted on `stage/01-design-system` for review.

| Check | Result |
| --- | --- |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed |
| `npm test` | 19 passed, including navigation, mobile behavior, and social links |
| `npm run build` | Passed, output in `dist` |

Chrome production preview checks passed at 360, 390, 768, 1024, 1440, and 1920 px. Checks covered horizontal overflow, footer placement, local font loading, visible keyboard focus, and keyboard operation of the mobile menu. Reduced motion and a nested project refresh also passed. The lowest contrast ratio among the text colors on the two approved surfaces was 5.44:1.

Screenshots are in the ignored `artifacts/stage-01/` directory. The four files are `desktop-1440.png`, `tablet-768.png`, `mobile-390.png`, and `mobile-menu-390.png`.

Preview the build with `npm run preview` at http://localhost:4173. No Stage 01 blockers. Stages 02–09 are pending.
