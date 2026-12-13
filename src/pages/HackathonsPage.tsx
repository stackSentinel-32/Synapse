import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { EditorialPage } from '../components/layout/EditorialPage'
import { events } from '../content/events'

export function HackathonsPage() {
  return (
    <EditorialPage title="Building under constraints." introduction="Competitions and engineering challenges, with the work and outcomes that can be verified.">
      <section className="editorial-section editorial-reading" aria-labelledby="events-heading">
        <h2 id="events-heading">Competitions</h2>
        {events.map((event) => (
          <article className="editorial-entry" key={event.name}>
            <p className="editorial-label">{[event.year, event.organizer, event.track].filter(Boolean).join(' · ')}</p>
            <h3>{event.name}</h3>
            <p><strong>{event.achievement?.title ?? event.status}</strong></p>
            {event.achievement && <p>{[event.achievement.evidence, event.achievement.date].filter(Boolean).join(' · ')}</p>}
            <p>{event.description}</p>
            {event.contribution && <p>{event.contribution}</p>}
            {event.project && (
              <p>{event.project.href.startsWith('/') ? (
                <Link className="text-link" to={event.project.href}>{event.project.label}</Link>
              ) : (
                <a className="text-link" href={event.project.href} target="_blank" rel="noopener noreferrer">{event.project.label} <ArrowUpRight size={14} aria-hidden="true" /></a>
              )}</p>
            )}
            {event.media && (
              <figure className="editorial-figure">
                <img src={event.media.src} alt={event.media.alt} width={event.media.width} height={event.media.height} loading="lazy" decoding="async" />
                <figcaption>{event.media.caption}</figcaption>
              </figure>
            )}
          </article>
        ))}
      </section>
    </EditorialPage>
  )
}
