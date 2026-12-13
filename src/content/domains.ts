export const domains = [
  { id: 'ai-ml', label: 'AI / ML', summary: 'Models · Learning · Inference' },
  { id: 'bioinformatics-ml', label: 'Bioinformatics + ML', summary: 'Genomics · Data analysis' },
  { id: 'software', label: 'Software', summary: 'Systems · Tools · Reliability' },
  { id: 'robotics', label: 'Robotics', summary: 'Perception · Control' },
  { id: 'research', label: 'Research', summary: 'Experiments · Analysis' },
] as const

export type DomainId = typeof domains[number]['id']

export function domainDestination(id: DomainId) {
  return id === 'research' ? '/research' : `/projects?domain=${id}`
}
