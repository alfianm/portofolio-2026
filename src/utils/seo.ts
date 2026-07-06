export const SITE = {
  name: 'Alfian Maulana',
  role: 'Fullstack Developer',
  url: 'https://alfianmaulana.dev',
  handle: '@alfianmaulana',
  defaultImage: '/og-image.svg',
} as const

/** Helper meta tag SEO (dipakai di head route). */
export function seo({
  title,
  description,
  keywords,
  image = SITE.defaultImage,
}: {
  title: string
  description?: string
  keywords?: string
  image?: string
}) {
  const tags = [
    { title },
    { name: 'description', content: description },
    { name: 'keywords', content: keywords },
    { name: 'author', content: SITE.name },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:creator', content: SITE.handle },
    { name: 'twitter:site', content: SITE.handle },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:image', content: image },
    { property: 'og:type', content: 'website' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:image', content: image },
    { property: 'og:site_name', content: `${SITE.name} — ${SITE.role}` },
  ]
  return tags
}
