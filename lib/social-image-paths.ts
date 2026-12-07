import type { Locale } from '@/lib/blog'

export const SHARE_SECTIONS = ['about', 'skills', 'projects', 'blog', 'contact'] as const
export type ShareSection = (typeof SHARE_SECTIONS)[number]

export const SOCIAL_IMAGE_SIZE = { width: 1200, height: 630 }

// A new path lets social scrapers pick up the new art without reusing the old PNG.
const SHARE_ROOT = '/share/v2'

export function shareImagePath(section: ShareSection) {
  return `${SHARE_ROOT}/${section}.png`
}

export function articleShareImagePath(slug: string, locale: Locale) {
  const directory = locale === 'ar' ? 'blog/ar' : 'blog'
  return `${SHARE_ROOT}/${directory}/${encodeURIComponent(slug)}.png`
}
