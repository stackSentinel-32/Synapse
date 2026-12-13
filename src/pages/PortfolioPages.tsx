import { Link } from 'react-router'
import { PageContainer } from '../components/layout/PageContainer'
import { PageHeading } from '../components/ui/PageHeading'

export function NotFoundPage() {
  return (
    <PageContainer className="placeholder-page">
      <PageHeading title="Page not found" />
      <Link className="button button--solid" to="/">Return home</Link>
    </PageContainer>
  )
}
