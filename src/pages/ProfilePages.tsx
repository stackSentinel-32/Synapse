import { ArrowUpRight, Download, Mail } from 'lucide-react'
import { Link } from 'react-router'
import { EditorialPage } from '../components/layout/EditorialPage'
import { profile, resumeDocuments } from '../content/profile'
import { contactEmail, contactProfiles } from '../content/socials'

export function AboutPage() {
  return (
    <EditorialPage title="About me." introduction={profile.introduction}>
      <div className="editorial-columns">
        <div>
          <section className="editorial-section">
            <h2>Education</h2>
            <p><strong>{profile.degree}</strong></p>
            <p>{profile.institutionFull} · {profile.period}</p>
            <p>I’m interested in how statistical evidence and well-tested software can make AI systems more useful, especially in computational biology and applied research.</p>
          </section>
          <section className="editorial-section">
            <h2>Experience and learning</h2>
            <h3>{profile.experience.organization}</h3>
            <p>{profile.experience.title} · {profile.experience.period}</p>
            <h3>{profile.course.title}</h3>
            <p>{profile.course.description}</p>
          </section>
          <section className="editorial-section">
            <h2>Campus involvement</h2>
            <ul>{profile.leadership.map((role) => <li key={role}>{role}</li>)}</ul>
          </section>
        </div>
        <aside className="editorial-aside" aria-label="Working philosophy">
          <blockquote>{profile.philosophy}</blockquote>
          <Link className="text-link" to="/resume">View professional summary <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </aside>
      </div>
      <section className="editorial-section">
        <h2>Technical capabilities</h2>
        <dl className="editorial-skills">
          {profile.skills.map(({ title, text }) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
        </dl>
      </section>
    </EditorialPage>
  )
}

export function ResumePage() {
  return (
    <EditorialPage title="Résumé" introduction="Open to work. Bring me a problem worth building for.">
      <div className="editorial-reading">
        {resumeDocuments.length > 0 && (
          <section className="editorial-section">
            <h2>View my résumé</h2>
            {resumeDocuments.map((document) => (
              <div key={document.href} className="editorial-entry">
                <h3>{document.title}</h3>
                <p>{document.description}{document.size && ` · PDF, ${document.size}`}</p>
                <div className="editorial-actions">
                  {document.viewHref && (
                    <a className="button button--solid" href={document.viewHref} target="_blank" rel="noopener noreferrer" aria-label={`View ${document.title} on Google Drive`}>View on Google Drive <ArrowUpRight size={16} aria-hidden="true" /></a>
                  )}
                  <a className={document.viewHref ? 'button' : 'button button--solid'} href={document.href} target="_blank" rel="noopener noreferrer" aria-label={`View ${document.title} PDF`}>View PDF <ArrowUpRight size={16} aria-hidden="true" /></a>
                  <a className="button" href={document.href} download aria-label={`Download ${document.title} PDF`}>Download <Download size={16} aria-hidden="true" /></a>
                </div>
              </div>
            ))}
          </section>
        )}
        <section className="editorial-section">
          <h2>Professional summary</h2>
          <h3>{profile.name}</h3>
          <p>{profile.degree} · {profile.institution} · {profile.period}</p>
          <p>{profile.experience.title}, {profile.experience.organization} · {profile.experience.period}</p>
          <p>{profile.course.title} · {profile.course.description}</p>
          <ul>{profile.skills.map(({ title, text }) => <li key={title}><strong>{title}</strong> · {text}</li>)}</ul>
        </section>
        <div className="editorial-actions editorial-screen-only">
          <Link className="button button--solid" to="/projects">Explore projects</Link>
          <Link className="button" to="/contact">Let’s talk</Link>
        </div>
      </div>
    </EditorialPage>
  )
}

export function ContactPage() {
  return (
    <EditorialPage title="Get in touch." introduction="I’m open to technical discussions, research collaborations, internships, and open-source work.">
      <div className="editorial-reading">
        <section className="editorial-section">
          <h2>Email</h2>
          <a className="button button--solid contact-email" href={`mailto:${contactEmail}`}>
            <Mail size={17} aria-hidden="true" /> {contactEmail}
          </a>
        </section>
        <section className="editorial-section">
          <h2>Elsewhere</h2>
          <ul className="editorial-links">
            {contactProfiles.map(({ label, href }) => (
              <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label}<ArrowUpRight size={16} aria-hidden="true" /></a></li>
            ))}
          </ul>
        </section>
      </div>
    </EditorialPage>
  )
}
