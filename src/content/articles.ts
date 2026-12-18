export interface ArticleNote {
  slug: string
  title: string
  category: string
  summary: string
  status: 'published' | 'draft'
  published?: string
  sections: readonly { title: string; text: string }[]
  source: { label: string; href: string }
}

const notes: readonly ArticleNote[] = [
  {
    slug: 'promising-ml-results',
    title: 'Why a promising machine learning result is not enough',
    category: 'Research methods',
    summary: 'A transcriptomics model can score well on its own dataset. What does it take to show that the result holds up elsewhere?',
    status: 'published',
    sections: [
      { title: 'Start by naming the question', text: 'Suppose an RNA signal separates cases from controls in one dataset. Does it reflect a difference in the tissue, give a model enough information to rank new samples, or hold up in a second study? Those are three different questions. lncSignal-AD addressed them separately because the blood data came from microarrays and the postmortem brain data came from RNA sequencing.' },
      { title: 'Keep the tissues separate', text: 'The brain analysis used raw RNA counts and adjusted for age and sex. At a 5% false discovery rate, 1,067 of 2,157 tested long non-coding RNA genes showed significant associations in the fusiform gyrus. To test a blood association in a second cohort, the project first had to establish that the arrays measured equivalent probes. An association in postmortem brain tissue gives a reason to investigate the biology, but it leaves open whether the same RNA can be measured reliably in blood.' },
      { title: 'Choose a meaningful holdout', text: 'The blood classifier was evaluated on 273 discovery profiles. Samples produced on the same physical chip can share technical variation. A random split can put that variation on both sides of the test, so the project held out whole chips in the outer cross-validation folds. The selection procedure reached an internal ROC-AUC of 0.7017. That number summarizes how often the model ranks cases above controls. It leaves the choice of a decision threshold open. Grouping by chip makes the test more realistic within the discovery data, while an independent cohort can still differ in its assay and how its measurements are normalized.' },
      { title: 'Treat replication as a separate result', text: 'The blood replication fell short of its prespecified threshold. Independent evaluation of the predictive model still requires comparable assays and normalization. A concrete next step is to check equivalent probes and agree on preprocessing before scoring the external cohort. Reporting the tissue association, the internal score, and the replication result separately makes it clear which conclusions each experiment can support.' },
    ],
    source: { label: 'lncSignal-AD case study and sources', href: '/projects/lncsignal-ad' },
  },
  {
    slug: 'after-a-stockout',
    title: 'What happens after a product goes out of stock?',
    category: 'Engineering lessons',
    summary: 'Substitutions can preserve one order and deplete stock for the next. Nexvanta explores that tradeoff in simulation.',
    status: 'published',
    sections: [
      { title: 'Follow demand after the first shortage', text: 'A substitution looks helpful when you consider one basket at a time. Imagine a shopper asks for two small cartons of milk and accepts one larger carton instead. That completes the order, but the larger carton now has less stock for people who already planned to buy it. When several missing products share a substitute, the demand can pile up in one place. Pack size matters too because the number of packages taken from the shelf can differ from the number originally requested.' },
      { title: 'Coordinate offers with replenishment', text: 'Nexvanta checks pack compatibility before comparing substitutes. It estimates how redirected demand changes the risk of another shortage, then uses OR-Tools CP-SAT to choose replenishment quantities and substitution quotas under budget and inventory constraints. The experimental second version also considers whether representative baskets can be completed and penalizes substitutions that push demand toward items likely to run low. This adds detail, along with more assumptions about how customers will respond.' },
      { title: 'Compare policies on the same demand', text: 'The SimPy evaluation compared six policies across four scenarios, with matched random seeds so that policies faced the same simulated demand. In normal demand, the inventory heuristic averaged 2,154.94 simulated profit units and the experimental optimizer averaged 2,150.91. The greedy policy had slightly higher mean profit than either optimizer in the demand surge, while similarity-based substitution led on mean profit for perishables. A single average across all runs would hide where the policies behaved differently.' },
      { title: 'Keep the operating goal in view', text: 'If preserving whole baskets matters, a comparison based only on profit leaves out part of the decision. Basket completion, stockout events, and the performance of simple rules each deserve a look on their own. The simulations give a repeatable way to find the scenarios that justify testing a more complex policy in a pilot. A real deployment would still need data on which substitutions customers accept and what happens to the next order.' },
    ],
    source: { label: 'Nexvanta case study and simulation sources', href: '/projects/nexvanta' },
  },
  {
    slug: 'responsive-document-retrieval',
    title: 'Making a document retrieval system responsive',
    category: 'Software engineering',
    summary: 'MediGuide separates upload, indexing, retrieval, and summarization so each stage can report its own state.',
    status: 'published',
    sections: [
      { title: 'Make searchable a distinct state', text: 'Imagine uploading a five-page report and immediately asking about a value on page three. The server may already have the file while the search index is still empty. MediGuide records the upload, queues text extraction and indexing, and exposes when search is ready. Summarization runs as a separate stage, so readers can start asking questions once the index is ready even if there is no summary yet. A readiness indicator also gives the interface a way to explain why search is temporarily unavailable immediately after upload.' },
      { title: 'Wake the worker when there is work', text: 'With a worker that checks the queue every 500 milliseconds, a job arriving just after a check can sit idle until the next one. MediGuide signals the worker when the job is recorded, and it keeps polling as a recovery path for interrupted work. That combines a quick response when the worker is available with a way to find pending jobs again after a disruption.' },
      { title: 'Scope retrieval before generating', text: 'A question about page three should search only the reports the reader can access. MediGuide applies that document scope before querying Chroma, sends numbered excerpts to the configured model, and streams the answer. A citation can open the original page, so the reader can verify a number, unit, or reference range in context. The app has to carry the page reference through extraction and indexing for that click to work.' },
      { title: 'Measure the part that changed', text: 'A local benchmark measured upload-to-searchable time for ten sequential five-page PDFs. Across the nine warm uploads, the median fell from 533 to 33 milliseconds. The benchmark used real PDF extraction and index writes with deterministic substitutes for external services. That setup isolates the time spent getting the report ready for questions. To measure how long readers wait for an answer, the next benchmark would need to include the live model provider and track when the first answer text arrives.' },
    ],
    source: { label: 'MediGuide case study and benchmark sources', href: '/projects/mediguide' },
  },
]

export function visibleArticles<T extends { status: ArticleNote['status'] }>(entries: readonly T[]) {
  return entries.filter((entry) => entry.status === 'published')
}

export const publishedArticles = visibleArticles(notes)

export function articleReadingMinutes(note: ArticleNote) {
  const words = [note.summary, ...note.sections.map(({ text }) => text)].join(' ').trim().split(/\s+/).length
  return Math.max(1, Math.ceil(words / 180))
}
