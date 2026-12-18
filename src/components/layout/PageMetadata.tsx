import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { metadataFor, personData, sharingImage } from '../../content/siteMetadata'

function setMeta(name: string, value: string, attribute = 'name') {
  const selector = `meta[${attribute}="${name}"]`
  const existing = document.querySelector<HTMLMetaElement>(selector)
  const element = existing ?? document.createElement('meta')
  element.setAttribute(attribute, name)
  element.content = value
  if (!existing) document.head.append(element)
}

export function PageMetadata() {
  const { pathname } = useLocation()
  const previousPath = useRef(pathname)
  useEffect(() => {
    const page = metadataFor(pathname)
    const origin = document.querySelector<HTMLMetaElement>('meta[name="synapse-origin"]')?.content
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    const person = document.getElementById('synapse-person')
    document.title = page.title
    setMeta('description', page.description)
    setMeta('robots', origin && page.indexable ? 'index, follow' : 'noindex, follow')
    for (const [property, value] of [['og:title', page.title], ['og:description', page.description]]) {
      setMeta(property, value, 'property')
    }
    setMeta('twitter:title', page.title)
    setMeta('twitter:description', page.description)
    if (origin && page.indexable) {
      const link = canonical ?? document.createElement('link')
      link.rel = 'canonical'
      link.href = origin + page.path
      if (!canonical) document.head.append(link)
      setMeta('og:url', link.href, 'property')
      setMeta('og:image', origin + sharingImage, 'property')
      setMeta('og:image:alt', 'Synapse · Portfolio of Piyush Madheshiya', 'property')
      setMeta('twitter:image', origin + sharingImage)
    } else {
      canonical?.remove()
      document.querySelectorAll('meta[property="og:url"], meta[property="og:image"], meta[property="og:image:alt"], meta[name="twitter:image"]')
        .forEach((meta) => meta.remove())
    }

    if (origin && page.path === '/') {
      const script = person ?? document.createElement('script')
      script.id = 'synapse-person'
      script.setAttribute('type', 'application/ld+json')
      script.textContent = JSON.stringify(personData(origin))
      if (!person) document.head.append(script)
    } else {
      person?.remove()
    }

    if (previousPath.current !== pathname) {
      previousPath.current = pathname
      if (window.scrollY !== 0) window.scrollTo(0, 0)
      document.getElementById('main-content')?.focus({ preventScroll: true })
    }
  }, [pathname])
  return null
}
