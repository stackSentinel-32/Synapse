# Maintaining SYNAPSE

Update the typed content first, then run `npm test` and `npm run build`. Review the production output with `npm run preview`.

| Change | Where to make it |
| --- | --- |
| Replace the profile photo | Put a small, metadata-free WebP under `public/images/profile/`. Update the source, alt text and intrinsic dimensions in `src/content/profile.ts`. Keep the original private if needed. |
| Add a résumé variant | Export a public-safe PDF with only approved contact details. Verify visible text, links and metadata, place it in `public/resume/`, and add its title, description, path and optional size to `resumeDocuments` in `src/content/profile.ts`. |
| Add a project | Add one entry, a stable slug, a primary domain, optional secondary domains, technologies and an editorial group to `src/content/projects.ts`. The order within each group controls the archive and previous and next links. Add sourced detail sections in `src/content/caseStudies.ts` and document primary evidence in [PROJECT_SOURCES.md](PROJECT_SOURCES.md). |
| Add a project image | Add the approved WebP as `cover`. For an authentic screenshot or figure, add `evidenceImage` with its path, alt text, dimensions and original source. Details use the cover as an illustration when no evidence image is available. |
| Add an event, photo or certificate | Update `src/content/events.ts`. Add optional media under `public/images/hackathons/` only after checking publication permission and visible personal data. Use a descriptive caption and alt text. |
| Add a paper or set its status | Edit `src/content/research.ts`. Use a stable slug and publisher, DOI or arXiv URL. Use `suggested` for unconfirmed reading. Set `to-read`, `reading` or `completed` only with owner confirmation. Add a reading date only if known. |
| Publish a note | Write verified sections and a source in `src/content/articles.ts`; mark it `published` when ready. Keep private manuscripts in the ignored owner folder. Draft entries are omitted from routes and sitemap, but text committed to source is still versioned. |
| Update contact links | Edit `src/content/socials.ts`, which feeds the shared footer and Contact. |

Keep private references in `_owner_inputs/`, outside `public/`. Confirm `git ls-files -- _owner_inputs` is empty before pushing. The build serves all files in `public/`.

## Deploy updates

Push a validated change to production branch `main`. In Vercel use a personal Hobby project, Vite preset, `npm ci`, `npm run build`, and output `dist`. Enable Vercel system environment variables so the build can read the confirmed production hostname. If necessary, set a build-only `SITE_URL` to the confirmed HTTPS origin. The site needs no runtime secrets.

For Cloudflare Pages Free, use the same Git branch, commands, and output directory. Set `SITE_URL` to the production Pages origin if the automatically supplied deployment URL differs. For manual uploads, upload only `dist`. After release, check canonical tags, sitemap, primary routes, nested refreshes, and public asset URLs.
