import type { Metadata } from 'next'
import { shareImagePath, SOCIAL_IMAGE_SIZE } from '@/lib/social-image-paths'
import { AUTHOR_NAME, sectionPages, SITE_NAME } from '@/lib/site'

interface SocialPage {
  path: string
  title: string
  description: string
  imagePath: string
  imageAlt: string
}

export function socialMetadata({ path, title, description, imagePath, imageAlt }: SocialPage) {
  return {
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      images: [{ url: imagePath, alt: imageAlt, type: 'image/png', ...SOCIAL_IMAGE_SIZE }],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title,
      description,
      images: [{ url: imagePath, alt: imageAlt }],
    },
  }
}

export function sectionMetadata(section: keyof typeof sectionPages): Metadata {
  const { path, title, description } = sectionPages[section]
  const social = socialMetadata({
    path,
    title: section === 'home' ? title : `${title} | ${AUTHOR_NAME}`,
    description,
    imagePath: shareImagePath(section === 'home' ? 'about' : section),
    imageAlt: `${title} on a 0xPacman terminal-style card`,
  })

  return {
    title: section === 'home' ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    ...social,
    openGraph: { ...social.openGraph, type: 'website', locale: 'en_US' },
  }
}
