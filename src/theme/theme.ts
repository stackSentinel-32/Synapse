import { useCallback, useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

export const THEME_STORAGE_KEY = 'synapse-theme'
export const THEME_COLORS: Record<Theme, string> = {
  light: '#F8F8F3',
  dark: '#111318',
}

const THEME_CHANGE_EVENT = 'synapse-theme-change'
const TRANSITION_DURATION_MS = 240

let transitionTimer: number | undefined

export function parseTheme(value: string | null | undefined): Theme {
  return value === 'dark' ? 'dark' : 'light'
}

export function readStoredTheme(): Theme {
  try {
    return parseTheme(window.localStorage.getItem(THEME_STORAGE_KEY))
  } catch {
    return 'light'
  }
}

export function writeStoredTheme(theme: Theme): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Ignore storage failures when localStorage is unavailable or blocked.
  }
}

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function applyTheme(theme: Theme, options?: { animate?: boolean }): void {
  if (typeof document === 'undefined') return
  const root = document.documentElement

  if (options?.animate && !prefersReducedMotion()) {
    root.dataset.themeTransition = 'true'
    if (transitionTimer !== undefined) {
      window.clearTimeout(transitionTimer)
    }
    transitionTimer = window.setTimeout(() => {
      delete root.dataset.themeTransition
      transitionTimer = undefined
    }, TRANSITION_DURATION_MS)
  } else {
    if (transitionTimer !== undefined) {
      window.clearTimeout(transitionTimer)
      transitionTimer = undefined
    }
    delete root.dataset.themeTransition
  }

  root.dataset.theme = theme

  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (meta) {
    meta.content = THEME_COLORS[theme]
  }
}

function readInitialTheme(): Theme {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.dataset.theme
    if (attr === 'dark' || attr === 'light') {
      return attr
    }
  }
  return readStoredTheme()
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() => {
    const initial = readInitialTheme()
    applyTheme(initial, { animate: false })
    return initial
  })

  useEffect(() => {
    function handleStorage(event: StorageEvent) {
      if (event.key !== null && event.key !== THEME_STORAGE_KEY) return
      const next = event.key === null ? readStoredTheme() : parseTheme(event.newValue)
      applyTheme(next, { animate: true })
      setThemeState(next)
    }

    function handleInternalChange(event: Event) {
      const next = parseTheme((event as CustomEvent<Theme>).detail)
      setThemeState(next)
    }

    window.addEventListener('storage', handleStorage)
    window.addEventListener(THEME_CHANGE_EVENT, handleInternalChange)
    return () => {
      window.removeEventListener('storage', handleStorage)
      window.removeEventListener(THEME_CHANGE_EVENT, handleInternalChange)
    }
  }, [])

  const setTheme = useCallback((next: Theme) => {
    writeStoredTheme(next)
    applyTheme(next, { animate: true })
    setThemeState(next)
    window.dispatchEvent(new CustomEvent<Theme>(THEME_CHANGE_EVENT, { detail: next }))
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }, [theme, setTheme])

  return { theme, setTheme, toggleTheme }
}
