import { FileText, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { PageContainer } from './PageContainer'
import { ThemeToggle } from '../ui/ThemeToggle'

const navigation = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/hackathons', label: 'Hackathons' },
  { to: '/research', label: 'Research' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

export function SiteHeader() {
  const { key } = useLocation()
  const [openAt, setOpenAt] = useState<string | null>(null)
  const menuOpen = openAt === key
  const menuButton = useRef<HTMLButtonElement>(null)

  if (openAt !== null && openAt !== key) {
    setOpenAt(null)
  }

  useEffect(() => {
    if (!menuOpen) return

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenAt(null)
        menuButton.current?.focus()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [menuOpen])

  function closeAfterNavigation(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }

    setOpenAt(null)
    document.getElementById('main-content')?.focus({ preventScroll: true })
  }

  return (
    <header className="site-header">
      <PageContainer className="header-row">
        <Link to="/" className="wordmark" aria-label="Piyush. Synapse home">
          <span className="wordmark-name">Piyush.</span>
          <span className="wordmark-brand">SYNAPSE</span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary">
          <ul className="nav-list">
            {navigation.map(({ to, label }) => (
              <li key={to}>
                <NavLink className="nav-link" to={to} end={to === '/'}>{label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          <NavLink className="button" to="/resume">
            <FileText aria-hidden="true" size={16} />
            Résumé
          </NavLink>
          <ThemeToggle />
          <button
            ref={menuButton}
            type="button"
            className="button menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            onClick={() => setOpenAt(menuOpen ? null : key)}
          >
            {menuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
          </button>
        </div>
      </PageContainer>
      <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile" hidden={!menuOpen}>
        <PageContainer>
          <ul className="nav-list">
            {navigation.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  className="nav-link"
                  to={to}
                  end={to === '/'}
                  onClick={closeAfterNavigation}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </PageContainer>
      </nav>
    </header>
  )
}
