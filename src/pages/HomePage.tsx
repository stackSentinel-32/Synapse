import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { PageContainer } from '../components/layout/PageContainer'
import { OrganicNeuron } from '../components/neuron/OrganicNeuron'
import { profile } from '../content/profile'
import '../styles/homepage.css'

export function HomePage() {
  return (
    <section className="home-hero" aria-labelledby="home-title">
      <PageContainer className="home-grid">
        <div className="home-intro">
          <div className="home-portrait">
            {profile.portrait ? (
              <img src={profile.portrait.src} alt={profile.portrait.alt} />
            ) : (
              <div className="portrait-placeholder" role="img" aria-label="Portrait placeholder">
                <span aria-hidden="true">PM</span>
              </div>
            )}
          </div>
          <p className="home-eyebrow">ECE undergraduate <span aria-hidden="true">·</span> {profile.institution}</p>
          <h1 id="home-title">{profile.firstName} <span>{profile.lastName}</span></h1>
          <p className="home-description">{profile.introduction}</p>
          <div className="home-actions">
            <Link className="button button--solid" to="/projects">
              Explore Projects <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link className="button" to="/about">
              About Me <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <OrganicNeuron />
      </PageContainer>
      <svg className="home-contours" viewBox="0 0 1440 128" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 91C196 27 284 123 489 128H1440V39C1290 9 1229 107 1010 117C798 143 684 133 511 128H0Z" />
        <path d="M0 113C166 45 342 83 464 128M855 128C1081 100 1196 7 1440 13" />
        <path d="M35 128C211 51 333 55 531 128M775 128C1094 138 1200 74 1440 58" />
      </svg>
    </section>
  )
}
