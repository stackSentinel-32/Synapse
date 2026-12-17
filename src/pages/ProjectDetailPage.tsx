import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { PageContainer } from '../components/layout/PageContainer'
import { PageHeading } from '../components/ui/PageHeading'
import { domains } from '../content/domains'
import { projects } from '../content/projects'
import './projects.css'
import './project-article.css'

export function ProjectDetailPage() {
  const { slug } = useParams()
  const index = projects.findIndex((entry) => entry.slug === slug)
  const project = projects[index]
  const study = project?.caseStudy
  const repository = project?.repository
  const demo = project?.demo
  const demoUrl = demo?.status === 'working' ? demo.url : undefined
  const figure = project?.evidenceImage ?? project?.cover
  const figureLabel = project?.evidenceImage ? 'Project evidence' : 'Conceptual illustration'
  const technologies = project?.technologies ?? []
  const domain = domains.find(({ id }) => id === project?.primaryDomain)
  const previous = project && projects[index - 1]
  const next = project && projects[index + 1]

  function sourceUrl(path: string) {
    return repository && study?.revision
      ? `${repository}/blob/${study.revision}/${path}`
      : undefined
  }

  return (
    <PageContainer className="project-detail">
      <div className="project-article">
        <Link className="text-link project-back" to="/projects">
          <ArrowLeft size={16} aria-hidden="true" /> All projects
        </Link>
        <article aria-label={project?.name ?? 'Project not found'}>
          <header className="article-header">
            {domain && <p className="project-domain">{domain.label}</p>}
            <PageHeading title={project?.name ?? 'Project not found'}>
              {project?.description}
            </PageHeading>
            {technologies.length > 0 && (
              <ul className="technology-list article-technologies" aria-label="Technologies">
                {technologies.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
            )}
            {(repository || demoUrl) && (
              <div className="project-detail-actions">
                {repository && (
                  <a className="button button--solid" href={repository} target="_blank" rel="noopener noreferrer">
                    GitHub repository <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
                {demoUrl && (
                  <a className="button" href={demoUrl} target="_blank" rel="noopener noreferrer">
                    Live demo <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
            {demo?.note && <p className="project-note">{demo.note}</p>}
          </header>
          {figure && (
            <figure className={project?.evidenceImage ? 'article-figure' : 'article-figure article-illustration'}>
              <img src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} loading="lazy" decoding="async" />
              <figcaption>
                <strong>{figureLabel}.</strong>{project?.evidenceImage && ` ${figure.alt}.`}
              </figcaption>
            </figure>
          )}
          {study?.flow && (
            <figure className="article-flow">
              <figcaption>System flow</figcaption>
              <ol>
                {study.flow.map((step, position) => (
                  <li key={step}>{position > 0 && <ArrowRight size={17} aria-hidden="true" />}{step}</li>
                ))}
              </ol>
            </figure>
          )}
          {study?.sections.map(({ heading, paragraphs }) => (
            <section key={heading} className="article-section">
              <h2>{heading}</h2>
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
          {project?.ownerRole && (
            <section className="article-section" aria-labelledby="project-role">
              <h2 id="project-role">My role</h2>
              <p>{[project.projectType, project.duration, project.ownerRole].filter(Boolean).join(' · ')}</p>
              {project.personalContribution && <p>{project.personalContribution}</p>}
            </section>
          )}
          {study?.metrics && study.metrics.length > 0 && (
            <section className="article-section" aria-labelledby="results-title">
              <h2 id="results-title">Results</h2>
              <dl className="article-metrics">
                {study.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt>{metric.label}</dt>
                    <dd>
                      <strong>{metric.value}</strong>
                      <p>{metric.context}</p>
                      <p>{metric.limitation}</p>
                      {metric.sourcePath && sourceUrl(metric.sourcePath) && (
                        <a href={sourceUrl(metric.sourcePath)} target="_blank" rel="noopener noreferrer" aria-label={`Source for ${metric.label}`}>Source</a>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
          {study?.limitations && <p className="article-evidence">{study.limitations}</p>}
          {((study?.sources?.length ?? 0) > 0 || (project?.sources?.length ?? 0) > 0) && (
            <section className="article-section article-sources" aria-labelledby="article-sources-title">
              <h2 id="article-sources-title">Sources</h2>
              <ul>
                {study?.sources?.map(({ label, path }) => (
                  <li key={path}><a href={sourceUrl(path)} target="_blank" rel="noopener noreferrer">{label}</a></li>
                ))}
                {project?.sources?.filter(({ url }) => !url).map(({ label }) => <li key={label}>{label}</li>)}
              </ul>
            </section>
          )}
        </article>
        {(previous || next) && (
          <nav className="article-pagination" aria-label="Project pagination">
            {previous && (
              <Link to={`/projects/${previous.slug}`} className="article-previous">
                <span><ArrowLeft size={15} aria-hidden="true" /> Previous project</span>
                {' '}{previous.name}
              </Link>
            )}
            {next && (
              <Link className="article-next" to={`/projects/${next.slug}`}>
                <span>Next project <ArrowRight size={15} aria-hidden="true" /></span>
                {' '}{next.name}
              </Link>
            )}
          </nav>
        )}
      </div>
    </PageContainer>
  )
}
