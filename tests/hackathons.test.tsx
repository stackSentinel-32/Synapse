import { cleanup, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, expect, it } from 'vitest'
import { App } from '../src/App'

afterEach(cleanup)

it('differentiates a certified result from prototype participation and project work', () => {
  render(<MemoryRouter initialEntries={['/hackathons']}><App /></MemoryRouter>)
  const page = within(screen.getByRole('main'))
  const articles = page.getAllByRole('article')
  expect(articles).toHaveLength(6)
  expect(within(articles[0]).getByText('National Semi-Finalist')).toBeTruthy()
  expect(within(articles[0]).getByText(/25 September 2026/)).toBeTruthy()
  expect(within(articles[0]).getByRole('img', { name: /certificate excerpt/i })).toBeTruthy()
  expect(within(articles[1]).getByText('Round 2 · Prototype phase')).toBeTruthy()
  expect(within(articles[1]).queryByRole('img')).toBeNull()
  expect(within(articles[1]).getByRole('link', { name: 'HawkEye repository' }).getAttribute('href'))
    .toBe('https://github.com/stackSentinel-32/HawkEye-Traffic-Vision')
  expect(within(articles[1]).getByText(/I worked on helmet/)).toBeTruthy()
  expect(within(articles[2]).getByRole('heading', { name: 'Adobe University Hackathon' })).toBeTruthy()
  expect(within(articles[2]).getByText('Participant')).toBeTruthy()
  expect(within(articles[2]).getByText('Certificate of Participation · 9 August 2026')).toBeTruthy()
  expect(within(articles[3]).getByRole('link').getAttribute('href')).toBe('/projects/fragment-fuse')
  expect(within(articles[4]).getByText('3rd out of 40 teams')).toBeTruthy()
  expect(within(articles[5]).getByText('6th out of 45 teams')).toBeTruthy()
  expect(page.queryByText(/Physical Engineering’s Last Exam/)).toBeNull()
})
