import { ArrowRight, ArrowUpRight, Search } from 'lucide-react'
import { Link, useSearchParams } from 'react-router'
import { PageContainer } from '../components/layout/PageContainer'
import { PageHeading } from '../components/ui/PageHeading'
import { domains } from '../content/domains'
import { projectGroups, projects } from '../content/projects'
import type { Project, ProjectDomain } from '../content/projects'
import './projects.css'

const projectDomains = domains.filter((domain) => domain.id !== 'research')
const domainLabels = new Map(projectDomains.map(({ id, label }) => [id, label]))

function normalizeSearch(value: string) {
  return value.trim().toLowerCase().replace(/\s*\/\s*/g, '/')
}

function findDomainLabel(id: ProjectDomain | undefined) {
  return id ? domainLabels.get(id) : undefined
}

function ProjectCard({ project, eager, grouped }: { project: Project; eager: boolean; grouped: boolean }) {
  const { slug, name, description, primaryDomain, additionalDomains, technologies, repository } = project
  const media = project.cover ?? project.evidenceImage
  const label = findDomainLabel(primaryDomain)
  const secondary = additionalDomains.map(findDomainLabel).filter(Boolean).join(' · ')
  const Title = grouped ? 'h3' : 'h2'

  return (
    <article className="project-card" aria-labelledby={`project-${slug}`}>
      {media && (
        <div className="project-card-media">
          <img
            src={media.src}
            alt={media.alt}
            width={media.width}
            height={media.height}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
      )}
      <div className="project-card-body">
        {label && <p className="project-domain">{label}</p>}
        <Title id={`project-${slug}`}>{name}</Title>
        {description && <p className="project-description">{description}</p>}
        {technologies.length > 0 && (
          <ul className="technology-list" aria-label="Technologies">
            {technologies.slice(0, 4).map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        )}
        {secondary && <p className="project-secondary">Also in {secondary}</p>}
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
  const search = normalizeSearch(query)

  const matchesSearch = (project: Project) => [
    project.name,
    project.description,
    project.primaryDomain,
    findDomainLabel(project.primaryDomain),
    ...project.additionalDomains,
    ...project.additionalDomains.map(findDomainLabel),
    ...project.technologies,
  ].some((value) => value !== undefined && normalizeSearch(value).includes(search))

  const visibleProjects = projects.filter((project) =>
    (!filter || project.primaryDomain === filter) && matchesSearch(project))
  const showGroups = !filter && !search

  function renderGrid(entries: readonly Project[], grouped: boolean) {
    return (
      <div className="project-grid">
        {entries.map((project) => (
          <ProjectCard key={project.slug} project={project} grouped={grouped} eager={project === visibleProjects[0]} />
        ))}
      </div>
    )
  }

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
              placeholder="Name, domain or technology"
              value={query}
              onChange={(event) => updateSearch(event.target.value)}
            />
          </div>
        </div>
        <div className="project-filter-control">
          <p id="project-focus-label">Primary project focus</p>
          <div className="project-filters" role="group" aria-labelledby="project-focus-label">
            <button className="button" type="button" aria-pressed={!filter} onClick={() => updateFilter()}>All</button>
            {projectDomains.map(({ id, label }) => (
              <button key={id} className="button" type="button" aria-pressed={filter === id} onClick={() => updateFilter(id)}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>
      <div className="project-results">
        <p role="status">{visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}</p>
        {(params.has('domain') || params.has('q')) && (
          <button type="button" className="text-link project-reset" onClick={resetFilters}>Clear filters</button>
        )}
      </div>
      {showGroups ? projectGroups.map((group) => (
        <section className="project-group" key={group.id} aria-labelledby={`project-group-${group.id}`}>
          <h2 id={`project-group-${group.id}`}>{group.label}</h2>
          {renderGrid(group.projects, true)}
        </section>
      )) : visibleProjects.length ? (
        renderGrid(visibleProjects, false)
      ) : (
        <div className="project-empty">
          <h2>No matching projects</h2>
          <p>Try a different search or clear the filters to see all projects.</p>
        </div>
      )}
    </PageContainer>
  )
}
