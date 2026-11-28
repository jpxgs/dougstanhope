import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { themeInitScript } from '../lib/theme'
import './globals.css'

// The site's public address. Used for the canonical URL and share previews.
// Set SITE_URL in the hosting provider when the site moves to its own domain,
// for example SITE_URL=https://www.dougstanhope.com
const siteUrl = process.env.SITE_URL || 'https://dougstanhope.vercel.app'

const siteTitle = 'Doug Stanhope | Stand-up, Books, Podcast & Archive'
const siteDescription =
  'A local archive of Doug Stanhope’s stand-up, books, podcast notes, and press history.'
const shareImage = {
  url: '/images/stanhope/hero.webp',
  width: 1200,
  height: 675,
  alt: 'Doug Stanhope performing stand-up on stage',
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Doug Stanhope',
    title: siteTitle,
    description: siteDescription,
    images: [shareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: [shareImage],
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: '#f1ecdf',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
