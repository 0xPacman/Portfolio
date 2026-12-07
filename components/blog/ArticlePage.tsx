import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight, Clock, Languages } from 'lucide-react'
import { articleAlternates, articleLanguage, articlePath, getAllPosts, getPost, getPostMeta, getTranslation, type Locale } from '@/lib/blog'
import { socialMetadata } from '@/lib/metadata'
import { articleStructuredData, generateJSONLD } from '@/lib/schema'
import { articleShareImagePath } from '@/lib/social-image-paths'
import { absoluteUrl, AUTHOR_NAME, sectionPages } from '@/lib/site'
import { TocNav } from '@/components/blog/TocNav'
import { ArticleLightbox } from '@/components/blog/ArticleLightbox'
import styles from './Journal.module.css'

export function staticParams(locale: Locale) {
  return getAllPosts(locale).map((p) => ({ slug: p.slug }))
}

interface ArticlePageProps {
  slug: string
  locale: Locale
}

/** Shared server view for EN and localized article pages. */
export function ArticleView({ slug, locale }: ArticlePageProps) {
  const post = getPost(slug, locale)
  if (!post) notFound()
  const { meta, html, toc } = post
  const translation = getTranslation(slug, locale)
  const rtl = locale === 'ar'
  const archive = getAllPosts(locale)
  const nextPost = archive.length > 1 ? archive[(archive.findIndex((entry) => entry.slug === slug) + 1) % archive.length] : undefined
  const dateLabel = new Intl.DateTimeFormat(rtl ? 'ar-MA' : 'en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(meta.date))

  const words = html.replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean).length
  const readingTime = Math.max(1, Math.round(words / 200))

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={generateJSONLD(articleStructuredData(meta, words, readingTime))}
      />

      <ArticleLightbox key={`${locale}/${slug}`} rtl={rtl} />

      <article
        className={`page-container page-content ${styles.reader}`}
        dir={rtl ? 'rtl' : 'ltr'}
        lang={articleLanguage(locale)}
      >
        <div className={styles.readerNav}>
          <Link href={sectionPages.blog.path} className={styles.backLink}>
            <ArrowLeft size={15} aria-hidden="true" /> {rtl ? 'جميع المقالات' : 'All field notes'}
          </Link>
          {translation && (
            <Link href={articlePath(translation.slug, translation.locale)} className={styles.translationLink}
              lang={articleLanguage(translation.locale)} hrefLang={articleLanguage(translation.locale)}>
              <Languages size={15} aria-hidden="true" /> {rtl ? 'Read in English' : 'اقرا بالدارجة'}
            </Link>
          )}
        </div>
        <header className={styles.articleHeader}>
          <div className={styles.tags} dir="ltr">
            {meta.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          <h1>{meta.title}</h1>
          <div className={styles.byline}>
            <Link href={sectionPages.home.path}>{rtl ? 'أحمد جداني' : AUTHOR_NAME}</Link>
            <time dateTime={meta.date}>{dateLabel}</time>
            <span><Clock size={13} aria-hidden="true" /> {readingTime} {rtl ? 'دقايق للقراءة' : 'min read'}</span>
          </div>
        </header>
        <div className={styles.readingLayout}>
          <TocNav items={toc} rtl={rtl} />
          <div className={styles.readingColumn}>
            <div className={`blog-content ${styles.prose}`} dir={rtl ? 'rtl' : 'ltr'}
              dangerouslySetInnerHTML={{ __html: html }} />
            <aside className={styles.authorNote}>
              <h2>{rtl ? 'ملاحظة الكاتب' : 'Author’s note'}</h2>
              <p dir="auto">
                {meta.authorNote ?? (rtl
                  ? 'هاد المقال كيعكس التجربة والرأي ديالي. الذكاء الاصطناعي عاوني نصحح اللغة بحال كيفاش اللينتر كيعاون فمراجعة الكود. الأفكار ديالي، وحتى الأخطاء ديالي.'
                  : 'This article reflects personal experience and opinion. AI assisted with grammar the way a linter assists with code. The thinking is mine; so are any mistakes.')}
              </p>
            </aside>
            <div className={styles.articleFooter}>
              {nextPost && (
                <Link className={styles.nextArticle} href={articlePath(nextPost.slug, locale)}>
                  <span>{rtl ? 'المقال الموالي' : 'Read next'} <ArrowUpRight size={14} aria-hidden="true" /></span>
                  <strong>{nextPost.title}</strong>
                </Link>
              )}
              <Link href={sectionPages.blog.path} className={styles.backLink}>
                <ArrowLeft size={15} aria-hidden="true" /> {rtl ? 'جميع المقالات' : 'All field notes'}
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  )
}

export function articleMetadata(slug: string, locale: Locale): Metadata {
  const meta = getPostMeta(slug, locale)
  if (!meta) notFound()
  const path = articlePath(slug, locale)
  const languages = articleAlternates(slug, locale)
  const rtl = locale === 'ar'
  const social = socialMetadata({
    path,
    title: meta.title,
    description: meta.description,
    imagePath: articleShareImagePath(slug, locale),
    imageAlt: meta.title,
  })

  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: path, languages },
    ...social,
    openGraph: {
      ...social.openGraph,
      type: 'article',
      publishedTime: meta.date,
      modifiedTime: meta.updated,
      authors: [absoluteUrl(sectionPages.home.path)],
      tags: meta.tags,
      locale: rtl ? 'ar_MA' : 'en_US',
      alternateLocale: languages ? (rtl ? 'en_US' : 'ar_MA') : undefined,
    },
  }
}
