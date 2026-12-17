import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router'
import { afterEach, describe, expect, it } from 'vitest'
import { App } from '../src/App'

afterEach(cleanup)

const approved = [
  ['lifecheck-ai', 'LifeCheck AI'],
  ['nexvanta', 'Nexvanta'],
  ['lncsignal-ad', 'lncSignal-AD'],
  ['deepmedalign', 'DeepMedAlign'],
  ['variantscout', 'VariantScout'],
  ['mediguide', 'MediGuide'],
  ['retentra', 'Retentra'],
  ['fragment-fuse', 'FragmentFuse'],
  ['fraud-stream', 'FraudStream'],
  ['smartsweep', 'SmartSweep'],
  ['movie-recommendation', 'Movie Search & Recommendation System'],
  ['crop-yield', 'Crop Yield Prediction'],
]

function CurrentUrl() {
  const { pathname, search } = useLocation()
  return <output aria-label="Current URL" role="none">{pathname + search}</output>
}

function renderAt(path = '/projects') {
  render(<MemoryRouter initialEntries={[path]}><App /><CurrentUrl /></MemoryRouter>)
}

function projectNames() {
  return screen.queryAllByRole('article').map((card) => within(card).getByRole('heading').textContent)
}

describe('Project archive', () => {
  it('contains exactly the 12 approved projects in order', () => {
    renderAt()

    expect(projectNames()).toEqual(approved.map(([, name]) => name))
    expect(['Selected engineering and research', 'Additional projects', 'Earlier experiments'].map((name) =>
      within(screen.getByRole('region', { name })).getAllByRole('article').length)).toEqual([6, 4, 2])
    expect(screen.getByRole('status').textContent).toBe('12 projects')
    expect(screen.getAllByRole('link', { name: /^View project:/ }).map((link) => link.getAttribute('href')))
      .toEqual(approved.map(([slug]) => '/projects/' + slug))
  })

  it('shows a named archive cover for each project and lazy-loads the later cards', () => {
    renderAt()

    approved.forEach(([slug, name], index) => {
      const cover = within(screen.getByRole('article', { name })).getByRole('img')
      expect(cover.getAttribute('src')).toBe('/images/projects/covers/' + slug + '.webp')
      expect(cover.getAttribute('alt')).toBeTruthy()
      expect(cover.getAttribute('width')).toBe('1200')
      expect(cover.getAttribute('loading')).toBe(index === 0 ? 'eager' : 'lazy')
    })
  })

  it.each([
    ['AI / ML', 'ai-ml', ['LifeCheck AI', 'DeepMedAlign', 'Retentra', 'FragmentFuse', 'FraudStream', 'Movie Search & Recommendation System', 'Crop Yield Prediction']],
    ['Bioinformatics + ML', 'bioinformatics-ml', ['lncSignal-AD', 'VariantScout']],
    ['Software', 'software', ['Nexvanta', 'MediGuide']],
    ['Robotics', 'robotics', ['SmartSweep']],
  ])('filters %s and writes its domain to the URL', async (label, id, names) => {
    renderAt()
    const filter = screen.getByRole('button', { name: label })

    await userEvent.click(filter)

    expect(projectNames()).toEqual(names)
    expect(screen.getByRole('status').textContent).toBe(names.length === 1 ? '1 project' : names.length + ' projects')
    expect(filter.getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByLabelText('Current URL').textContent).toBe('/projects?domain=' + id)
  })

  it.each([
    ['nExVaNtA', ['Nexvanta']],
    ['OUTDOOR CONDITIONS', ['LifeCheck AI']],
    ['CountVectorizer', ['Movie Search & Recommendation System']],
  ])('matches query %s across approved fields without regard to case', async (query, names) => {
    renderAt()

    await userEvent.type(screen.getByRole('searchbox'), query)

    expect(projectNames()).toEqual(names)
  })

  it('hydrates combined search and filtering from the URL and can reset both', async () => {
    renderAt('/projects?domain=software&q=ai%2Fml')

    expect(projectNames()).toEqual(['Nexvanta', 'MediGuide'])
    expect(screen.getByRole('button', { name: 'Software' }).getAttribute('aria-pressed')).toBe('true')
    expect((screen.getByRole('searchbox') as HTMLInputElement).value).toBe('ai/ml')
    await userEvent.click(screen.getByRole('button', { name: 'Bioinformatics + ML' }))
    expect(projectNames()).toEqual(['lncSignal-AD', 'VariantScout'])
    await userEvent.type(screen.getByRole('searchbox'), ' no matches')
    expect(screen.getByRole('heading', { name: 'No matching projects' })).toBeTruthy()
    expect(screen.getByLabelText('Current URL').textContent).toBe('/projects?domain=bioinformatics-ml&q=ai%2Fml+no+matches')

    await userEvent.click(screen.getByRole('button', { name: 'Clear filters' }))
    expect(projectNames()).toHaveLength(12)
    expect(screen.getByLabelText('Current URL').textContent).toBe('/projects')
  })

  it('falls back to All for an invalid domain', () => {
    renderAt('/projects?domain=research')

    expect(screen.getByRole('button', { name: 'All' }).getAttribute('aria-pressed')).toBe('true')
    expect(projectNames()).toHaveLength(12)
  })

  it('keeps unconfirmed repositories off their cards', () => {
    renderAt()

    for (const name of ['SmartSweep']) {
      expect(within(screen.getByRole('article', { name })).queryByRole('link', { name: /GitHub/ })).toBeNull()
    }
  })
})

describe('Project detail routes', () => {
  it.each(approved)('renders /projects/%s with the approved title', (slug, name) => {
    renderAt('/projects/' + slug)

    expect(screen.getByRole('heading', { level: 1, name })).toBeTruthy()
  })

  it('shows sourced links and technology tags when supplied', () => {
    renderAt('/projects/nexvanta')

    expect(screen.getByRole('link', { name: 'GitHub repository' }).getAttribute('href'))
      .toBe('https://github.com/stackSentinel-32/Nexvanta')
    expect(screen.getByRole('link', { name: 'Live demo' }).getAttribute('href'))
      .toBe('https://stockrescue-production.up.railway.app/')
    expect(screen.getByRole('link', { name: 'Project README and documented demo' }).getAttribute('href'))
      .toBe('https://github.com/stackSentinel-32/Nexvanta/blob/e95d6d0563830d187ce78c285662d1c5c92e0f9e/README.md')
    expect(screen.getByText('SimPy')).toBeTruthy()
  })

  it('shows project limitations and omits unavailable links', () => {
    renderAt('/projects/smartsweep')
    const detail = within(screen.getByRole('main'))

    expect(detail.getByText(/Assembling and testing the full cleaning system were next steps/)).toBeTruthy()
    expect(detail.getAllByRole('link').filter((link) => link.hasAttribute('target'))).toHaveLength(0)
  })

  it('recovers gracefully from an unknown slug', async () => {
    renderAt('/projects/unknown-slug')
    expect(screen.getByRole('heading', { name: 'Project not found' })).toBeTruthy()

    await userEvent.click(screen.getByRole('link', { name: 'All projects' }))
    expect(projectNames()).toHaveLength(12)
  })
})
