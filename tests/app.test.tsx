import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it } from 'vitest'
import { App } from '../src/App'

afterEach(cleanup)

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('Portfolio routing', () => {
  it('renders the home page and shared landmarks', () => {
    renderAt('/')
    const main = screen.getByRole('main')

    expect(within(main).getByRole('heading', { name: 'Piyush Madheshiya' })).toBeTruthy()
    expect(screen.getByRole('banner')).toBeTruthy()
    expect(screen.getByRole('contentinfo')).toBeTruthy()
  })

  it.each([
    ['Home', 'Piyush Madheshiya'],
    ['About', 'About'],
    ['Projects', 'Projects'],
    ['Hackathons', 'Hackathons'],
    ['Research', 'Research'],
    ['Blog', 'Blog'],
    ['Résumé', 'Résumé'],
    ['Contact', 'Contact'],
  ])('navigates to %s from the primary navigation', async (label, heading) => {
    renderAt('/missing')
    const user = userEvent.setup()
    const nav = screen.getByRole('navigation', { name: 'Primary' })
    const link = within(nav).getByRole('link', { name: label })

    await user.click(link)

    expect(screen.getByRole('heading', { name: heading })).toBeTruthy()
    expect(link.getAttribute('aria-current')).toBe('page')
  })

  it.each([
    ['/projects/sample-project', 'Project: sample-project'],
    ['/research/sample-note', 'Research: sample-note'],
    ['/blog/sample-post', 'Blog post: sample-post'],
  ])('resolves %s', (path, heading) => {
    renderAt(path)

    expect(screen.getByRole('heading', { name: heading })).toBeTruthy()
  })

  it('shows the not-found page for an unknown route', async () => {
    renderAt('/unknown/nested/path')
    const user = userEvent.setup()

    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeTruthy()
    await user.click(screen.getByRole('link', { name: 'Return home' }))
    expect(screen.getByRole('heading', { name: 'Piyush Madheshiya' })).toBeTruthy()
  })
})
