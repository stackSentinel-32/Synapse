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
    expect(preview.getAttribute('src')).toBe('/images/projects/lifecheck-ai.webp')
    expect(screen.getByText('Project evidence.')).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Live demo' }).getAttribute('href'))
      .toBe('https://life-check-ai.vercel.app/water')
  })

  it('shows a labeled cover where there is no evidence image and omits empty results', () => {
    renderArticle('movie-recommendation')
    const article = within(screen.getByRole('article'))

    expect(article.queryByRole('heading', { name: 'Results' })).toBeNull()
    expect(article.getByRole('img').getAttribute('src')).toBe('/images/projects/covers/movie-recommendation.webp')
    expect(article.getByText('Conceptual illustration.')).toBeTruthy()
    expect(article.getByText('The Streamlit demo is asleep.')).toBeTruthy()
    expect(article.queryByRole('link', { name: 'Live demo' })).toBeNull()
    expect(article.getByText('System flow')).toBeTruthy()
  })

  it('navigates between projects in archive order', async () => {
    renderArticle('mediguide')
    const user = userEvent.setup()
    const pagination = within(screen.getByRole('navigation', { name: 'Project pagination' }))

    await user.click(pagination.getByRole('link', { name: 'Next project Retentra' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Retentra' })).toBeTruthy()
    expect(screen.getByRole('link', { name: 'GitHub repository' }).getAttribute('href'))
      .toBe('https://github.com/stackSentinel-32/Retentra')

    await user.click(pagination.getByRole('link', { name: 'Previous project MediGuide' }))
    expect(screen.getByRole('heading', { level: 1, name: 'MediGuide' })).toBeTruthy()
  })

  it('links SmartSweep to the earlier experiments and attributes the report-backed result', () => {
    renderArticle('smartsweep')
    const pagination = within(screen.getByRole('navigation', { name: 'Project pagination' }))

    expect(pagination.getByRole('link', { name: 'Previous project FraudStream' })).toBeTruthy()
    expect(pagination.getByRole('link', { name: 'Next project Movie Search & Recommendation System' })).toBeTruthy()
    expect(screen.getByText('84.8%')).toBeTruthy()
    expect(screen.getByText(/Assembling and testing the full cleaning system were next steps/)).toBeTruthy()
  })

  it('shows recovery navigation only for an unknown project slug', () => {
    renderArticle('unknown-project')

    expect(screen.getByRole('heading', { name: 'Project not found' })).toBeTruthy()
    expect(screen.getByRole('link', { name: 'All projects' }).getAttribute('href')).toBe('/projects')
    expect(screen.queryByRole('navigation', { name: 'Project pagination' })).toBeNull()
  })
})
