import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router'
import { afterEach, describe, expect, it } from 'vitest'
import { App } from '../src/App'

afterEach(cleanup)

function LocationProbe() {
  const { pathname, search } = useLocation()
  return <output aria-label="Current route">{pathname + search}</output>
}

function renderHome() {
  render(<MemoryRouter><App /><LocationProbe /></MemoryRouter>)
}

function domainLinks() {
  return within(screen.getByRole('navigation', { name: 'Technical domains' }))
}

describe('Homepage', () => {
  it('renders the introduction and neutral portrait placeholder', () => {
    renderHome()

    expect(screen.getByRole('heading', { level: 1, name: 'Piyush Madheshiya' })).toBeTruthy()
    expect(screen.getByText(/ECE undergraduate.*IIITDM Jabalpur/)).toBeTruthy()
    expect(screen.getByRole('img', { name: 'Portrait placeholder' })).toBeTruthy()
    expect(domainLinks().getAllByRole('link')).toHaveLength(5)
  })

  it.each([
    ['AI / ML', '/projects?domain=ai-ml'],
    ['Bioinformatics + ML', '/projects?domain=bioinformatics-ml'],
    ['Software', '/projects?domain=software'],
    ['Robotics', '/projects?domain=robotics'],
    ['Research', '/research'],
  ])('navigates from the %s branch without losing the destination query', async (name, destination) => {
    renderHome()
    const link = domainLinks().getByRole('link', { name })

    expect(link.getAttribute('href')).toBe(destination)
    await userEvent.click(link)
    expect(screen.getByLabelText('Current route').textContent).toBe(destination)
  })

  it.each([
    ['Explore Projects', '/projects'],
    ['About Me', '/about'],
  ])('navigates from the %s call to action', async (name, destination) => {
    renderHome()

    await userEvent.click(screen.getByRole('link', { name }))
    expect(screen.getByLabelText('Current route').textContent).toBe(destination)
  })

  it('lets keyboard users reach and activate a neuron branch', async () => {
    renderHome()
    const user = userEvent.setup()
    screen.getByRole('link', { name: 'About Me' }).focus()

    await user.tab()
    expect(document.activeElement).toBe(domainLinks().getByRole('link', { name: 'AI / ML' }))
    await user.tab()
    expect(document.activeElement).toBe(domainLinks().getByRole('link', { name: 'Bioinformatics + ML' }))
    await user.keyboard('{Enter}')
    expect(screen.getByLabelText('Current route').textContent).toBe('/projects?domain=bioinformatics-ml')
  })
})
