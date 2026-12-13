import { BlogArticlePage, BlogPage, PaperPage, ResearchPage } from './pages/NotebookPages'
import { HackathonsPage } from './pages/HackathonsPage'
import { AboutPage, ContactPage, ResumePage } from './pages/ProfilePages'
import { HomePage } from './pages/HomePage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { Route, Routes } from 'react-router'
import { SiteLayout } from './components/layout/SiteLayout'
import { NotFoundPage } from './pages/PortfolioPages'

export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="projects/:slug" element={<ProjectDetailPage />} />
        <Route path="hackathons" element={<HackathonsPage />} />
        <Route path="research" element={<ResearchPage />} />
        <Route path="research/:slug" element={<PaperPage />} />
        <Route path="blog" element={<BlogPage />} />
        <Route path="blog/:slug" element={<BlogArticlePage />} />
        <Route path="resume" element={<ResumePage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
