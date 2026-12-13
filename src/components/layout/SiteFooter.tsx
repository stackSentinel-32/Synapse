import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { SocialLinks } from '../ui/SocialLinks'
import { PageContainer } from './PageContainer'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <PageContainer>
        <div className="footer-row">
          <div>
            <p className="footer-name">Piyush Madheshiya</p>
            <p className="footer-tagline">Everything is connected.</p>
          </div>
          <div className="footer-links">
            <Link className="text-link footer-contact" to="/contact">
              Contact <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
            <SocialLinks />
          </div>
        </div>
        <p className="footer-copyright">© {new Date().getFullYear()} Piyush Madheshiya</p>
      </PageContainer>
    </footer>
  )
}
