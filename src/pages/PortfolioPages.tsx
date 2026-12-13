import { Link, useParams } from 'react-router'

export function HomePage() {
  return (
    <>
      <h1>Piyush Madheshiya</h1>
      <p>Electronics and Communication Engineering undergraduate at IIITDM Jabalpur.</p>
    </>
  )
}

export function SectionPage({ title }: { title: string }) {
  return (
    <>
      <h1>{title}</h1>
      <p>Content is coming in a later stage.</p>
    </>
  )
}

export function DetailPage({ title }: { title: string }) {
  const { slug } = useParams()

  return <SectionPage title={`${title}: ${slug}`} />
}

export function NotFoundPage() {
  return (
    <>
      <h1>Page not found</h1>
      <Link to="/">Return home</Link>
    </>
  )
}
