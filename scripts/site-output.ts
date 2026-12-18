import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import type { Plugin } from 'vite'
import { profile } from '../src/content/profile.ts'
import { metadataFor, personData, publicPages, sharingImage, siteName } from '../src/content/siteMetadata.ts'

export function resolveSiteOrigin(env: NodeJS.ProcessEnv) {
  if (env.VERCEL_ENV && env.VERCEL_ENV !== 'production') return undefined
  if (env.CF_PAGES_BRANCH && env.CF_PAGES_BRANCH !== 'main') return undefined
  const value = env.SITE_URL ?? (env.VERCEL_ENV === 'production' ? env.VERCEL_PROJECT_PRODUCTION_URL : undefined)
    ?? (env.CF_PAGES_BRANCH === 'main' ? env.CF_PAGES_URL : undefined)
  if (!value) return undefined
  const url = new URL(value.includes('://') ? value : `https://${value}`)
  if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('SITE_URL must be a bare HTTPS origin.')
  }
  return url.origin
}

function escape(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;')
}

export function renderMetadata(path: string, origin?: string) {
  const page = metadataFor(path)
  const title = escape(page.title)
  const description = escape(page.description)
  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${origin && page.indexable ? 'index, follow' : 'noindex, follow'}" />`,
    `<meta property="og:site_name" content="${escape(siteName)}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
  ]
  if (page.path === '/') {
    head.push(`<link rel="preload" as="image" href="${escape(profile.portrait.src)}" fetchpriority="high" />`)
  }
  if (origin) head.push(`<meta name="synapse-origin" content="${escape(origin)}" />`)
  if (origin && page.indexable) {
    const canonical = escape(origin + page.path)
    const image = escape(origin + sharingImage)
    head.push(
      `<link rel="canonical" href="${canonical}" />`,
      `<meta property="og:url" content="${canonical}" />`,
      `<meta property="og:image" content="${image}" />`,
      '<meta property="og:image:alt" content="Synapse · Portfolio of Piyush Madheshiya" />',
      `<meta name="twitter:image" content="${image}" />`,
    )
    if (page.path === '/') head.push(`<script id="synapse-person" type="application/ld+json">${JSON.stringify(personData(origin)).replaceAll('<', '\\u003c')}</script>`)
  }
  return head.join('\n    ')
}

export function siteOutput(): Plugin {
  let output = 'dist'
  return {
    name: 'synapse-static-metadata',
    apply: 'build',
    configResolved(config) {
      output = resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      const origin = resolveSiteOrigin(process.env)
      const file = resolve(output, 'index.html')
      const html = await readFile(file, 'utf8')
      if (!/<title>[^<]*<\/title>/.test(html)) throw new Error('Missing HTML metadata anchor.')
      const routes = publicPages.map(({ path }) => path)
      await Promise.all(routes.map(async (path) => {
        const target = path === '/' ? file : resolve(output, `.${path}.html`)
        await mkdir(dirname(target), { recursive: true })
        await writeFile(target, html.replace(/<title>[^<]*<\/title>/, () => renderMetadata(path, origin)))
      }))
      await writeFile(resolve(output, '404.html'), html.replace(/<title>[^<]*<\/title>/, () => renderMetadata('/404', origin)))
      const urls = origin ? routes.map((path) => `  <url><loc>${escape(origin + path)}</loc></url>`).join('\n') : ''
      await writeFile(resolve(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
      await writeFile(resolve(output, 'robots.txt'), origin
        ? `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`
        : 'User-agent: *\nDisallow: /\n')
    },
  }
}
