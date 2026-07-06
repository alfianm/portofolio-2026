/// <reference types="vite/client" />
import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { DefaultCatchBoundary } from '~/components/DefaultCatchBoundary'
import { NotFound } from '~/components/NotFound'
import { ThemeProvider, themeInitScript } from '~/components/theme/ThemeProvider'
import { Navbar } from '~/components/shared/Navbar'
import { Footer } from '~/components/shared/Footer'
import { ScrollProgress } from '~/components/shared/ScrollProgress'
import { SITE, seo } from '~/utils/seo'
import appCss from '~/styles/app.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#0a0e17', media: '(prefers-color-scheme: dark)' },
      { name: 'theme-color', content: '#f5f7fc', media: '(prefers-color-scheme: light)' },
      ...seo({
        title: `${SITE.name} — ${SITE.role} | Laravel · Filament · PHP`,
        description:
          'Portfolio Alfian Maulana — fullstack developer 6+ tahun (Laravel, Filament, PHP). Membangun sistem internal enterprise di PLN Indonesia Power dan aplikasi web untuk berbagai industri.',
        keywords:
          'Alfian Maulana, fullstack developer, Laravel, Filament, Livewire, PHP, MySQL, PostgreSQL, web developer Indonesia',
      }),
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap',
      },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'manifest', href: '/site.webmanifest' },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <HeadContent />
      </head>
      <body>
        <ThemeProvider>
          <ScrollProgress />
          <Navbar />
          <main id="content">{children}</main>
          <Footer />
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}
