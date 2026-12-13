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
    summary: 'What one transcriptomics project shows about the difference between internal performance, replication, and external validation.',
    status: 'published',
    sections: [
      { title: 'Start by naming the question', text: 'A differential-expression association, a prediction score, and an independently reproduced signal answer different questions. In lncSignal-AD the brain associations describe postmortem tissue. The blood analysis tests a different specimen and cannot inherit the brain result.' },
      { title: 'Choose a meaningful holdout', text: 'The internal model separated samples by physical chip during evaluation. That helps control an important dependency that a random row split could hide. It still evaluates only the available discovery data, and does not measure performance under an independent assay.' },
      { title: 'Treat replication as a separate result', text: 'The blood replication missed its prespecified threshold. The independent predictive evaluation also remains blocked by assay compatibility and normalization. A useful project report gives those outcomes the same visibility as its internal score so that the next experiment is clear.' },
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
      { title: 'Follow demand after the first shortage', text: 'When a customer accepts a substitute, the missing item’s demand moves to another SKU. Several orders can therefore exhaust a shared substitute even when its own forecast looked comfortable. Pack sizes matter too, because replacing one requested unit can consume several physical units.' },
      { title: 'Coordinate offers with replenishment', text: 'Nexvanta checks compatible packs, estimates cascade risk, and uses a joint optimization model to choose replenishment and substitution quotas under constraints. Simple inventory and similarity policies still make useful baselines because they are easier to reason about and can win on particular outcomes.' },
      { title: 'Compare policies on the same demand', text: 'The SimPy evaluation repeats matched demand scenarios and reports multiple outcomes. In normal demand, the inventory heuristic led the experimental optimizer on mean synthetic profit. The comparison shows where a more elaborate policy may help and where its extra complexity has yet to pay off.' },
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
      { title: 'Make searchable a distinct state', text: 'A successful upload tells a user that the system has received a document. It says little about whether questions can be answered. MediGuide records a background indexing job and makes the document searchable when the index is ready, even while the separate summary worker is still running.' },
      { title: 'Scope retrieval before generating', text: 'The application checks which documents a user can access before searching the vector index. It sends numbered excerpts to the model, streams the answer, and lets the user open the original page from a citation. This gives an answer a path back to the evidence.' },
      { title: 'Measure the part that changed', text: 'The local benchmark covers text extraction, chunking, index writes and polling for readiness. It uses deterministic substitutions for external services. That makes it useful for comparing worker wake-up behavior while leaving live provider latency and answer quality as separate questions.' },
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
