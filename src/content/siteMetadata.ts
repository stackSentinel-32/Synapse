import { publishedArticles } from './articles.ts'
import { profile } from './profile.ts'
import { projects } from './projects.ts'
import { papers } from './research.ts'

export const siteName = 'Piyush Madheshiya · Synapse'
export const sharingImage = '/images/synapse-social.png'
export const homepageDescription = 'Piyush Madheshiya, an ECE undergraduate at IIITDM Jabalpur. Engineering projects and notes on machine learning, computational biology, software, and robotics.'

const pages = [
  { path: '/', title: 'Piyush Madheshiya | Synapse', description: homepageDescription },
  { path: '/about', title: 'About', description: 'Education, experience, and research interests of Piyush Madheshiya.' },
  { path: '/projects', title: 'Projects', description: 'Search twelve engineering case studies in AI, software, computational biology, and robotics.' },
  { path: '/hackathons', title: 'Hackathons and achievements', description: 'Competition projects and verified achievements, including Flipkart GRiD 8.0 National Semi-Finalist.' },
  { path: '/research', title: 'Research notebook', description: 'Experiments in computational biology and medical imaging, with a suggested reading library.' },
  { path: '/blog', title: 'Engineering notes', description: 'Source-backed notes on evaluation, inventory models, and document retrieval.' },
  { path: '/resume', title: 'Résumé', description: 'Professional summary, education, technical capabilities, and experience.' },
  { path: '/contact', title: 'Contact', description: 'Public contact details and profiles for Piyush Madheshiya.' },
  ...projects.map((item) => ({ path: `/projects/${item.slug}`, title: item.name, description: item.description ?? homepageDescription })),
  ...papers.map((paper) => ({ path: `/research/${paper.slug}`, title: paper.title, description: paper.summary })),
  ...publishedArticles.map((note) => ({ path: `/blog/${note.slug}`, title: note.title, description: note.summary })),
]

export const publicPages = pages

export function metadataFor(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const page = pages.find((entry) => entry.path === path)
  return {
    path,
    title: path === '/' ? pages[0].title : `${page?.title ?? 'Page not found'} | Synapse`,
    description: page?.description ?? 'This page is unavailable on the Synapse portfolio.',
    indexable: Boolean(page),
  }
}

export function personData(origin: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: origin + '/',
    image: origin + profile.portrait.src,
    affiliation: { '@type': 'CollegeOrUniversity', name: profile.institutionFull },
    sameAs: ['https://github.com/stackSentinel-32', 'https://www.linkedin.com/in/piyush-madheshiya-62aa78340/'],
  }
}
