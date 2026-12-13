import { Mail } from 'lucide-react'
import { socials } from '../../content/socials'

export function SocialLinks() {
  return (
    <ul className="social-links" aria-label="Social links" role="list">
      {socials.map(({ label, href, icon }) => (
        <li key={label}>
          <a
            className="social-link"
            href={href}
            aria-label={label}
            target={icon ? '_blank' : undefined}
            rel={icon ? 'noopener noreferrer' : undefined}
          >
            {icon ? (
              <img src={`/images/social/${icon}.svg`} width={16} height={16} alt="" />
            ) : (
              <Mail aria-hidden="true" size={17} />
            )}
          </a>
        </li>
      ))}
    </ul>
  )
}
