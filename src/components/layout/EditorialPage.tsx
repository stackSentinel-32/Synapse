import type { ReactNode } from 'react'
import { PageHeading } from '../ui/PageHeading'
import { PageContainer } from './PageContainer'
import '../../styles/editorial.css'

export function EditorialPage({ title, introduction, lead, children }: {
  title: string
  introduction?: string
  lead?: ReactNode
  children: ReactNode
}) {
  return (
    <PageContainer className="editorial-page">
      {lead}
      <PageHeading title={title}>{introduction}</PageHeading>
      {children}
    </PageContainer>
  )
}
