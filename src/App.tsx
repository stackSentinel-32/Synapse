import { HomePage } from './pages/HomePage'
import { Route, Routes } from 'react-router'
import { SiteLayout } from './components/layout/SiteLayout'
import { DetailPage, NotFoundPage, SectionPage } from './pages/PortfolioPages'

export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<SectionPage title="About" />} />
        <Route path="projects" element={<SectionPage title="Projects" />} />
        <Route path="projects/:slug" element={<DetailPage title="Project" />} />
        <Route path="hackathons" element={<SectionPage title="Hackathons" />} />
        <Route path="research" element={<SectionPage title="Research" />} />
        <Route path="research/:slug" element={<DetailPage title="Research" />} />
        <Route path="blog" element={<SectionPage title="Blog" />} />
        <Route path="blog/:slug" element={<DetailPage title="Blog post" />} />
        <Route path="resume" element={<SectionPage title="Résumé" />} />
        <Route path="contact" element={<SectionPage title="Contact" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
