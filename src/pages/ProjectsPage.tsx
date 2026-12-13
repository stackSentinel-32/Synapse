import { ArrowRight, ArrowUpRight, CodeXml, Cpu, ScanLine, Search, Workflow } from 'lucide-react'
import { Link, useSearchParams } from 'react-router'
import { PageContainer } from '../components/layout/PageContainer'
import { PageHeading } from '../components/ui/PageHeading'
import { domains } from '../content/domains'
import { projects } from '../content/projects'
import type { Project, ProjectDomain } from '../content/projects'
import './projects.css'

const projectDomains = domains.filter((domain) => domain.id !== 'research')
const orderedProjects = [...projects].sort((a, b) => a.order - b.order)

const schematicIcons = {
  'ai-ml': Workflow,
  'bioinformatics-ml': ScanLine,
  software: CodeXml,
  robotics: Cpu,
}

function ProjectCard({ project }: { project: Project }) {
  const { slug, name, description, primaryDomain, additionalDomains, thumbnail, technologies, repository } = project
  const Schematic = primaryDomain ? schematicIcons[primaryDomain] : null
  const labels = [primaryDomain, ...additionalDomains].flatMap((id) => {
    const domain = projectDomains.find((entry) => entry.id === id)
    return domain ? [domain.label] : []
  })

  return (
    <article className="project-card" aria-labelledby={`project-${slug}`}>
      {thumbnail ? (
        <img className="project-thumbnail" src={thumbnail.src} alt={thumbnail.alt} loading="lazy" decoding="async" />
      ) : (
        <div className="project-schematic" data-domain={primaryDomain} aria-hidden="true">
          {Schematic && <Schematic size={36} strokeWidth={1.2} />}
        </div>
      )}
      <div className="project-card-body">
        <p className="project-domain">{labels.join(' · ') || 'Classification pending'}</p>
        <h2 id={`project-${slug}`}>{name}</h2>
        <p className="project-description">{description ?? 'Project details are pending confirmation.'}</p>
        {technologies.length > 0 && (
          <ul className="technology-list" aria-label="Technologies">
            {technologies.slice(0, 4).map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        )}
        <div className="project-card-actions">
          <Link className="text-link" to={`/projects/${slug}`} aria-label={`View project: ${name}`}>
            View Project <ArrowRight size={16} aria-hidden="true" />
          </Link>
          {repository && (
            <a className="text-link project-repository" href={repository} target="_blank" rel="noopener noreferrer" aria-label={`${name} on GitHub`}>
              GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export function ProjectsPage() {
  const [params, setParams] = useSearchParams()
  const filter = projectDomains.find(({ id }) => id === params.get('domain'))?.id
  const query = params.get('q') ?? ''
  const search = query.trim().toLowerCase()

  const visibleProjects = orderedProjects.filter((project) => {
    const inDomain = !filter || project.primaryDomain === filter || project.additionalDomains.includes(filter)
    const matchesQuery = [project.name, project.description ?? '', ...project.technologies]
      .some((value) => value.toLowerCase().includes(search))
    return inDomain && matchesQuery
  })

  function updateFilter(domain?: ProjectDomain) {
    const next = new URLSearchParams(params)
    if (domain) next.set('domain', domain)
    else next.delete('domain')
    setParams(next, { preventScrollReset: true })
  }

  function updateSearch(value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set('q', value)
    else next.delete('q')
    setParams(next, { replace: true, preventScrollReset: true })
  }

  function resetFilters() {
    const next = new URLSearchParams(params)
    next.delete('q')
    next.delete('domain')
    setParams(next, { preventScrollReset: true })
  }

  return (
    <PageContainer className="project-library">
      <PageHeading title="Things I've built.">
        A collection of software, machine learning, computational biology and robotics projects.
      </PageHeading>
      <section className="project-controls" aria-label="Search and filter projects">
        <div className="project-search">
          <label htmlFor="project-search">Search projects</label>
          <div className="project-search-field">
            <Search size={18} aria-hidden="true" />
            <input
              id="project-search"
              type="search"
              placeholder="Name, description or technology"
              value={query}
              onChange={(event) => updateSearch(event.target.value)}
            />
          </div>
        </div>
        <div className="project-filters" role="group" aria-label="Filter by domain">
          <button className="button" type="button" aria-pressed={!filter} onClick={() => updateFilter()}>All</button>
          {projectDomains.map(({ id, label }) => (
            <button key={id} className="button" type="button" aria-pressed={filter === id} onClick={() => updateFilter(id)}>
              {label}
            </button>
          ))}
        </div>
      </section>
      <div className="project-results">
        <p role="status">{visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}</p>
        {(params.has('domain') || params.has('q')) && (
          <button type="button" className="text-link project-reset" onClick={resetFilters}>Clear filters</button>
        )}
      </div>
      {visibleProjects.length ? (
        <div className="project-grid">
          {visibleProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      ) : (
        <div className="project-empty">
          <h2>No matching projects</h2>
          <p>Try a different search or clear the filters to see all projects.</p>
        </div>
      )}
    </PageContainer>
  )
}
