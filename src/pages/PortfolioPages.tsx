import { Link, useParams } from 'react-router'
import { PageContainer } from '../components/layout/PageContainer'
import { PageHeading } from '../components/ui/PageHeading'

export function HomePage() {
  return (
    <PageContainer className="placeholder-page">
      <PageHeading title="Piyush Madheshiya">
        Electronics and Communication Engineering undergraduate at IIITDM Jabalpur.
      </PageHeading>
    </PageContainer>
  )
}

export function SectionPage({ title }: { title: string }) {
  return (
    <PageContainer className="placeholder-page">
      <PageHeading title={title}>Content is coming in a later stage.</PageHeading>
    </PageContainer>
  )
}

export function DetailPage({ title }: { title: string }) {
  const { slug } = useParams()

  return <SectionPage title={`${title}: ${slug}`} />
}

export function NotFoundPage() {
  return (
    <PageContainer className="placeholder-page">
      <PageHeading title="Page not found" />
      <Link className="button button--solid" to="/">Return home</Link>
    </PageContainer>
  )
}
