import { ArrowUpRight, Copy, Download, Mail } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { EditorialPage } from '../components/layout/EditorialPage'
import { profile, resumeDocuments } from '../content/profile'
import { contactEmail, contactProfiles } from '../content/socials'

function ResearchExperience() {
  const { title, period, description } = profile.research

  return (
    <section className="editorial-section">
      <h2>Research experience</h2>
      <h3><Link className="text-link" to="/projects/deepmedalign">{title}</Link></h3>
      <p>{period}</p>
      <p>{description}</p>
    </section>
  )
}

export function AboutPage() {
  return (
    <EditorialPage title="About me." introduction={profile.aboutIntroduction}>
      <div className="editorial-columns">
        <div>
          <section className="editorial-section">
            <h2>Education</h2>
            <p><strong>{profile.degree}</strong></p>
            <p>{profile.institutionFull} · {profile.period}</p>
          </section>
          <section className="editorial-section">
            <h2>Experience and learning</h2>
            <h3>{profile.experience.organization}</h3>
            <p>{profile.experience.title} · {profile.experience.period}</p>
            <h3>{profile.course.title}</h3>
            <p>{profile.course.period} · In progress</p>
            <p>{profile.course.description}</p>
          </section>
          <ResearchExperience />
        </div>
        <aside className="editorial-aside" aria-label="Working philosophy">
          <blockquote>{profile.philosophy}</blockquote>
          <p>{profile.opportunities}</p>
          <Link className="text-link" to="/resume">View professional summary <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </aside>
      </div>
      <section className="editorial-section">
        <h2>Technical skills</h2>
        <dl className="editorial-skills">
          {profile.skills.map(({ title, text }) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
        </dl>
      </section>
      <section className="editorial-section">
        <h2>Selected achievements</h2>
        <ul>
          <li>Flipkart GRiD 8.0 Data Science National Semi-Finalist, September 2026</li>
          <li>Robo Maze Solver at IIITDM Jabalpur. My team placed 3rd out of 40.</li>
          <li>Robo Soccer at IIITDM Jabalpur. My team placed 6th out of 45.</li>
          <li>NPTEL Data Analytics with Python, IIT Roorkee. Elite certificate, January–April 2026.</li>
          <li>Peak contest ratings as of December 2026. <a className="text-link" href="https://www.codechef.com/users/codo_demono">CodeChef</a> 1,591 (2-star) and <a className="text-link" href="https://codeforces.com/profile/optimus_sm_08">Codeforces</a> 1,369 (Pupil).</li>
        </ul>
        <Link className="text-link" to="/hackathons">Hackathons and competitions <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </section>
    </EditorialPage>
  )
}

export function ResumePage() {
  return (
    <EditorialPage title="Résumé" introduction={profile.opportunities}>
      <div className="editorial-reading">
        {resumeDocuments.length > 0 && (
          <section className="editorial-section">
            <h2>View my résumé</h2>
            {resumeDocuments.map((document) => (
              <div key={document.href} className="editorial-entry">
                <h3>{document.title}</h3>
                <p>{document.description}{document.size && ` · PDF, ${document.size}`}</p>
                <div className="editorial-actions">
                  <a className="button button--solid" href={document.href} target="_blank" rel="noopener noreferrer">
                    View résumé <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  <a className="button" href={document.href} download>
                    Download PDF <Download size={16} aria-hidden="true" />
                  </a>
                </div>
                {document.viewHref && (
                  <a className="text-link editorial-secondary-link" href={document.viewHref} target="_blank" rel="noopener noreferrer">
                    View on Google Drive <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            ))}
          </section>
        )}
        <section className="editorial-section">
          <h2>Professional summary</h2>
          <h3>{profile.name}</h3>
          <p>{profile.degree} · {profile.institution} · {profile.period}</p>
          <p>{profile.experience.title}, {profile.experience.organization} · {profile.experience.period}</p>
          <p>{profile.course.title} · {profile.course.period} · In progress</p>
          <p>{profile.course.description}</p>
          <ul>{profile.skills.map(({ title, text }) => <li key={title}><strong>{title}</strong> · {text}</li>)}</ul>
        </section>
        <ResearchExperience />
        <div className="editorial-actions editorial-screen-only">
          <Link className="button button--solid" to="/projects">Explore projects</Link>
          <Link className="button" to="/contact">Let’s talk</Link>
        </div>
      </div>
    </EditorialPage>
  )
}

export function ContactPage() {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'manual'>('idle')
  const manualEmail = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (copyStatus === 'manual') {
      manualEmail.current?.focus()
      manualEmail.current?.select()
    }
  }, [copyStatus])

  async function copyEmail() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contactEmail)
        setCopyStatus('copied')
        return
      }
    } catch {
      // Some browsers block clipboard access, so offer manual selection.
    }

    if (copyStatus === 'manual') {
      manualEmail.current?.focus()
      manualEmail.current?.select()
    }
    setCopyStatus('manual')
  }

  return (
    <EditorialPage title="Get in touch." introduction={profile.opportunities}>
      <div className="editorial-reading">
        <section className="editorial-section">
          <h2>Email</h2>
          <div className="contact-actions">
            <a className="button button--solid contact-email" href={`mailto:${contactEmail}`}>
              <Mail size={17} aria-hidden="true" /> {contactEmail}
            </a>
            <button className="button" type="button" onClick={copyEmail}>
              <Copy size={16} aria-hidden="true" /> Copy email
            </button>
          </div>
          <p className="contact-copy-status" role="status">
            {copyStatus === 'copied' && 'Email copied.'}
            {copyStatus === 'manual' && 'The email address is selected. Copy it using your device’s copy command.'}
          </p>
          {copyStatus === 'manual' && (
            <input className="contact-copy-field" ref={manualEmail} type="text" value={contactEmail} readOnly aria-label="Email address to copy" />
          )}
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
