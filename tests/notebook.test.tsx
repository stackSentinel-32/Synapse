import { cleanup, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, expect, it } from 'vitest'
import { App } from '../src/App'
import { visibleArticles } from '../src/content/articles'

afterEach(cleanup)

function open(path: string) {
  render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)
  return within(screen.getByRole('main'))
}

it('separates experiments and suggested papers without inventing completed readings', () => {
  const page = open('/research')
  expect(page.getByRole('heading', { name: 'Research references' })).toBeTruthy()
  expect(page.queryByRole('heading', { name: 'Reading library' })).toBeNull()
  expect(page.getByRole('link', { name: 'lncSignal-AD' }).getAttribute('href')).toBe('/projects/lncsignal-ad')
})

it('shows paper provenance and its suggested reading status', () => {
  const page = open('/research/voxelmorph')
  expect(page.queryByText('Research reference')).toBeNull()
  expect(page.getByRole('link', { name: 'Original paper' }).getAttribute('href')).toBe('https://doi.org/10.1109/TMI.2019.2897538')
  expect(page.queryByRole('heading', { name: 'Reading notes' })).toBeNull()
})

it('renders three public engineering notes', () => {
  expect(open('/blog').getAllByRole('article')).toHaveLength(3)
})

it('shows the note source and article navigation', () => {
  const page = open('/blog/responsive-document-retrieval')
  expect(page.getByRole('heading', { name: 'Measure the part that changed' })).toBeTruthy()
  expect(page.getByRole('link', { name: /MediGuide case study/ }).getAttribute('href')).toBe('/projects/mediguide')
})

it('filters out draft notes', () => {
  expect(visibleArticles([{ status: 'draft', slug: 'draft-entry' }, { status: 'published', slug: 'release-note' }])).toEqual([{ status: 'published', slug: 'release-note' }])
})

it.each([['/research/missing-paper', 'Paper not found'], ['/blog/draft-entry', 'Article not found']])('renders a useful missing state for %s', (path, title) => {
  expect(open(path).getByRole('heading', { name: title })).toBeTruthy()
})
