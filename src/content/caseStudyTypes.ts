export interface CaseStudy {
  revision?: string
  repository?: string
  demoVerified?: boolean
  summary?: string
  technologies?: readonly string[]
  evidenceNote?: string
  flow?: readonly string[]
  sections: readonly {
    heading: string
    paragraphs: readonly string[]
  }[]
  metrics?: readonly {
    label: string
    value: string
    context: string
    limitation: string
    sourcePath?: string
  }[]
  sources?: readonly { label: string; path: string }[]
}
