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
  expect(page.getByText(/August 2026–present · In progress/)).toBeTruthy()
  expect(page.getByRole('link', { name: 'DeepMedAlign' }).getAttribute('href')).toBe('/projects/deepmedalign')
  expect(page.queryByRole('heading', { name: 'Campus involvement' })).toBeNull()
  expect(within(screen.getByRole('contentinfo')).queryByText('Everything is connected.')).toBeNull()
})

it('shows the public résumé with a Drive viewer, direct viewer, and download', () => {
  const page = open('/resume')
  expect(page.getByRole('heading', { name: 'Professional summary' })).toBeTruthy()
  expect(page.getByText(/internships in AI and software engineering/)).toBeTruthy()
  expect(page.getByRole('heading', { name: 'Research experience' })).toBeTruthy()
  const view = page.getByRole('link', { name: 'View AI & Machine Learning Résumé PDF' })
  const drive = page.getByRole('link', { name: 'View AI & Machine Learning Résumé on Google Drive' })
  const download = page.getByRole('link', { name: 'Download AI & Machine Learning Résumé PDF' })
  expect(drive.getAttribute('href')).toBe('https://drive.google.com/file/d/1mjeXacMLRwjW_cmnweTjDWH-sAJdjr1R/view?usp=sharing')
  expect(download.getAttribute('href')).toBe('/resume/piyush-madheshiya-ai-resume.pdf')
  expect(view.getAttribute('href')).toBe(download.getAttribute('href'))
  expect(drive.getAttribute('rel')).toBe('noopener noreferrer')
  expect(download.hasAttribute('download')).toBe(true)
  expect(page.getByRole('link', { name: 'Explore projects' }).getAttribute('href')).toBe('/projects')
})

it('links the public email and coding profiles from Contact', () => {
  const page = open('/contact')
  expect(page.getByRole('link', { name: 'piyushmadheshiyawork@gmail.com' }).getAttribute('href'))
    .toBe('mailto:piyushmadheshiyawork@gmail.com')
  expect(page.getByRole('link', { name: 'Kaggle' }).getAttribute('rel')).toBe('noopener noreferrer')
})
