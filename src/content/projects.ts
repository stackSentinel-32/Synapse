import { caseStudies } from './caseStudies.ts'
import type { CaseStudy } from './caseStudyTypes'
import type { DomainId } from './domains'

export type ProjectDomain = Exclude<DomainId, 'research'>

export interface Project {
  caseStudy?: CaseStudy
  slug: string
  name: string
  description?: string
  primaryDomain?: ProjectDomain
  additionalDomains: readonly ProjectDomain[]
  technologies: readonly string[]
  cover?: { src: string; alt: string; width: number; height: number }
  thumbnail?: { src: string; alt: string; sourcePath: string; width: number; height: number }
  repository?: string
  demo?: string
  sources?: readonly { label: string; url?: string }[]
  order: number
  verification?: 'readme' | 'owner-summary' | 'pending'
}

const github = 'https://github.com/stackSentinel-32/'

const catalog = [
  {
    slug: "lifecheck-ai",
    name: "LifeCheck AI",
    description: "Environmental risk dashboard for regional groundwater conditions, air quality and outdoor conditions in Indian cities.",
    primaryDomain: 'ai-ml',
    additionalDomains: ["software"],
    technologies: ["Next.js","FastAPI","LightGBM","Parquet","Geospatial analysis"],
    repository: github + 'LifeCheckAi',
    thumbnail: {
      src: '/images/projects/lifecheck-ai.png',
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
    order: 1,
    verification: 'readme',
  },
  {
    slug: "nexvanta",
    name: "Nexvanta",
    description: "Inventory intelligence for cascade-aware stockout prediction, compatible substitutions and joint replenishment optimization.",
    primaryDomain: 'software',
    additionalDomains: ["ai-ml"],
    technologies: ["Python","FastAPI","React","OR-Tools","TypeScript","SimPy","SQLite"],
    repository: github + 'Nexvanta',
    thumbnail: {
      src: '/images/projects/nexvanta.png',
      alt: "Inventory intelligence view in Nexvanta",
      sourcePath: 'docs/screenshots/02_inventory.png',
      width: 1440,
      height: 900,
    },
    demo: 'https://stockrescue-production.up.railway.app/',
    cover: {
      src: '/images/projects/covers/nexvanta.webp',
      alt: 'Nexvanta Risk Intelligence screenshot showing a conditional stockout scenario',
      width: 1200,
      height: 750,
    },
    order: 2,
    verification: 'readme',
  },
  {
    slug: "lncsignal-ad",
    name: "lncSignal-AD",
    description: "Computational genomics research on long non-coding RNA expression associated with Alzheimer’s disease.",
    primaryDomain: 'bioinformatics-ml',
    additionalDomains: ["ai-ml"],
    technologies: ["Python","PyDESeq2","Transcriptomics","scikit-learn","SHAP"],
    repository: github + 'lncRNA-Alzheimers-Biomarkers',
    thumbnail: {
      src: '/images/projects/lncsignal-ad.png',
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
    order: 3,
    sources: [{ label: 'Dependency manifest', url: github + 'lncRNA-Alzheimers-Biomarkers/blob/main/requirements.txt' }],
    verification: 'readme',
  },
  {
    slug: "retentra",
    name: "Retentra",
    description: "Telecom churn and retention campaign proof of concept with a frozen holdout evaluation.",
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
    order: 4,
    verification: 'readme',
  },
  {
    slug: "mediguide",
    name: "MediGuide",
    description: "Medical document question-answering with authorized retrieval, background indexing and citations that open the original page.",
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
    order: 5,
    verification: 'readme',
  },
  {
    slug: "variantscout",
    name: "VariantScout",
    description: "Protein mutation ranking that combines evolutionary conservation, protein language models and structural information.",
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
    order: 6,
    verification: 'readme',
  },
  {
    slug: "fragment-fuse",
    name: "FragmentFuse",
    description: "Multi-source business entity resolution pipeline developed for Amazon ML Challenge 2026.",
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
    order: 7,
    verification: 'readme',
  },
  {
    slug: "deepmedalign",
    name: "DeepMedAlign",
    description: "3D CT-to-MRI image registration using classical registration methods and a deep learning model.",
    primaryDomain: 'ai-ml',
    additionalDomains: [],
    technologies: ["PyTorch","VoxelMorph","SimpleITK","3D U-Net","CUDA"],
    repository: github + 'DeepMedAlign',
    thumbnail: {
      src: '/images/projects/deepmedalign.png',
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
    order: 8,
    verification: 'readme',
  },
  {
    slug: "fraud-stream",
    name: "FraudStream",
    description: "Event-driven fraud detection and ML monitoring pipeline for streaming financial transactions.",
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
    order: 9,
    verification: 'readme',
  },
  {
    slug: "movie-recommendation",
    name: "Movie Search & Recommendation System",
    description: "Content-based movie recommendations using movie metadata, text vectorization and cosine similarity.",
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
    order: 10,
    verification: 'readme',
  },
  {
    slug: "crop-yield",
    name: "Crop Yield Prediction",
    description: "Machine learning application that estimates crop yield from agricultural and environmental variables.",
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
    order: 11,
    verification: 'readme',
  },
  {
    slug: "smartsweep",
    name: "SmartSweep",
    description: "Vision-guided cleaning system for rooftop solar panels.",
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
    order: 12,
    verification: 'owner-summary',
  },
] as const satisfies readonly Project[]

export type ProjectSlug = typeof catalog[number]['slug']

export const projects: readonly Project[] = catalog.map((project) => ({
  ...project,
  caseStudy: caseStudies[project.slug],
}))
