import { HackathonsPage } from './pages/HackathonsPage'
import { AboutPage, ContactPage, ResumePage } from './pages/ProfilePages'
import { HomePage } from './pages/HomePage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { Route, Routes } from 'react-router'
import { SiteLayout } from './components/layout/SiteLayout'
import { DetailPage, NotFoundPage, SectionPage } from './pages/PortfolioPages'

export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="projects/:slug" element={<ProjectDetailPage />} />
        <Route path="hackathons" element={<HackathonsPage />} />
        <Route path="research" element={<SectionPage title="Research" />} />
        <Route path="research/:slug" element={<DetailPage title="Research" />} />
        <Route path="blog" element={<SectionPage title="Blog" />} />
        <Route path="blog/:slug" element={<DetailPage title="Blog post" />} />
        <Route path="resume" element={<ResumePage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
