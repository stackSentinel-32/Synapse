import { NavLink, Outlet } from 'react-router'

const navigation = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/hackathons', label: 'Hackathons' },
  { to: '/research', label: 'Research' },
  { to: '/blog', label: 'Blog' },
  { to: '/resume', label: 'Résumé' },
  { to: '/contact', label: 'Contact' },
]

export function SiteLayout() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header>
        <p>PIYUSH — SYNAPSE</p>
        <nav aria-label="Primary">
          <ul>
            {navigation.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} end={to === '/'}>{label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <footer>
        <a href="https://github.com/stackSentinel-32">GitHub</a>
      </footer>
    </>
  )
}
