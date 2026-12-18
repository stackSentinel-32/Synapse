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
    ['About', 'About me.'],
    ['Projects', "Things I've built."],
    ['Hackathons', 'Hackathons and competitions'],
    ['Research', 'Questions worth exploring.'],
    ['Blog', 'Notes from the process.'],
    ['Contact', 'Get in touch.'],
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
    ['/projects/lifecheck-ai', 'LifeCheck AI'],
    ['/research/voxelmorph', 'VoxelMorph: A Learning Framework for Deformable Medical Image Registration'],
    ['/blog/after-a-stockout', 'What happens after a product goes out of stock?'],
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

describe('Shared layout', () => {
  it.each([
    ['/projects/lifecheck-ai', 'Projects'],
    ['/research/voxelmorph', 'Research'],
    ['/blog/after-a-stockout', 'Blog'],
  ])('marks the parent section active at %s', (path, parent) => {
    renderAt(path)
    const navigation = within(screen.getByRole('navigation', { name: 'Primary' }))

    expect(navigation.getByRole('link', { name: parent }).getAttribute('aria-current')).toBe('page')
    expect(navigation.getByRole('link', { name: 'Home' }).hasAttribute('aria-current')).toBe(false)
  })

  it('navigates to the résumé from the header', async () => {
    renderAt('/')
    const user = userEvent.setup()
    const resume = within(screen.getByRole('banner')).getByRole('link', { name: 'Résumé' })

    await user.click(resume)

    expect(screen.getByRole('heading', { name: 'Résumé' })).toBeTruthy()
    expect(resume.getAttribute('aria-current')).toBe('page')
  })

  it('toggles the mobile menu with the keyboard', async () => {
    renderAt('/')
    const user = userEvent.setup()
    const toggle = screen.getByRole('button', { name: 'Open menu' })

    expect(screen.queryByRole('navigation', { name: 'Mobile' })).toBeNull()
    toggle.focus()
    await user.keyboard('{Enter}')
    expect(toggle.getAttribute('aria-expanded')).toBe('true')
    expect(screen.getByRole('navigation', { name: 'Mobile' })).toBeTruthy()

    await user.keyboard('{Enter}')
    expect(toggle.getAttribute('aria-expanded')).toBe('false')
    expect(screen.queryByRole('navigation', { name: 'Mobile' })).toBeNull()
  })

  it('closes the menu on Escape and returns focus to the toggle', async () => {
    renderAt('/')
    const user = userEvent.setup()
    const toggle = screen.getByRole('button', { name: 'Open menu' })
    await user.click(toggle)
    await user.tab()

    expect(document.activeElement).toBe(
      within(screen.getByRole('navigation', { name: 'Mobile' })).getByRole('link', { name: 'Home' }),
    )
    await user.keyboard('{Escape}')

    expect(toggle.getAttribute('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(toggle)
  })

  it('closes the mobile menu and focuses the main content after navigation', async () => {
    renderAt('/projects/lifecheck-ai')
    const user = userEvent.setup()
    const toggle = screen.getByRole('button', { name: 'Open menu' })
    await user.click(toggle)
    const mobile = within(screen.getByRole('navigation', { name: 'Mobile' }))

    expect(mobile.getByRole('link', { name: 'Projects' }).getAttribute('aria-current')).toBe('page')
    await user.click(mobile.getByRole('link', { name: 'Contact' }))

    expect(screen.getByRole('heading', { name: 'Get in touch.' })).toBeTruthy()
    expect(screen.queryByRole('navigation', { name: 'Mobile' })).toBeNull()
    expect(document.activeElement).toBe(screen.getByRole('main'))
  })

  it('links to Contact and the five owner-approved social accounts in the footer', async () => {
    renderAt('/')
    const user = userEvent.setup()
    const footer = within(screen.getByRole('contentinfo'))
    const social = within(footer.getByRole('list', { name: 'Social links' }))
    const destinations = [
      ['GitHub', 'https://github.com/stackSentinel-32'],
      ['LinkedIn', 'https://www.linkedin.com/in/piyush-madheshiya-62aa78340/'],
      ['Gmail', 'mailto:piyushmadheshiyawork@gmail.com'],
      ['X / Twitter', 'https://x.com/Piyushsm08'],
      ['Instagram', 'https://www.instagram.com/piyushms.32'],
    ]

    expect(social.getAllByRole('link')).toHaveLength(destinations.length)
    for (const [name, href] of destinations) {
      const link = social.getByRole('link', { name })
      expect(link.getAttribute('href')).toBe(href)
      if (href.startsWith('https:')) {
        expect(link.getAttribute('target')).toBe('_blank')
        expect(link.getAttribute('rel')).toBe('noopener noreferrer')
      }
    }

    await user.click(footer.getByRole('link', { name: 'Contact' }))
    expect(screen.getByRole('heading', { name: 'Get in touch.' })).toBeTruthy()
  })
})
