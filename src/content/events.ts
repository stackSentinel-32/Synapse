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
    description: 'I advanced through the Data Science assessments in Flipkart’s nationwide engineering competition and reached the national semifinals.',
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
    description: 'My team built HawkEye to flag traffic violations in video and show them in a dashboard for review. The prototype used YOLOv8 and ByteTrack to follow vehicles across frames and EasyOCR to read plates.',
    contribution: 'I worked on helmet and triple-riding detection, live video scanning, and tracking fixes that reduced flickering boxes. I also helped connect the detection pipeline to the dashboard.',
    project: { label: 'HawkEye repository', href: 'https://github.com/stackSentinel-32/HawkEye-Traffic-Vision' },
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
    description: 'The challenge was to match the same businesses across three datasets, even when names were spelled differently or addresses were incomplete. FragmentFuse narrowed down the candidate pairs before scoring them with LightGBM.',
    contribution: 'I worked on preprocessing, candidate generation, RapidFuzz similarity features, model training and validation. I also tuned the matching threshold and helped format the competition submission.',
    project: { label: 'Read the FragmentFuse case study', href: '/projects/fragment-fuse' },
  },
  {
    name: 'Robo Maze Solver',
    organizer: 'IIITDM Jabalpur',
    track: 'Robotics',
    status: '3rd out of 40 teams',
    description: 'My team competed in an autonomous robot challenge focused on navigating a physical maze.',
  },
  {
    name: 'Robo Soccer',
    organizer: 'IIITDM Jabalpur',
    track: 'Robotics',
    status: '6th out of 45 teams',
    description: 'My team competed in a robot soccer event that tested movement, control, and coordination during play.',
  },
]
