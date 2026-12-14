interface EventEntry {
  name: string
  year?: number
  organizer?: string
  track?: string
  status: string
  description: string
  achievement?: { title: string; evidence: string; date?: string }
  project?: { label: string; href: string }
  media?: { src: string; alt: string; width: number; height: number; caption: string }
  contribution?: string
}

export const events: readonly EventEntry[] = [
  {
    name: 'Flipkart GRiD 8.0',
    year: 2026,
    organizer: 'Flipkart',
    track: 'Data Science',
    status: 'National Semi-Finalist',
    description: 'A nationwide engineering competition for college students. This entry covers the Data Science track.',
    achievement: { title: 'National Semi-Finalist', evidence: 'Certificate of Achievement', date: '25 September 2026' },
    media: {
      src: '/images/hackathons/flipkart-grid-8-certificate.webp',
      alt: 'Flipkart GRiD 8.0 certificate excerpt naming Piyush Madheshiya a National Semi-Finalist',
      width: 1052,
      height: 477,
      caption: 'Excerpt from the official Certificate of Achievement.',
    },
  },
  {
    name: 'Flipkart GridLock 2.0',
    year: 2026,
    organizer: 'Flipkart',
    status: 'Round 2 · Prototype phase',
    description: 'Reached Round 2 and participated in the prototype phase with a geospatial traffic forecasting project.',
    project: { label: 'Traffic forecasting repository', href: 'https://github.com/stackSentinel-32/geo-spatial-traffic-forecasting-Flipkart-gridlock2.0' },
  },
  {
    name: 'Adobe University Hackathon',
    year: 2026,
    organizer: 'Adobe',
    status: 'Participant',
    achievement: { title: 'Participant', evidence: 'Certificate of Participation', date: '9 August 2026' },
    description: 'Participated in the Adobe University Hackathon as a student at IIITDM Jabalpur.',
  },
  {
    name: 'Amazon ML Challenge 2026',
    year: 2026,
    organizer: 'Amazon',
    status: 'Challenge project',
    description: 'FragmentFuse tackles record matching across business data sources, where spelling, addresses, and field completeness often differ.',
    project: { label: 'Read the FragmentFuse case study', href: '/projects/fragment-fuse' },
  },
]
