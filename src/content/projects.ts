import { caseStudies } from './caseStudies.ts'
import { profile } from './profile.ts'
import type { CaseStudy } from './caseStudyTypes'
import type { DomainId } from './domains'

export type ProjectDomain = Exclude<DomainId, 'research'>

const projectGroupLabels = {
  selected: 'Selected engineering and research',
  additional: 'Additional projects',
  earlier: 'Earlier experiments',
} as const

type ProjectGroup = keyof typeof projectGroupLabels

export interface Project {
  caseStudy?: CaseStudy
  slug: string
  name: string
  description?: string
  duration?: string
  projectType?: 'Individual project' | 'Team project'
  ownerRole?: string
  personalContribution?: string
  primaryDomain?: ProjectDomain
  additionalDomains: readonly ProjectDomain[]
  technologies: readonly string[]
  cover?: { src: string; alt: string; width: number; height: number }
  evidenceImage?: { src: string; alt: string; sourcePath: string; width: number; height: number }
  repository?: string
  demo?: {
    url: string
    checkedOn: string
    status: 'working' | 'unavailable'
    note?: string
  }
  sources?: readonly { label: string; url?: string }[]
  group: ProjectGroup
  verification?: 'readme' | 'owner-summary' | 'pending'
}

const github = 'https://github.com/stackSentinel-32/'

const catalog = [
  {
    slug: "lifecheck-ai",
    name: "LifeCheck AI",
    description: "LifeCheck AI brings air quality and outdoor conditions together for Indian cities. Its groundwater tools use monitoring records and LightGBM to estimate regional water quality.",
    projectType: 'Team project',
    ownerRole: 'Machine learning and backend development',
    personalContribution: 'I worked on environmental data processing, feature engineering, groundwater quality forecasting, and backend integration.',
    primaryDomain: 'ai-ml',
    additionalDomains: ["software"],
    technologies: ["Next.js","FastAPI","LightGBM","Parquet","Geospatial analysis"],
    repository: github + 'LifeCheckAi',
    evidenceImage: {
      src: '/images/projects/lifecheck-ai.webp',
      alt: "Environmental risk map in LifeCheck AI",
      sourcePath: 'lifecheckai/screenshots/risk-map.png',
      width: 1024,
      height: 521,
    },
    cover: {
      src: '/images/projects/covers/lifecheck-ai.webp',
      alt: 'Workflow schematic showing regional monitoring and aquifer data, groundwater quality forecasting, and forecast uncertainty',
      width: 1200,
      height: 600,
    },
    demo: {
      url: 'https://life-check-ai.vercel.app/water',
      checkedOn: '2026-12-17',
      status: 'working',
      note: 'The groundwater dashboard may take a moment to load.',
    },
    group: 'selected',
    verification: 'readme',
  },
  {
    slug: "nexvanta",
    name: "Nexvanta",
    description: "When an item sells out, substitutions can shift that shortage to other products. Nexvanta forecasts that risk and plans stock replenishment and substitutions together.",
    projectType: 'Individual project',
    ownerRole: 'End-to-end development',
    personalContribution: 'I built the stockout forecasts, substitution and replenishment optimizer, simulation, FastAPI backend, and React interface.',
    primaryDomain: 'software',
    additionalDomains: ["ai-ml"],
    technologies: ["Python","FastAPI","React","OR-Tools","TypeScript","SimPy","SQLite"],
    repository: github + 'Nexvanta',
    evidenceImage: {
      src: '/images/projects/nexvanta.webp',
      alt: "Inventory intelligence view in Nexvanta",
      sourcePath: 'docs/screenshots/02_inventory.png',
      width: 1440,
      height: 900,
    },
    cover: {
      src: '/images/projects/covers/nexvanta.webp',
      alt: 'Nexvanta Risk Intelligence screenshot showing a conditional stockout scenario',
      width: 1200,
      height: 750,
    },
    demo: {
      url: 'https://stockrescue-production.up.railway.app/',
      checkedOn: '2026-12-17',
      status: 'working',
    },
    group: 'selected',
    verification: 'readme',
  },
  {
    slug: "lncsignal-ad",
    name: "lncSignal-AD",
    description: "lncSignal-AD studies how long non-coding RNA expression differs in Alzheimer’s disease using blood and postmortem brain datasets.",
    projectType: 'Team project',
    ownerRole: 'Machine learning and bioinformatics',
    personalContribution: 'I prepared and scaled the data, trained and tuned models, and compared their performance with cross-validation.',
    primaryDomain: 'bioinformatics-ml',
    additionalDomains: ["ai-ml"],
    technologies: ["Python","PyDESeq2","Transcriptomics","scikit-learn","SHAP"],
    repository: github + 'lncRNA-Alzheimers-Biomarkers',
    evidenceImage: {
      src: '/images/projects/lncsignal-ad.webp',
      alt: "Overview of the lncSignal-AD research dashboard",
      sourcePath: 'docs/dashboard_overview.png',
      width: 1422,
      height: 884,
    },
    cover: {
      src: '/images/projects/covers/lncsignal-ad.webp',
      alt: 'Conceptual neuron and RNA illustration beside a diagram of the analysis pipeline',
      width: 1200,
      height: 600,
    },
    group: 'selected',
    sources: [{ label: 'Dependency manifest', url: github + 'lncRNA-Alzheimers-Biomarkers/blob/main/requirements.txt' }],
    verification: 'readme',
  },
  {
    slug: "deepmedalign",
    name: "DeepMedAlign",
    description: "CT and MRI scans of the same subject can be misaligned. DeepMedAlign compares classical methods with a 3D neural network that warps CT volumes toward MRI.",
    duration: profile.research.period,
    projectType: 'Team project',
    ownerRole: 'Deep learning and medical image registration',
    personalContribution: 'I worked on medical image preprocessing, the 3D U-Net and spatial transformer, training optimization, loss functions, and evaluation.',
    primaryDomain: 'ai-ml',
    additionalDomains: [],
    technologies: ["PyTorch","VoxelMorph","SimpleITK","3D U-Net","CUDA"],
    repository: github + 'DeepMedAlign',
    evidenceImage: {
      src: '/images/projects/deepmedalign.webp',
      alt: "Quality-control visualization from DeepMedAlign",
      sourcePath: 'results/figures/qc_dashboard.png',
      width: 3179,
      height: 2163,
    },
    cover: {
      src: '/images/projects/covers/deepmedalign.webp',
      alt: 'Four matching slices from an authentic DeepMedAlign example: fixed MRI, moving CT, registered CT, and difference map',
      width: 1200,
      height: 600,
    },
    group: 'selected',
    verification: 'readme',
  },
  {
    slug: "variantscout",
    name: "VariantScout",
    description: "VariantScout ranks protein mutations by combining evolutionary conservation, ESM-2 sequence scores and structural features.",
    duration: 'October–November 2026',
    projectType: 'Individual project',
    ownerRole: 'End-to-end development and computational biology research',
    personalContribution: 'I built the mutation ranking pipeline and compared ESM-2, conservation, and structural signals on retrospective benchmarks.',
    primaryDomain: 'bioinformatics-ml',
    additionalDomains: ["ai-ml"],
    technologies: ["ESM-2","AlphaFold","ProteinGym","Biopython","Ridge regression"],
    repository: github + 'variantScout',
    cover: {
      src: '/images/projects/covers/variantscout.webp',
      alt: 'Conceptual workflow from protein sequence through conservation, ESM-2 and structural context to mutation ranking',
      width: 1200,
      height: 600,
    },
    demo: {
      url: 'https://variantscout-evmbwb674abwont6x3udqx.streamlit.app/',
      checkedOn: '2026-12-17',
      status: 'unavailable',
      note: 'The Streamlit demo is asleep.',
    },
    group: 'selected',
    verification: 'readme',
  },
  {
    slug: "mediguide",
    name: "MediGuide",
    description: "MediGuide helps readers ask questions about medical reports and trace each answer back to the original page.",
    primaryDomain: 'software',
    additionalDomains: ["ai-ml"],
    technologies: ["FastAPI","ChromaDB","Ollama","RAG","MongoDB","Groq"],
    repository: github + 'MediGuide',
    cover: {
      src: '/images/projects/covers/mediguide.webp',
      alt: 'Conceptual diagram of medical document retrieval and page citations',
      width: 1200,
      height: 600,
    },
    group: 'selected',
    verification: 'readme',
  },
  {
    slug: "retentra",
    name: "Retentra",
    description: "Retentra tests how churn predictions can help a telecom provider choose which customers to contact within a fixed campaign budget.",
    primaryDomain: 'ai-ml',
    additionalDomains: [],
    technologies: ["Python","pandas","scikit-learn","XGBoost","PyArrow"],
    repository: github + 'Retentra',
    cover: {
      src: '/images/projects/covers/retentra.webp',
      alt: 'Conceptual diagram of customer data flowing through churn prediction to retention planning',
      width: 1200,
      height: 432,
    },
    group: 'additional',
    verification: 'readme',
  },
  {
    slug: "fragment-fuse",
    name: "FragmentFuse",
    description: "The same business can appear under different names or addresses. FragmentFuse matches those records across datasets for Amazon ML Challenge 2026.",
    primaryDomain: 'ai-ml',
    additionalDomains: [],
    technologies: ["Python","LightGBM","RapidFuzz","Entity resolution","Feature engineering"],
    repository: github + 'fragment-fuse',
    cover: {
      src: '/images/projects/covers/fragment-fuse.webp',
      alt: 'Example business records flowing through an entity resolution pipeline',
      width: 1200,
      height: 514,
    },
    group: 'additional',
    verification: 'readme',
  },
  {
    slug: "fraud-stream",
    name: "FraudStream",
    description: "FraudStream screens a stream of transactions for fraud and unusual activity, then tracks how the models behave during replay.",
    primaryDomain: 'ai-ml',
    additionalDomains: ["software"],
    technologies: ["Apache Kafka","LightGBM","Isolation Forest","FastAPI","PostgreSQL","Docker"],
    repository: github + 'fraud-stream',
    cover: {
      src: '/images/projects/covers/fraud-stream.webp',
      alt: 'Sample transaction flowing through a streaming fraud detection and monitoring pipeline',
      width: 1200,
      height: 600,
    },
    demo: {
      url: 'http://13.49.244.196:8501/',
      checkedOn: '2026-12-17',
      status: 'unavailable',
      note: 'The Streamlit monitor was deployed on AWS EC2. It currently opens but fails while displaying the fraud metrics.',
    },
    group: 'additional',
    verification: 'readme',
  },
  {
    slug: "smartsweep",
    name: "SmartSweep",
    description: "Dust can reduce solar panel output. SmartSweep explores how camera images and electrical readings could tell a rooftop cleaning system when to run.",
    primaryDomain: 'robotics',
    additionalDomains: ["ai-ml"],
    technologies: ["ESP32","ESP32-CAM","MobileNetV2","EfficientNet-Lite4","SVM","MQTT"],
    sources: [{ label: 'SmartSweep Semester 5 report, software architecture and Table 7' }],
    cover: {
      src: '/images/projects/covers/smartsweep.webp',
      alt: 'Design illustration of a cleaning mechanism mounted on rooftop solar panels',
      width: 1200,
      height: 667,
    },
    group: 'additional',
    verification: 'owner-summary',
  },
  {
    slug: "movie-recommendation",
    name: "Movie Search & Recommendation System",
    description: "Search for a film and find similar titles using the words in movie descriptions and other metadata.",
    primaryDomain: 'ai-ml',
    additionalDomains: [],
    technologies: ["Python","scikit-learn","CountVectorizer","Streamlit","Pandas","TMDB API"],
    repository: github + 'movie_search_and_recommendation_sytem',
    cover: {
      src: '/images/projects/covers/movie-recommendation.webp',
      alt: 'Conceptual movie artwork alongside a metadata vectorization and similarity workflow',
      width: 1200,
      height: 600,
    },
    demo: {
      url: 'https://piyush-sm-08-movie-search-and-recommendation-syte-srcapp-fq9f66.streamlit.app/',
      checkedOn: '2026-12-17',
      status: 'unavailable',
      note: 'The Streamlit demo is asleep.',
    },
    group: 'earlier',
    verification: 'readme',
  },
  {
    slug: "crop-yield",
    name: "Crop Yield Prediction",
    description: "Estimate crop yield from crop, country, year, and environmental measurements using a decision tree.",
    primaryDomain: 'ai-ml',
    additionalDomains: [],
    technologies: ["Python","Decision Tree Regressor","Streamlit"],
    repository: github + 'crop_yeild',
    cover: {
      src: '/images/projects/covers/crop-yield.webp',
      alt: 'Conceptual field heatmap and decision tree workflow for estimating crop yield',
      width: 1200,
      height: 600,
    },
    demo: {
      url: 'https://cropyeild-t5vtrk7vu3dsdq7luzt6sb.streamlit.app/',
      checkedOn: '2026-12-17',
      status: 'unavailable',
      note: 'The Streamlit demo is asleep.',
    },
    group: 'earlier',
    verification: 'readme',
  },
] as const satisfies readonly Project[]

export type ProjectSlug = typeof catalog[number]['slug']

const projectGroupIds = Object.keys(projectGroupLabels) as ProjectGroup[]

export const projectGroups = projectGroupIds.map((id) => ({
  id,
  label: projectGroupLabels[id],
  projects: catalog
    .filter((project) => project.group === id)
    .map((project): Project => ({ ...project, caseStudy: caseStudies[project.slug] })),
}))

export const projects: readonly Project[] = projectGroups.flatMap((group) => group.projects)
