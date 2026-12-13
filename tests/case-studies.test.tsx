import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it } from 'vitest'
import { App } from '../src/App'

afterEach(cleanup)

function renderArticle(slug: string) {
  render(<MemoryRouter initialEntries={[`/projects/${slug}`]}><App /></MemoryRouter>)
}

describe('Technical case studies', () => {
  it.each([
    ['lifecheck-ai', 'From measurements to regional features'],
    ['nexvanta', 'What BARC optimizes'],
    ['lncsignal-ad', 'Harmonizing incompatible assays'],
    ['retentra', 'From churn scoring to a policy'],
    ['mediguide', 'Retrieval and citations'],
    ['variantscout', 'Evaluation by held-out protein'],
    ['fragment-fuse', 'Validation target'],
    ['deepmedalign', 'What changed between versions'],
    ['fraud-stream', 'Two complementary detectors'],
    ['movie-recommendation', 'Recommend by similarity'],
    ['crop-yield', 'Inputs and evaluation'],
    ['smartsweep', 'Planned integration'],
  ])('renders unique article content at %s', (slug, heading) => {
    renderArticle(slug)

    expect(within(screen.getByRole('article')).getByRole('heading', { name: heading })).toBeTruthy()
  })

  it('links the LifeCheck inventory results to a pinned source and describes the preview', () => {
    renderArticle('lifecheck-ai')

    expect(screen.getByText('108,511')).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Source for Historical samples' }).getAttribute('href'))
      .toBe('https://github.com/stackSentinel-32/LifeCheckAi/blob/42437de32fc506f11889c344de443a06b31e4bf9/README.md')
    const preview = screen.getByRole('img', { name: 'Environmental risk map in LifeCheck AI' })
    expect(preview.getAttribute('loading')).toBe('lazy')
  })

  it('omits empty result headings and provides a system diagram where there is no image', () => {
    renderArticle('movie-recommendation')
    const article = within(screen.getByRole('article'))

    expect(article.queryByRole('heading', { name: 'Reported results' })).toBeNull()
    expect(article.queryByRole('img')).toBeNull()
    expect(article.getByText('System flow')).toBeTruthy()
  })

  it('navigates between projects in archive order', async () => {
    renderArticle('lncsignal-ad')
    const user = userEvent.setup()
    const pagination = within(screen.getByRole('navigation', { name: 'Project pagination' }))

    await user.click(pagination.getByRole('link', { name: 'Next project Retentra' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Retentra' })).toBeTruthy()
    expect(screen.getByRole('link', { name: 'GitHub repository' }).getAttribute('href'))
      .toBe('https://github.com/stackSentinel-32/Retentra')

    await user.click(pagination.getByRole('link', { name: 'Previous project lncSignal-AD' }))
    expect(screen.getByRole('heading', { level: 1, name: 'lncSignal-AD' })).toBeTruthy()
  })

  it('ends navigation at SmartSweep and attributes the report-backed result', () => {
    renderArticle('smartsweep')
    const pagination = within(screen.getByRole('navigation', { name: 'Project pagination' }))

    expect(pagination.getByRole('link', { name: 'Previous project Crop Yield Prediction' })).toBeTruthy()
    expect(pagination.queryByRole('link', { name: /next project/i })).toBeNull()
    expect(screen.getByText('84.8%')).toBeTruthy()
    expect(screen.getByText(/repository and evidence of physical integration remain unavailable/)).toBeTruthy()
  })

  it('shows recovery navigation only for an unknown project slug', () => {
    renderArticle('unknown-project')

    expect(screen.getByRole('heading', { name: 'Project not found' })).toBeTruthy()
    expect(screen.getByRole('link', { name: 'All projects' }).getAttribute('href')).toBe('/projects')
    expect(screen.queryByRole('navigation', { name: 'Project pagination' })).toBeNull()
  })
})
