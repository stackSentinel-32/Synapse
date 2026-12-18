export type ReadingStatus = 'suggested' | 'to-read' | 'reading' | 'completed'

export const readingLabels: Record<ReadingStatus, string> = {
  suggested: 'Research reference',
  'to-read': 'To read',
  reading: 'Currently reading',
  completed: 'Completed',
}

export interface Paper {
  slug: string
  title: string
  authors: string
  year: number
  venue: string
  url: string
  category: string
  status: ReadingStatus
  readDate?: string
  summary: string
  methodology: string
  findings: string
  limitations: string
  notes?: string
  projectSlug?: string
}

export const researchProjects = [
  {
    slug: 'lncsignal-ad',
    title: 'lncSignal-AD',
    text: 'Which long non-coding RNAs show different expression in Alzheimer’s disease? The project analyzed blood samples and postmortem brain tissue. In the brain dataset, 1,067 of 2,157 tested lncRNAs were significant at a 5% false discovery rate.',
    caveat: 'The blood replication fell short of its planned threshold. The blood prediction model still needs validation on independent data collected with a compatible assay.',
  },
  {
    slug: 'variantscout',
    title: 'VariantScout',
    text: 'Can sequence conservation, ESM-2, and structural context help rank single amino-acid substitutions? VariantScout ranked candidates and compared them with existing ProteinGym measurements, holding out entire proteins during evaluation.',
    caveat: 'The evaluation used existing assays. The rankings still need testing in new laboratory experiments.',
  },
  {
    slug: 'deepmedalign',
    title: 'DeepMedAlign',
    text: 'CT and MRI scans of the same subject can be misaligned. DeepMedAlign compared classical registration methods with a 3D network that estimates how to warp the CT volume toward the MRI.',
    caveat: 'The experiments measure brain-mask alignment across different groups of scans. Clinical performance remains untested.',
  },
] as const

export const papers: readonly Paper[] = [
  {
    slug: 'voxelmorph',
    title: 'VoxelMorph: A Learning Framework for Deformable Medical Image Registration',
    authors: 'Guha Balakrishnan, Amy Zhao, Mert R. Sabuncu, John Guttag, Adrian V. Dalca',
    year: 2019,
    venue: 'IEEE Transactions on Medical Imaging',
    url: 'https://doi.org/10.1109/TMI.2019.2897538',
    category: 'Medical imaging',
    status: 'suggested',
    summary: 'VoxelMorph learns to predict a deformation field from paired images, replacing a fresh optimization run for each pair with a learned inference step.',
    methodology: 'A convolutional network predicts the field, and a differentiable spatial transform warps the moving image. Training can use image similarity and a deformation regularizer, with optional anatomical supervision.',
    findings: 'The evaluated brain MRI registrations were comparable to conventional approaches in overlap while substantially reducing per-pair inference time.',
    limitations: 'Performance depends on training and evaluation distributions. The paper’s benchmark does not validate a separate multimodal CT–MR implementation or clinical use.',
    projectSlug: 'deepmedalign',
  },
  {
    slug: 'proteingym',
    title: 'ProteinGym: Large-Scale Benchmarks for Protein Fitness Prediction and Design',
    authors: 'Pascal Notin, Aaron Kollasch, Daniel Ritter, Lood van Niekerk, Steffanie Paul, Han Spinner, Nathan Rollins, Ada Shaw, Rose Orenbuch, Ruben Weitzman, Jonathan Frazer, Mafalda Dias, Dinko Franceschi, Yarin Gal, Debora Marks',
    year: 2023,
    venue: 'NeurIPS Datasets and Benchmarks',
    url: 'https://papers.nips.cc/paper_files/paper/2023/hash/cac723e5ff29f65e3fcbb0739ae91bee-Abstract-Datasets_and_Benchmarks.html',
    category: 'Computational biology',
    status: 'suggested',
    summary: 'ProteinGym brings protein fitness experiments and curated annotations into a common benchmark for model comparison.',
    methodology: 'The benchmark standardizes assay data and uses task-specific metrics to compare zero-shot and supervised predictions.',
    findings: 'The common benchmark makes it possible to compare different modeling approaches across assays and settings using shared evaluation rules.',
    limitations: 'Assays measure different properties and have experimental noise. Retrospective ranking quality does not establish performance in a new laboratory experiment.',
    projectSlug: 'variantscout',
  },
  {
    slug: 'retrieval-augmented-generation',
    title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks',
    authors: 'Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, Vladimir Karpukhin, Naman Goyal, Heinrich Küttler, Mike Lewis, Wen-tau Yih, Tim Rocktäschel, Sebastian Riedel, Douwe Kiela',
    year: 2020,
    venue: 'NeurIPS',
    url: 'https://arxiv.org/abs/2005.11401',
    category: 'Information retrieval',
    status: 'suggested',
    summary: 'The paper combines a sequence-to-sequence model with retrieval from an external text index for tasks that require factual knowledge.',
    methodology: 'A dense retriever selects passages. The paper compares conditioning on passages across a complete output with an approach that can vary the passages by token.',
    findings: 'Retrieval helped on the paper’s evaluated open-domain question answering and generation tasks.',
    limitations: 'An external index does not guarantee accurate or well-supported answers. Document authorization and page citations are separate application concerns.',
    projectSlug: 'mediguide',
  },
]
