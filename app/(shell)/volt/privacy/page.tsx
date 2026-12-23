import type { Metadata } from 'next'
import Link from 'next/link'
import { Fragment } from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { TocNav } from '@/components/blog/TocNav'
import styles from '@/components/blog/Journal.module.css'
import { AUTHOR_NAME, sectionPages } from '@/lib/site'

const title = 'Volt privacy policy'

export const metadata: Metadata = {
  title,
  description: 'How Volt stores battery readings on Android, handles bug reports and uses Google AdMob.',
  alternates: { canonical: '/volt/privacy/' },
  referrer: 'no-referrer',
}

const sections = [
  {
    id: 'who-runs-volt',
    text: 'Who runs Volt',
    body: (
      <p>
        Ahmed Jadani (0xPacman) develops Volt, an Android battery monitor. You can use it without an account. For privacy questions or requests, email <a href="mailto:ahmed.jadani@0xpacman.com">ahmed.jadani@0xpacman.com</a>.
      </p>
    ),
  },
  {
    id: 'battery-readings',
    text: 'Battery readings',
    body: (
      <p>
        While Volt is visible, it reads battery level, charging state, current, voltage, temperature and related device information from Android. Volt uses these readings to show power, charts and charging sessions. Your battery history stays in private app storage on your device. Volt does not send that history to the developer or to advertisers.
      </p>
    ),
  },
  {
    id: 'home-screen-widget',
    text: 'Home screen widget',
    body: (
      <p>
        If you add the widget, Volt also reads battery information when the app is off screen. Live updates are on by default. A foreground service checks the readings every two seconds while the screen is on and unlocked, including when you use other apps. These widget readings stay on your phone and are not added to your battery history. You can turn off live updates in Volt settings to use periodic updates instead. Removing the last widget stops the service.
      </p>
    ),
  },
  {
    id: 'storage-and-deletion',
    text: 'Storage and deletion',
    body: (
      <p>
        Volt shows the last 24 hours and removes older readings when saving new samples. Display preferences stay on the device until you change or clear them. To erase local readings and preferences, clear the storage for Volt in Android settings or uninstall the app.
      </p>
    ),
  },
  {
    id: 'advertising-and-consent',
    text: 'Advertising and consent',
    body: (
      <p>
        The Play version checks for consent requirements through Google’s User Messaging Platform at startup. The Battery tab may request a non-personalized banner from Google AdMob. Google and its advertising partners may process your consent choices, IP address and approximate location, app and ad interactions, crash logs, diagnostics, and device or account identifiers including the advertising ID.
      </p>
    ),
  },
  {
    id: 'how-google-uses-data',
    text: 'How Google uses data',
    body: (
      <p>
        Google uses these data to deliver and measure ads, analyze performance, prevent fraud and keep its services secure. Google Mobile Ads encrypts data in transit using TLS. Where available, open About and select Ad privacy choices to review your preferences. You can also manage your advertising ID in Android settings.
      </p>
    ),
  },
  {
    id: 'bug-reports',
    text: 'Bug reports',
    body: (
      <p>
        Report a bug opens an email draft without attaching battery readings. If you send the email, the developer receives your email address and anything you include. The developer keeps support messages only as long as needed to resolve your issue and handle follow-up. Contact <a href="mailto:ahmed.jadani@0xpacman.com">ahmed.jadani@0xpacman.com</a> to request deletion of a support message.
      </p>
    ),
  },
]

export default function VoltPrivacyPage() {
  return (
    <article className={`page-container page-content ${styles.reader}`} aria-labelledby="policy-title">
      <div className={styles.readerNav}>
        <Link href={sectionPages.home.path} className={styles.backLink}>
          <ArrowLeft size={15} aria-hidden="true" /> 0xPacman
        </Link>
      </div>
      <header className={styles.articleHeader}>
        <div className={styles.tags}><span>Android</span><span>Volt</span></div>
        <h1 id="policy-title">{title}</h1>
        <div className={styles.byline}>
          <Link href={sectionPages.home.path}>{AUTHOR_NAME}</Link>
          <time dateTime="2026-12-23">23 December 2026</time>
        </div>
      </header>
      <div className={styles.readingLayout}>
        <TocNav items={sections.map(({ id, text }) => ({ id, text }))} rtl={false} />
        <div className={styles.readingColumn}>
          <div className={`blog-content ${styles.prose}`}>
            {sections.map(({ id, text, body }) => (
              <Fragment key={id}>
                <h2 id={id}>{text}</h2>
                {body}
              </Fragment>
            ))}
          </div>
          <footer className={styles.articleFooter}>
            <a className={styles.backLink} href="https://policies.google.com/technologies/partner-sites">
              How Google uses data <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a className={styles.backLink} href="https://policies.google.com/technologies/retention">
              Google’s data retention <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </footer>
        </div>
      </div>
    </article>
  )
}
