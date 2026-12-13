import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { PageContainer } from '../components/layout/PageContainer'
import { PageHeading } from '../components/ui/PageHeading'
import { projects } from '../content/projects'
import './projects.css'

export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projects.find((entry) => entry.slug === slug)

  return (
    <PageContainer className="project-detail">
      <Link className="text-link project-back" to="/projects">
        <ArrowLeft size={16} aria-hidden="true" /> All projects
      </Link>
      <PageHeading title={project?.name ?? 'Project not found'}>
        {project ? project.description ?? 'Project details are pending confirmation.' : 'This project is unavailable in the archive.'}
      </PageHeading>
      {project?.statusNote && <p className="project-note">{project.statusNote}</p>}
      {project && project.technologies.length > 0 && (
        <section className="project-stack" aria-labelledby="project-stack-title">
          <h2 id="project-stack-title">Technologies</h2>
          <ul className="technology-list">
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        </section>
      )}
      {(project?.repository || project?.demo) && (
        <div className="project-detail-actions">
          {project.repository && (
            <a className="button button--solid" href={project.repository} target="_blank" rel="noopener noreferrer">
              GitHub repository <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
          {project.demo && (
            <a className="button" href={project.demo} target="_blank" rel="noopener noreferrer">
              Documented demo <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      )}
      {project?.thumbnail && (
        <img className="project-detail-image" src={project.thumbnail.src} alt={project.thumbnail.alt} decoding="async" />
      )}
    </PageContainer>
  )
}
