import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, expect, it } from 'vitest'
import { App } from '../src/App'
import { renderMetadata, resolveSiteOrigin } from '../scripts/site-output'
import { metadataFor, publicPages } from '../src/content/siteMetadata'

afterEach(cleanup)

it('sets a route-specific document title and description', () => {
  render(<MemoryRouter initialEntries={['/projects/lifecheck-ai']}><App /></MemoryRouter>)
  expect(document.title).toBe('LifeCheck AI | Synapse')
  expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toContain('groundwater')
})

it('uses confirmed HTTPS origins and refuses invalid canonical configuration', () => {
  expect(resolveSiteOrigin({ VERCEL_ENV: 'production', VERCEL_PROJECT_PRODUCTION_URL: 'example.vercel.app' }))
    .toBe('https://example.vercel.app')
  expect(resolveSiteOrigin({ VERCEL_ENV: 'preview', VERCEL_PROJECT_PRODUCTION_URL: 'example.vercel.app' })).toBeUndefined()
  expect(resolveSiteOrigin({ SITE_URL: 'https://example.org', VERCEL_ENV: 'preview' })).toBeUndefined()
  expect(() => resolveSiteOrigin({ SITE_URL: 'https://example.org/path' })).toThrow()
})

it('renders static sharing metadata, with unknown and draft routes outside the sitemap', () => {
  const head = renderMetadata('/research/voxelmorph', 'https://example.org')
  expect(head).toContain('https://example.org/research/voxelmorph')
  expect(head).toContain('https://example.org/images/synapse-social.png')
  expect(publicPages).toHaveLength(26)
  expect(metadataFor('/blog/draft-entry').indexable).toBe(false)
  expect(renderMetadata('/', 'https://example.org')).toContain('application/ld+json')
  expect(renderMetadata('/')).toContain('rel="preload" as="image"')
  expect(head).not.toContain('rel="preload"')
})


it('keeps error HTML out of the index and restores metadata when returning home', async () => {
  const head = renderMetadata('/blog/draft-entry', 'https://example.org')
  expect(head).toContain('noindex, follow')
  expect(head).not.toContain('rel="canonical"')
  expect(head).not.toContain('og:image')
  const origin = document.createElement('meta')
  origin.name = 'synapse-origin'
  origin.content = 'https://example.org'
  document.head.append(origin)

  try {
    render(<MemoryRouter initialEntries={['/blog/draft-entry']}><App /></MemoryRouter>)
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex, follow')
    await userEvent.click(screen.getByRole('link', { name: 'Piyush. Synapse home' }))
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe('https://example.org/')
    expect(document.querySelector('meta[property="og:image"]')?.getAttribute('content')).toBe('https://example.org/images/synapse-social.png')
    expect(document.querySelector('#synapse-person')).toBeTruthy()
  } finally {
    origin.remove()
    document.querySelectorAll('link[rel="canonical"], meta[property="og:url"], meta[property="og:image"], meta[property="og:image:alt"], meta[name="twitter:image"], #synapse-person')
      .forEach((element) => element.remove())
  }
})
