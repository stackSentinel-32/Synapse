export const profile = {
  name: 'Piyush Madheshiya',
  firstName: 'Piyush',
  lastName: 'Madheshiya',
  degree: 'B.Tech in Electronics and Communication Engineering',
  institution: 'IIITDM Jabalpur',
  institutionFull: 'PDPM Indian Institute of Information Technology, Design and Manufacturing Jabalpur',
  period: '2024–2028',
  interests: ['AI/ML', 'software engineering', 'computational biology', 'research'],
  homeIntroduction: 'Hi, I’m Piyush. I build software and use machine learning to make sense of biological data.',
  aboutIntroduction: 'I came to computational biology through engineering. Brain scans, gene expression data, and protein sequences are messier than the datasets I first learned machine learning on. Working with them taught me to care more about whether I can reproduce a result than whether I can squeeze out a higher score. I want to build tools that help researchers make sense of noisy data.',
  opportunities: 'I’m looking for internships in AI and software engineering and research opportunities in computational biology and bioinformatics.',
  portrait: { src: '/images/profile/piyush-madheshiya.webp', alt: 'Portrait of Piyush Madheshiya', width: 712, height: 800 },
  philosophy: 'I believe the universe is a single equation — every living and non-living thing is a variable, and no change is ever truly local.',
  experience: {
    title: 'Freelance AI Trainer and Data Annotator',
    organization: 'Scale AI',
    period: 'May–June 2026',
  },
  course: {
    title: 'GCI World 2026',
    period: 'August 2026–present',
    description: 'Online data science course from the Matsuo-Iwasawa Lab at the University of Tokyo, covering statistics, machine learning, and SQL.',
  },
  research: {
    title: 'DeepMedAlign',
    period: 'October 2025–July 2026',
    description: 'Team research project at IIITDM Jabalpur on 3D CT-to-MRI registration. I worked on preprocessing, the 3D U-Net and spatial transformer, training, and evaluation.',
  },
  skills: [
    { title: 'Languages', text: 'Python, SQL, JavaScript, TypeScript and C++' },
    { title: 'Machine learning and scientific computing', text: 'PyTorch, scikit-learn, LightGBM, XGBoost, CUDA and SimpleITK' },
    { title: 'Computational biology', text: 'Transcriptomics with PyDESeq2, protein sequence analysis and medical imaging' },
    { title: 'Software and data', text: 'FastAPI, React, Next.js, PostgreSQL, MongoDB and ChromaDB' },
    { title: 'Testing, optimization and simulation', text: 'Git, GitHub Actions, Docker, pytest, OR-Tools and SimPy' },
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
