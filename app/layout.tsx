import type { Metadata } from 'next'
import { JetBrains_Mono, Space_Grotesk, IBM_Plex_Sans_Arabic } from 'next/font/google'
import './globals.css'
import React from 'react'
import { AUTHOR_NAME, sectionPages, SITE_URL } from '@/lib/site'

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '600', '700'],
  variable: '--font-arabic',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: sectionPages.home.title,
    template: `%s | ${AUTHOR_NAME}`,
  },
  authors: [{ name: AUTHOR_NAME, url: '/' }],
  creator: AUTHOR_NAME,
  icons: {
    icon: { url: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`dark ${jetbrainsMono.variable} ${spaceGrotesk.variable} ${ibmPlexSansArabic.variable}`}>
      <head>
        <meta name="theme-color" content="#181816" />
        {/* No-FOUC theme: dark is the default; apply a saved light preference before paint */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('theme')==='light'){document.documentElement.classList.remove('dark');document.querySelector('meta[name=theme-color]').content='#F2EEE8';}}catch(e){}",
          }}
        />
        <link rel="alternate" type="application/rss+xml" title="Ahmed Jadani | Blog" href="/feed.xml" />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased font-mono">
        {children}
      </body>
    </html>
  )
}
