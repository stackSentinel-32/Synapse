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

## Stage 02 — Homepage and interactive neuron complete

- Used the approved homepage reference kept in the local workspace for the two-column composition, asymmetrical portrait frame, sage palette, and branching illustration. The shared header and footer are retained.
- Added an editorial introduction and a neutral monogram portrait placeholder. The portrait source, education, and interests are centralized in `src/content/profile.ts`.
- Built the neuron from hand-drawn SVG paths. Five real links highlight their corresponding branches and endpoints on hover or keyboard focus. Domain identifiers and destinations are centralized in `src/content/domains.ts` for reuse. The project links preserve their filter queries.
- Stage 01 was approved and fast-forwarded into local `main` at `4e7e325`. Stage 02 changes are available for review on `stage/02-homepage-neuron`.

| Check | Result |
| --- | --- |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed |
| `npm test` | 28 passed, including all 19 existing tests |
| `npm run build` | Passed, output in `dist` |

Chrome production preview checks passed at 360, 390, 768, 1024, 1440, and 1920 px. All five labels fit without overlap or horizontal scrolling. All five links passed touch and pointer activation checks. Keyboard focus, branch highlighting, keyboard activation, and reduced-motion behavior passed. Chrome reported no console or resource errors.

Six screenshots are saved under the Git-ignored `artifacts/stage-02/` directory. Preview locally with `npm run preview` at http://localhost:4173.

No Stage 02 blockers. The neutral placeholder remains until a separate portrait is approved. The Projects destination still contains the existing placeholder. Stages 03–09 are pending.

## Stage 03 — Project library complete

- Local `main` now contains approved Stage 02 at `a5fc828`. Stage 03 is available for review on `stage/03-project-library`.
- The archive contains the 12 approved projects in order. Search matches names, descriptions and technologies. Search and domain filters share the URL. The existing neuron link destinations open the archive with the matching filter selected.
- All 12 detail routes render from the same typed content. The archive uses four previews from the project repositories and simple schematics where there is no suitable preview.

### Source review

Checked the current individual READMEs for the ten confirmed repositories and recorded the repository URLs and preview paths in `src/content/projects.ts`. The LifeCheck AI entry uses the current groundwater, air quality and outdoor risk scope. The lncSignal-AD technology list was also checked against its dependency manifest. [LifeCheck AI README](https://github.com/stackSentinel-32/LifeCheckAi#readme) · [lncSignal-AD requirements](https://github.com/stackSentinel-32/lncRNA-Alzheimers-Biomarkers/blob/main/requirements.txt)

Retentra appears in All only. Its public README was reachable, and its portfolio classification, technical details, and link are pending owner confirmation. SmartSweep uses the owner's Semester 5 report summary and distinguishes completed work from Semester 6 plans. Its repository URL is pending. Nexvanta's demo URL is documented in its README. Demo uptime was outside this check. [Nexvanta README](https://github.com/stackSentinel-32/Nexvanta#readme)

### Validation

| Check | Result |
| --- | --- |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed |
| `npm test` | 54 passed, including all 28 existing scenarios |
| `npm run build` | Passed, output in `dist` |

Chrome checked the production preview at 360, 390, 768, and 1440 px with no horizontal overflow or console errors. Mobile touch filtering, neuron routing, direct refresh, browser history, combined search and filtering, reset, and the detail route passed. Five screenshots are saved under the Git-ignored `artifacts/stage-03/` directory.

No Stage 03 blockers. Full case studies are pending Stage 04.

## Stage 04 — Technical case studies complete

- Added one editorial template for all 12 routes with optional evidence notes, findings, source links, figures and previous/next navigation. The existing archive order, filters, homepage and neuron are preserved.
- Completed 11 repository-backed articles, including Retentra at the previously supplied URL. SmartSweep is available as a limited case study from the owner's Semester 5 summary. Its full report and repository remain pending.
- Recorded all 11 pinned revisions, source paths, metrics and evidence limits in [PROJECT_SOURCES.md](PROJECT_SOURCES.md). Retentra's archive classification remains pending. Nexvanta's documented demo was unreachable during the check and is referenced through its README.

| Check | Result |
| --- | --- |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed |
| `npm test` | 71 passed |
| `npm run build` | Passed, output in `dist` |

Chrome verified all 12 desktop articles at 1440 px and four representative articles at 390 px, including long and short content. Direct refresh, keyboard pagination, unknown routes, image descriptions and internal navigation passed with zero console errors or horizontal overflow. The 16 screenshots are under the Git-ignored `artifacts/stage-04/` directory.

Approved Stage 03 is on local `main` at `fa4e15b`. Stage 04 is available on `stage/04-project-case-studies` for review. Stages 05–09 are pending.

## Stage 05 — Personal profile

Integrated the owner's portrait as a compact metadata-free WebP. Added About, a print-friendly résumé summary, and Contact with public email and profiles. Five résumé originals were preserved privately because they include contact details outside the approved public set. No originals appear in the build.

TypeScript and 32 focused tests passed. Chrome checked the portrait and profile pages at 390 and 1440 px without overflow or console errors.

## Stage 06 — Competitions and achievements

Published three competition entries. The official Flipkart GRiD 8.0 certificate supports National Semi-Finalist on 25 September 2026. The public excerpt excludes the signature area. GridLock evidence supports Round 2 prototype participation, and FragmentFuse is documented as an Amazon ML Challenge project without a rank.

Twenty focused tests and a production build passed. Chrome verified the certificate excerpt and mobile layout.

## Stage 07 — Research notebook and engineering notes

Added research summaries linked to three existing case studies, three separately labeled reading suggestions with original sources, and three source-backed engineering notes. No personal reading history was inferred. Unknown entries and drafts are excluded from public routes.

TypeScript, 35 focused tests, and the production build passed. Chrome verified the notebook, paper, blog and article layouts at 390 px.

## Stage 08 — Release quality gate passed

- Retentra is classified as AI / ML from the pinned churn-model repository. The SmartSweep case study uses the supplied report's Table 7 and software architecture, with no private report or records published.
- Added route-specific build metadata, structured profile data, sitemap, robots rules, and a branded preview. An explicit production origin or provider-provided production origin enables indexing.
- Clean install, TypeScript, ESLint, all 86 tests, and the production build passed. npm reported zero dependency vulnerabilities.
- Chrome covered all 26 public routes plus the not-found route and representative layouts at 320, 360, 390, 768, 1024, 1280, 1440 and 1920 px. The visual review included every case study. Neuron destinations, filtering, search, browser history, direct refresh, and the mobile menu passed. Axe reported no violations under the selected WCAG tags on ten sampled views.
- Local Lighthouse mobile lab run with a test production origin scored 100 in Performance, Accessibility, Best Practices and SEO. LCP was 0.76 s, CLS 0.0005, and homepage transfer 239 KB. The production JavaScript is about 109 KB gzip. These are local measurements.
- Final screenshots and the Lighthouse report are under the ignored artifacts/final directory. The privacy scan confirmed that raw owner files, original résumés, and the design reference are outside the build.

## Stage 09 — Release prepared

The static release is configured for Vercel Hobby with Cloudflare Pages Free as a fallback. Use a personal account, main, npm ci, npm run build, and dist. Preview builds use noindex. The production hostname was subsequently confirmed as [piyush-synapse.vercel.app](https://piyush-synapse.vercel.app/).

Publication uses a clean copy of the validated history that excludes the local design-reference image and uses the GitHub no-reply identity. The original workspace history and the original design file are retained locally.

The history prepared for publication was pushed to GitHub. The repository is now [stackSentinel-32/portfolio.dev](https://github.com/stackSentinel-32/portfolio.dev) and connected to the existing Vercel project.

## Public résumé update

Added the owner-supplied AI and machine learning résumé as a public PDF with approved contact details and certificate-backed Flipkart wording. The original remains private. The Résumé page leads with an open-to-work message and view and download links. TypeScript, ESLint, 86 tests and the production build passed.

The résumé viewer uses the owner's Google Drive link. The direct PDF download remains available. Profile tests, TypeScript and the production build passed.

The public resume now labels the Google Drive viewer separately from the direct PDF viewer and download. Restored the supplied public profile and demo hyperlinks inside the hosted PDF. Profile tests, type checking, lint and build passed.

## Project cover refinement — ready for owner review

- Reviewed all 12 supplied covers. The archive uses nine optimized WebP covers in 2:1 frames with intrinsic dimensions, descriptive alt text, and lazy loading after the first card. The nine approved originals total 11.47 MB and the WebPs total 0.49 MB, all at 1200 px wide. The originals are stored in the ignored owner-input directory.
- Removed Retentra's incorrect 0.89 AUC and illustrated results strip. The case study still records a frozen-holdout ROC-AUC of 0.6482 and a top-6% policy with financial projections. Removed unverified counts from lncSignal-AD, a fabricated yield result and unsupported soil input from Crop Yield Prediction, and clinical guidance wording from MediGuide.
- Withheld the supplied LifeCheck AI, DeepMedAlign and VariantScout images due to inaccurate groundwater forecasting claims, unverified medical registration outputs, and unsupported protein modeling claims and results, respectively. LifeCheck AI and DeepMedAlign use their existing verified images. VariantScout is text-only. Case-study media and homepage files are unchanged.
- Chrome checked all 12 cards at 360, 390, 768, 1024, 1440 and 1920 px for image mapping, loads, fit, row alignment and horizontal overflow. Desktop and mobile screenshots were visually reviewed. Search, domain filtering, all 12 detail pages, the four original figures and five homepage neuron destinations passed with no console errors. TypeScript, ESLint, all 86 tests and the production build passed.
- Full desktop and mobile screenshots are in the ignored artifacts/project-cover-final directory. The changes are local on refinement/project-covers pending owner review.


### Final three cover corrections

- All 12 cards now have distinct covers. The nine reviewed WebPs, the card layout and case-study figures are preserved. The complete cover set is 676 KB.
- LifeCheck AI and VariantScout use labeled workflow schematics grounded in the verified project sources. No verified VariantScout structure or ranking screenshot was found. DeepMedAlign uses four panels from one original VoxelMorph v2 figure, including the moving CT. The crop omits the subject code and metadata and carries SynthRAD2023 attribution and its CC BY-NC 4.0 license.
- Chrome loaded all 12 covers at 360, 390, 768, 1024, 1440 and 1920 px without horizontal overflow, distortion or console errors. Desktop and mobile captures were visually reviewed. Search, filters, all 12 detail routes, original case-study figures and homepage neuron links passed. TypeScript, ESLint, all 87 tests and the production build passed.
- The current Synapse main commit has a successful Vercel status for the existing piyush-synapse project. The preferred repository name returned 404 with available GitHub access. No remote, repository or deployment settings changed. Updated screenshots are under the ignored artifacts/project-cover-final directory.

## Instagram profile update

Updated the shared Instagram link to the owner-provided @piyushms.32. TypeScript, ESLint, all 87 tests and the production build passed for the cover and profile release.

## About, footer and hackathon updates

Removed Campus involvement from About and the shared footer tagline. Added Adobe University Hackathon participation from the certificate dated 9 August 2026 and clarified Flipkart GridLock 2.0 Round 2 prototype participation. The source attachments stay private. All 87 tests, TypeScript, ESLint and the production build passed.


## Stage 10 — Content authenticity and résumé alignment

- Rewrote the Home and About introductions, project summaries, and public notebook and competition copy. Project pages now describe the work before showing results and place the main scope notes after those results. Added owner-supplied roles and contributions for five projects, with dates where supported.
- The LifeCheck AI page describes the current regional groundwater features and the earlier environmental monitoring scope. The historical Random Forest implementation handled water quality. The 34+ CPCB and linear 48-hour AQI résumé claims need supporting evidence. The linked résumé PDFs were left intact.
- Added DeepMedAlign as team research on About and the résumé summary with the October 2025–July 2026 dates from the supplied résumés. GCI World is an in-progress online course. Updated the skills groups and added selected competition results, verified peak coding ratings, and the NPTEL certificate. Robotics placements come from the owner’s notes and résumés.
- TypeScript, ESLint, all 87 tests, and the production build passed. Chrome checked 11 routes at 390 px and 1440 px, confirmed the 12 covers and five neuron links, and produced ten screenshots in the ignored artifacts/stage-10 folder. No horizontal overflow or console errors were observed.
- Corrected the local origin URL to stackSentinel-32/portfolio.dev and based refinement/10-content-authenticity on the owner's existing README update. Open content questions are in the ignored owner-input folder. Stage 10 is ready for local review.


## Stage 11 — Project archive and case-study presentation

- Grouped the 12 projects into selected work, additional projects, and earlier experiments. The shared editorial order drives previous and next links. Primary-focus filters return 7 AI / ML, 2 software, 2 bioinformatics, and 1 robotics project. Search includes secondary domains and technologies.
- Preserved all approved archive covers and used neutral letterboxing. Each detail page has one labeled image. Four authentic evidence images were converted to lossless WebP at their original dimensions, reducing their combined size from 1,253,251 to 527,460 bytes. The other eight use the approved covers as conceptual illustrations.
- Checked the public demos in Chrome on 17 December 2026. LifeCheck AI's groundwater dashboard loaded regional readings and forecasts after a slow start. Nexvanta's Inventory Intelligence view loaded its 100-SKU ledger. These two pages have Live demo links. FraudStream's EC2 dashboard reached Streamlit but failed while displaying fraud metrics. The VariantScout, movie recommendation, and crop yield Streamlit apps were asleep. MediGuide documents a local walkthrough.
- Chrome verified the archive and all 12 case studies at 390 and 1440 px, including image loading, primary filters, combined search, browser history, neuron links, detail refresh, pagination, and the Live demo targets. TypeScript, ESLint, all 87 tests, and the production build passed. Screenshots are in the ignored artifacts/stage-11 folder.
- Stage 10 is on local main. Stage 11 remains on refinement/11-project-presentation for owner review.


## Stage 12 — Personalization and usability

- Local main and the Stage 12 branch started at the accepted Stage 11 commit, fbe3bb6. Stage 12 is ready for review on refinement/12-personalization-usability.
- The Hackathons page distinguishes the certified GRiD 8.0 national semifinal from GridLock 2.0 Round 2. The GridLock entry follows the owner's HawkEye notes for the project and the event email for the verified round. Added FragmentFuse contribution details and the two robotics placements from the owner’s notes and résumés. Event photos, the remaining certificates, and official robotics result records were unavailable.
- Research summaries now lead with the question and methods, then give the limitations. The paper list is labeled Research references. The papers file and confirmed reading notes were unavailable. Expanded the three existing technical articles without adding publication dates.
- Added Contact to desktop navigation and switched the header Résumé control to a document icon. The résumé opens and downloads the hosted PDF. The Drive copy remains a secondary link. Contact includes Copy email with spoken status and a selected address for manual copying when clipboard access is blocked.
- TypeScript, ESLint, all 90 tests, and the production build passed. Chrome checked header layout at 360, 390, 896, 897, 1024, and 1440 px, opened the PDF and downloaded a byte-identical copy, exercised both clipboard paths, and checked the mobile menu, six event entries, research and blog routes, draft visibility, and all 12 project routes. Desktop and mobile screenshots are in the ignored artifacts/stage-12 folder.


## Stage 13 — Production audit

- Verified the production hostname and the GitHub repository identity. The deployment uses the existing Vercel project connected to main. [Live site](https://piyush-synapse.vercel.app/) · [Repository](https://github.com/stackSentinel-32/portfolio.dev)
- Audited initial HTML for 26 public routes. Published pages carry production canonicals and sharing metadata. The home page includes Person structured data and preloads its portrait. The custom 404 supplies noindex metadata for missing URLs. Preview builds emit noindex metadata and an empty sitemap.
- Checked the hosted résumé against the approved public copy and removed the separate legacy Drive link because it exposed additional contact details. Checked image metadata, release files, attribution, and the ignored owner-input directory. npm reported zero production dependency vulnerabilities.
- A clean install, TypeScript, ESLint, all 91 tests, and the production build passed. Chrome checked responsive layout between 320 and 1920 px, all 12 case studies, mobile navigation, filters, direct refreshes, the PDF, clipboard behavior, and unpublished routes. The axe scan found zero WCAG 2.0 and 2.1 A/AA violations on 11 sampled pages. Reports and screenshots are in the ignored artifacts/stage-13 directory.
- The final local mobile Lighthouse run scored 100 in Performance, Accessibility, Best Practices, and SEO. It measured 1.52 s LCP, 0.0005 CLS, and 243 KB of transfer. The earlier baseline measured 0.76 s LCP, 0.0005 CLS, and 239 KB. Both Stage 13 runs are saved with the screenshots.


## Feature: Dark mode & updated résumé (`feature/dark-mode`)

- Wired the owner-supplied `public/resume/piyush_ai_resume.pdf` (157,833 bytes) into `src/content/profile.ts` and `tests/profile.test.tsx`; verified `/resume` renders clickable `View résumé` and `Download PDF` links serving HTTP 200 `application/pdf`.
- Implemented a semantic dual-theme design system (`src/styles/tokens.css`, `base.css`, `homepage.css`, `editorial.css`, `projects.css`, `project-article.css`, `OrganicNeuron.tsx`, `SocialLinks.tsx`) preserving the approved light mode while introducing a refined dark theme (`#111318` / `#15181E` / `#1A1D24`, soft lavender-blue `#A6B4F5` accents, zero green or neon in dark mode, clean white print styles).
- Added a CSP-safe same-origin initialization script (`public/theme-init.js` loaded synchronously in `index.html`), persistent `localStorage` storage (`synapse-theme`) with validation and blocked-storage fallback, cross-tab `storage` synchronization, and an icon-only `ThemeToggle` (`Moon`/`Sun`) in `SiteHeader` with 44px touch targets and non-initial 200ms transitions respecting `prefers-reduced-motion`.
- Validation: `tsc --noEmit`, `eslint .`, all 97 tests (9 files, including 6 new theme regression tests in `tests/theme.test.tsx`), and production `vite build` (including route HTML, `404.html`, `sitemap.xml`, and `robots.txt`) passed.
- Headless Chrome verified all 8 viewports (`360–1920 px`) in both themes with zero overflow or header collisions, all 29 routes (including all 12 case studies and 404) with zero console errors, zero failed requests, zero WCAG 2.2 AA contrast violations, real multi-tab sync, keyboard operation, reduced-motion, and blocked/invalid storage fallbacks. Screenshots are saved in the ignored `artifacts/dark-mode/` directory.
- Renamed the Vercel project to `piyushmadheshiya`, attached and verified `https://piyushmadheshiya.vercel.app/`, set production `SITE_URL=https://piyushmadheshiya.vercel.app`, and updated repository documentation references.
