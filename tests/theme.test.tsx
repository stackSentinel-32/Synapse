import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { act, cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from '../src/App'
import { THEME_COLORS, THEME_STORAGE_KEY, parseTheme } from '../src/theme/theme'

function ensureThemeColorMeta() {
  let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'theme-color'
    meta.content = THEME_COLORS.light
    document.head.append(meta)
  }
  return meta
}

beforeEach(() => {
  window.localStorage.clear()
  delete document.documentElement.dataset.theme
  delete document.documentElement.dataset.themeTransition
  ensureThemeColorMeta().content = THEME_COLORS.light
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function renderAt(path = '/') {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('Theme system', () => {
  it('defaults to light mode on first visit and toggles persistently with click and keyboard', async () => {
    renderAt('/')
    const user = userEvent.setup()

    expect(document.documentElement.dataset.theme).toBe('light')
    const toggle = screen.getByRole('button', { name: 'Switch to dark mode' })
    expect(toggle.getAttribute('title')).toBe('Switch to dark mode')

    await user.click(toggle)
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
    expect(ensureThemeColorMeta().content).toBe(THEME_COLORS.dark)
    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBe(toggle)

    toggle.focus()
    await user.keyboard('{Enter}')
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
    expect(ensureThemeColorMeta().content).toBe(THEME_COLORS.light)
  })

  it('restores dark mode on direct case-study load and keeps it across route navigation', async () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    renderAt('/projects/lifecheck-ai')
    const user = userEvent.setup()

    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeTruthy()

    await user.click(screen.getByRole('link', { name: 'About' }))
    expect(screen.getByRole('heading', { name: 'About me.' })).toBeTruthy()
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('falls back to light mode when stored preference is invalid', () => {
    expect(parseTheme(null)).toBe('light')
    expect(parseTheme('')).toBe('light')
    expect(parseTheme('neon')).toBe('light')
    expect(parseTheme('dark')).toBe('dark')

    window.localStorage.setItem(THEME_STORAGE_KEY, 'invalid-value')
    renderAt('/')
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(screen.getByRole('button', { name: 'Switch to dark mode' })).toBeTruthy()
  })

  it('handles blocked localStorage gracefully without throwing', async () => {
    const getSpy = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError')
    })
    const setSpy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError')
    })

    renderAt('/')
    const user = userEvent.setup()

    expect(document.documentElement.dataset.theme).toBe('light')
    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(getSpy).toHaveBeenCalled()
    expect(setSpy).toHaveBeenCalled()
  })

  it('synchronizes theme changes across browser tabs via storage events', () => {
    renderAt('/')
    expect(document.documentElement.dataset.theme).toBe('light')

    act(() => {
      window.dispatchEvent(new StorageEvent('storage', { key: THEME_STORAGE_KEY, newValue: 'dark' }))
    })
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeTruthy()

    act(() => {
      window.dispatchEvent(new StorageEvent('storage', { key: THEME_STORAGE_KEY, newValue: 'corrupted' }))
    })
    expect(document.documentElement.dataset.theme).toBe('light')
  })

  it('loads the same-origin initialization script in index.html without inline scripts', () => {
    const html = readFileSync(resolve('index.html'), 'utf8')
    const initScript = readFileSync(resolve('public/theme-init.js'), 'utf8')

    expect(html).toContain('<script src="/theme-init.js"></script>')
    expect(html).toContain('<meta name="theme-color" content="#F8F8F3" />')
    expect(html).not.toMatch(/<script(?![^>]*\bsrc=)[^>]*>/i)
    expect(initScript).toContain(THEME_STORAGE_KEY)
    expect(initScript).toContain('#111318')
  })
})
