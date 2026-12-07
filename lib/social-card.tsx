import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import type { PostMeta } from '@/lib/blog'
import { PUBLIC_WINDOWS } from '@/lib/window-shortcuts'
import { SOCIAL_IMAGE_SIZE, type ShareSection } from '@/lib/social-image-paths'

const PAPER = '#f8f5ee'
const CARD = '#eee8db'
const BORDER = '#d6c5ae'
const GRAPHITE = '#191815'
const INK = '#2a231d'
const SUBTLE = '#685e53'
const AMBER = '#a35611'
const GOLD = '#fac13c'
const MONO = 'JetBrains Mono'
const DISPLAY = 'Space Grotesk'
const ARABIC = 'IBM Plex Sans Arabic'

const assetsDirectory = join(process.cwd(), 'assets', 'social')
const fontFiles = {
  [MONO]: { file: 'jetbrains-mono-medium.ttf', weight: 500 },
  [DISPLAY]: { file: 'space-grotesk-bold.ttf', weight: 700 },
  [ARABIC]: { file: 'ibm-plex-sans-arabic-bold.ttf', weight: 700 },
} as const

const fontCache = new Map<keyof typeof fontFiles, Promise<ArrayBuffer>>()

function loadFont(name: keyof typeof fontFiles) {
  const { file, weight } = fontFiles[name]
  let data = fontCache.get(name)
  if (!data) {
    data = readFile(join(assetsDirectory, file)).then((buffer) => Uint8Array.from(buffer).buffer)
    fontCache.set(name, data)
  }
  return data.then((bytes) => ({ name, data: bytes, weight, style: 'normal' as const }))
}

const sections: Record<ShareSection, { title: string; subtitle: string }> = {
  about: { title: 'Ahmed Jadani', subtitle: 'Cloud Infrastructure Engineer' },
  skills: { title: 'Skills & experience', subtitle: 'VMware, OpenStack, automation, and operations' },
  projects: { title: 'Engineering projects', subtitle: 'Private cloud platforms and open-source tools' },
  blog: { title: 'Field notes', subtitle: 'Infrastructure, automation, and security' },
  contact: { title: 'Get in touch', subtitle: 'Cloud infrastructure projects and collaboration' },
}

function WindowBar({ section }: { section: ShareSection }) {
  return (
    <div style={{ display: 'flex', height: 61, alignItems: 'stretch', borderBottom: `1px solid ${BORDER}`, backgroundColor: CARD, fontFamily: MONO }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '0 28px', color: PAPER, backgroundColor: GRAPHITE, fontSize: 27 }}>
        <span style={{ color: GOLD }}>{'>_'}</span>
        <span>0xPacman</span>
      </div>
      {PUBLIC_WINDOWS.map((tab, index) => {
        const active = tab.id === section
        return (
          <div key={tab.id} style={{
            display: 'flex', alignItems: 'center', padding: '0 23px', fontSize: 22,
            borderRight: `1px solid ${BORDER}`, color: active ? AMBER : SUBTLE,
            borderBottom: `4px solid ${active ? AMBER : 'transparent'}`,
            backgroundColor: active ? '#f2debd' : CARD,
          }}>
            {`${index + 1}:${tab.id}${active ? '*' : ''}`}
          </div>
        )
      })}
    </div>
  )
}

function StatusBar({ section, post }: { section: ShareSection; post?: PostMeta }) {
  return (
    <div style={{
      display: 'flex', height: 57, alignItems: 'stretch', justifyContent: 'space-between',
      borderTop: `1px solid ${BORDER}`, backgroundColor: CARD, fontFamily: MONO, fontSize: 23,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
        <span style={{ display: 'flex', alignItems: 'center', alignSelf: 'stretch', backgroundColor: GRAPHITE, color: GOLD, padding: '0 28px' }}>0xpacman.com</span>
        <span style={{ color: AMBER }}>{`[main] ${section}`}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', paddingRight: 27, color: SUBTLE }}>
        {post ? `Ahmed Jadani  /  ${post.date}` : 'Casablanca, Morocco'}
      </div>
    </div>
  )
}

function SectionTitle({ section, portrait }: { section: ShareSection; portrait?: string }) {
  const { title, subtitle } = sections[section]
  return (
    <div style={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'space-between', padding: '0 52px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {portrait ? (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontFamily: MONO, color: AMBER, fontSize: 23, marginBottom: 13 }}>{'>_ whoami'}</div>
            <div style={{ display: 'flex', flexDirection: 'column', fontSize: 117, fontWeight: 700, letterSpacing: -8, lineHeight: 0.86 }}>
              <span>Ahmed</span>
              <span style={{ color: AMBER }}>Jadani</span>
            </div>
          </div>
        ) : (
          <div style={{ fontSize: 87, fontWeight: 700, letterSpacing: -5, lineHeight: 1 }}>{title}</div>
        )}
        <div style={{ fontSize: 36, fontWeight: 700, color: portrait ? INK : SUBTLE, marginTop: 22, letterSpacing: -1 }}>{subtitle}</div>
      </div>
      {portrait && (
        <div style={{ display: 'flex', position: 'relative', padding: 8, backgroundColor: CARD, border: `1px solid ${BORDER}` }}>
          {/* Satori draws the native image directly into the PNG. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={portrait} alt="" width={298} height={316} />
          <div style={{ display: 'flex', position: 'absolute', left: 23, top: 23, width: 20, height: 20, borderTop: '2px solid #fff0cc', borderLeft: '2px solid #fff0cc' }} />
          <div style={{ display: 'flex', position: 'absolute', right: 23, bottom: 23, width: 20, height: 20, borderRight: '2px solid #fff0cc', borderBottom: '2px solid #fff0cc' }} />
        </div>
      )}
    </div>
  )
}

function ArabicHeadline({ title }: { title: string }) {
  // The bundled renderer shapes each Arabic word but doesn't reliably place
  // mixed-script text. Keep Latin phrases together and place the words from the right.
  const words = title.replace(/\u0640/g, '').match(/[A-Za-z0-9][\w.-]*(?: [A-Za-z0-9][\w.-]*)*|[^\s]+/g) ?? []
  const lines: string[][] = [[]]
  let lineLength = 0
  for (const word of words) {
    if (lineLength && lineLength + word.length > 31) {
      lines.push([])
      lineLength = 0
    }
    lines[lines.length - 1].push(word)
    lineLength += word.length + 1
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', width: '100%', fontFamily: ARABIC, fontSize: 59, fontWeight: 700, lineHeight: 1.25 }}>
      {lines.map((line, lineIndex) => (
        <div key={lineIndex} style={{ display: 'flex', gap: 15 }}>
          {[...line].reverse().map((word, wordIndex) => {
            const prefix = word.startsWith('(') ? ')' : ''
            const punctuation = word.match(/[:،)]$/)?.[0] ?? ''
            const suffix = punctuation === ')' ? '(' : punctuation
            const text = word.slice(prefix.length, word.length - punctuation.length)
            return (
              <div key={wordIndex} style={{ display: 'flex', whiteSpace: 'nowrap' }}>
                {suffix && <span>{suffix}</span>}
                <span>{text}</span>
                {prefix && <span>{prefix}</span>}
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}

function ArticleTitle({ post }: { post: PostMeta }) {
  const arabic = post.locale === 'ar'
  const topic = post.tags[0]?.replaceAll('-', ' ')
  const label = arabic ? 'دارجة' : topic?.toUpperCase()
  const separator = post.title.indexOf(': ')
  const subtitle = separator > 0 && separator <= 38 ? post.title.slice(separator + 2) : ''
  const headline = subtitle ? post.title.slice(0, separator + 1) : post.title
  return (
    <div style={{ display: 'flex', flex: 1, flexDirection: 'column', justifyContent: 'center', alignItems: arabic ? 'flex-end' : 'stretch', padding: '0 52px' }}>
      {label && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 13, alignSelf: arabic ? 'flex-end' : 'flex-start', fontFamily: arabic ? ARABIC : MONO, color: AMBER, fontSize: 26, marginBottom: 16, letterSpacing: arabic ? 0 : 2 }}>
          <span style={{ display: 'flex', width: 17, height: 17, backgroundColor: AMBER }} />
          <span>{label}</span>
        </div>
      )}
      {arabic ? <ArabicHeadline title={post.title} /> : (
        <div style={{ display: 'flex', flexDirection: 'column', fontWeight: 700 }}>
          <div style={{ fontSize: headline.length > 80 ? 68 : 77, letterSpacing: -3.5, lineHeight: 1.05 }}>{headline}</div>
          {subtitle && (
            <div style={{ fontSize: subtitle.length > 62 ? 58 : 65, letterSpacing: -2.5, lineHeight: 1.09, marginTop: 5 }}>
              {subtitle}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export async function renderSocialCard(section: ShareSection, post?: PostMeta) {
  const fonts = await Promise.all([loadFont(MONO), loadFont(post?.locale === 'ar' ? ARABIC : DISPLAY)])
  const portrait = section === 'about'
    ? `data:image/jpeg;base64,${await readFile(join(assetsDirectory, 'portrait.jpg'), 'base64')}`
    : undefined

  return new ImageResponse(
    <div style={{ display: 'flex', width: '100%', height: '100%', padding: 27, backgroundColor: CARD, color: INK, fontFamily: DISPLAY }}>
      <div style={{ display: 'flex', width: '100%', height: '100%', flexDirection: 'column', border: `1px solid ${BORDER}`, backgroundColor: PAPER }}>
        <WindowBar section={section} />
        <div style={{ display: 'flex', flex: 1 }}>
          {post ? <ArticleTitle post={post} /> : <SectionTitle section={section} portrait={portrait} />}
        </div>
        <StatusBar section={section} post={post} />
      </div>
    </div>,
    { ...SOCIAL_IMAGE_SIZE, fonts },
  )
}
