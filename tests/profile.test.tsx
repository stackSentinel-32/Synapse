import { cleanup, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, expect, it } from 'vitest'
import { App } from '../src/App'

afterEach(cleanup)

function open(path: string) {
  render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)
  return within(screen.getByRole('main'))
}

it('shows the owner portrait on the homepage', () => {
  const page = open('/')
  expect(page.getByRole('img', { name: 'Portrait of Piyush Madheshiya' }).getAttribute('src'))
    .toBe('/images/profile/piyush-madheshiya.webp')
})

it('shows the verified profile and describes GCI World as an online course', () => {
  const page = open('/about')
  expect(page.getByText(/2024–2028/)).toBeTruthy()
  expect(page.getByText(/online data science course/i)).toBeTruthy()
  expect(page.getByText(/HackByte MLH Event Lead/)).toBeTruthy()
})

it('shows a public résumé summary with no download for a withheld original', () => {
  const page = open('/resume')
  expect(page.getByRole('heading', { name: 'Professional summary' })).toBeTruthy()
  expect(page.queryByRole('link', { name: /download|view pdf/i })).toBeNull()
  expect(page.getByRole('link', { name: 'Explore projects' }).getAttribute('href')).toBe('/projects')
})

it('links the public email and coding profiles from Contact', () => {
  const page = open('/contact')
  expect(page.getByRole('link', { name: 'piyushmadheshiyawork@gmail.com' }).getAttribute('href'))
    .toBe('mailto:piyushmadheshiyawork@gmail.com')
  expect(page.getByRole('link', { name: 'Kaggle' }).getAttribute('rel')).toBe('noopener noreferrer')
})
