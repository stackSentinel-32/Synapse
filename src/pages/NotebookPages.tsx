import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { EditorialPage } from '../components/layout/EditorialPage'
import { articleReadingMinutes, publishedArticles } from '../content/articles'
import { papers, readingLabels, researchProjects } from '../content/research'

function BackLink({ to, label }: { to: string; label: string }) {
  return <Link className="text-link editorial-back" to={to}><ArrowLeft size={16} aria-hidden="true" /> {label}</Link>
}

function MissingEntry({ kind }: { kind: 'paper' | 'article' }) {
  const paper = kind === 'paper'
  return (
    <EditorialPage title={paper ? 'Paper not found' : 'Article not found'} introduction="This entry is unavailable.">
      <BackLink to={paper ? '/research' : '/blog'} label={paper ? 'Back to Research' : 'Back to Blog'} />
    </EditorialPage>
  )
}

export function ResearchPage() {
  const reading = papers.filter(({ status }) => status !== 'suggested')
  const suggested = papers.filter(({ status }) => status === 'suggested')

  return (
    <EditorialPage title="Questions worth exploring." introduction="Projects in computational biology and medical imaging, with references on the methods behind them.">
      <div className="editorial-reading">
        <section className="editorial-section">
          <h2>Research and experiments</h2>
          {researchProjects.map(({ slug, title, text, caveat }) => (
            <article key={slug} className="editorial-entry">
              <h3><Link className="text-link" to={`/projects/${slug}`}>{title}</Link></h3>
              <p>{text}</p>
              <p>{caveat}</p>
            </article>
          ))}
        </section>
        {[{ title: 'Reading library', papers: reading }, { title: 'Research references', papers: suggested }].filter((group) => group.papers.length).map((group) => (
          <section className="editorial-section" key={group.title}>
            <h2>{group.title}</h2>
            {group.papers.map((paper) => (
              <article key={paper.slug} className="editorial-entry">
                <p className="editorial-label">{paper.category} · {paper.year}{paper.status !== 'suggested' && ` · ${readingLabels[paper.status]}`}</p>
                <h3><Link className="text-link" to={`/research/${paper.slug}`}>{paper.title}</Link></h3>
                <p>{paper.summary}</p>
              </article>
            ))}
          </section>
        ))}
      </div>
    </EditorialPage>
  )
}

export function PaperPage() {
  const { slug } = useParams()
  const paper = papers.find((entry) => entry.slug === slug)
  if (!paper) return <MissingEntry kind="paper" />

  return (
    <EditorialPage title={paper.title} introduction={paper.summary} lead={<BackLink to="/research" label="Back to Research" />}>
      <article className="editorial-reading">
        <section className="editorial-section">
          <h2>Bibliography</h2>
          <p>{paper.authors}</p>
          <p>{paper.venue} · {paper.year}</p>
          {paper.status !== 'suggested' && (
            <p>{readingLabels[paper.status]}{paper.readDate && ` · ${paper.readDate}`}</p>
          )}
          <div className="editorial-actions">
            <a className="button button--solid" href={paper.url} target="_blank" rel="noopener noreferrer">Original paper <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </section>
        {[['Methodology', paper.methodology], ['Findings', paper.findings], ['Limitations', paper.limitations], ['Reading notes', paper.notes]].filter(([, value]) => value).map(([title, value]) => (
          <section className="editorial-section" key={title}><h2>{title}</h2><p>{value}</p></section>
        ))}
        {paper.projectSlug && (
          <div className="editorial-actions"><Link className="text-link" to={`/projects/${paper.projectSlug}`}>Related project <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
        )}
      </article>
    </EditorialPage>
  )
}

export function BlogPage() {
  return (
    <EditorialPage title="Notes from the process." introduction="Short notes on model evaluation, inventory planning, and document retrieval.">
      <div className="editorial-section editorial-reading">
        {publishedArticles.map((note) => (
          <article className="editorial-entry" key={note.slug}>
            <p className="editorial-label">{note.category} · {articleReadingMinutes(note)} min read</p>
            <h2><Link className="text-link" to={`/blog/${note.slug}`}>{note.title}</Link></h2>
            <p>{note.summary}</p>
          </article>
        ))}
      </div>
    </EditorialPage>
  )
}

export function BlogArticlePage() {
  const { slug } = useParams()
  const note = publishedArticles.find((entry) => entry.slug === slug)
  if (!note) return <MissingEntry kind="article" />

  return (
    <EditorialPage title={note.title} introduction={note.summary} lead={<BackLink to="/blog" label="Back to Blog" />}>
      <article className="editorial-reading">
        <p className="editorial-label editorial-note-meta">
          {note.category} · {articleReadingMinutes(note)} min read
          {note.published && <> · <time dateTime={note.published}>{note.published}</time></>}
        </p>
        {note.sections.map(({ title, text }) => (
          <section className="editorial-section" key={title}><h2>{title}</h2><p>{text}</p></section>
        ))}
        <section className="editorial-section">
          <h2>Sources</h2>
          <Link className="text-link" to={note.source.href}>{note.source.label}</Link>
        </section>
      </article>
    </EditorialPage>
  )
}
