export const profile = {
  name: 'Piyush Madheshiya',
  firstName: 'Piyush',
  lastName: 'Madheshiya',
  degree: 'B.Tech in Electronics and Communication Engineering',
  institution: 'IIITDM Jabalpur',
  institutionFull: 'PDPM Indian Institute of Information Technology, Design and Manufacturing Jabalpur',
  period: '2024–2028',
  interests: ['AI/ML', 'software engineering', 'computational biology', 'research'],
  introduction: 'I’m interested in machine learning, computational biology, and building reliable software. I like experimenting with ideas and turning them into practical tools.',
  portrait: { src: '/images/profile/piyush-madheshiya.webp', alt: 'Portrait of Piyush Madheshiya', width: 712, height: 800 },
  philosophy: 'I believe the universe is a single equation — every living and non-living thing is a variable, and no change is ever truly local.',
  experience: {
    title: 'Freelance AI Trainer and Data Annotator',
    organization: 'Scale AI',
    period: 'May–June 2026',
  },
  course: {
    title: 'GCI World 2026',
    description: 'Online data science course from the Matsuo-Iwasawa Lab at the University of Tokyo, covering statistics, machine learning, and SQL.',
  },
  leadership: [
    'Fest Coordinator, Riwayat 2026',
    'Business and Management Club committee',
    'HackByte MLH Event Lead',
    'Core Mentor, AI/ML Development Wing',
  ],
  skills: [
    { title: 'Programming', text: 'Python, C++, SQL, JavaScript, TypeScript and MATLAB' },
    { title: 'Machine learning', text: 'PyTorch, scikit-learn, LightGBM, computer vision and model evaluation' },
    { title: 'Computational biology', text: 'Transcriptomics, protein language models, medical imaging and statistical analysis' },
    { title: 'Software and data engineering', text: 'React, FastAPI, background workers, event streams, forecasting and testing' },
  ],
} as const

export interface ResumeDocument {
  title: string
  description: string
  href: string
  viewHref?: string
  size?: string
}

export const resumeDocuments: readonly ResumeDocument[] = [
  {
    title: 'AI & Machine Learning Résumé',
    description: 'Selected work in applied AI, machine learning, and the software that makes models useful.',
    href: '/resume/piyush-madheshiya-ai-resume.pdf',
    viewHref: 'https://drive.google.com/file/d/1mjeXacMLRwjW_cmnweTjDWH-sAJdjr1R/view?usp=sharing',
  },
]
