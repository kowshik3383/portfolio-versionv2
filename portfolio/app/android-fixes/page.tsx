import type { Metadata } from 'next';
import Link from 'next/link';
import { Glow } from '@/components/portfolio/Design';
import { GENERAL_INFO } from '@/lib/data';
import { ArrowUpRight, Keyboard, Smartphone, Terminal } from 'lucide-react';
import KeyboardFixDemo from './KeyboardFixDemo';
import AppTriageWidget from '@/components/lab/AppTriageWidget';
import '../lab/lab.css';
import styles from './android-fixes.module.css';

const description =
    'React Native Android bug fixes from ₹5,000. Get help with broken screens, keyboard and layout issues, or failed APK builds.';

export const metadata: Metadata = {
    title: 'React Native Android Bug Fixes',
    description,
    alternates: { canonical: 'https://kowshikvalipireddy.site/android-fixes' },
    openGraph: {
        title: 'React Native Android Bug Fixes',
        description,
        url: 'https://kowshikvalipireddy.site/android-fixes',
    },
};

const emailBody = [
    'Hi Kowshik,',
    '',
    'What happens, and what should happen instead?',
    '',
    'Which Android version or device is affected?',
    '',
    'Screen recording or build log link (if available):',
    '',
].join('\n');

const emailUrl = `mailto:${GENERAL_INFO.email}?subject=${encodeURIComponent('React Native Android fix')}&body=${encodeURIComponent(emailBody)}`;

export default function AndroidFixesPage() {
    return (
        <>
            <section
                className={styles.hero}
                aria-labelledby="android-fixes-title"
            >
                <div className={styles.heroGrid}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            React Native &amp; Expo
                        </p>
                        <h1 id="android-fixes-title">
                            Stuck on an <em>Android bug?</em>
                        </h1>
                        <p className={styles.description}>
                            I fix broken screens, keyboard and layout issues,
                            and APK build failures.
                        </p>
                        <div className={styles.heroActions}>
                            <a
                                className={`btn ${styles.primaryButton}`}
                                href={emailUrl}
                            >
                                Send me your issue{' '}
                                <ArrowUpRight size={17} aria-hidden="true" />
                            </a>
                            <span className={styles.price}>
                                From <strong>₹5,000</strong>
                            </span>
                        </div>
                    </div>
                    <KeyboardFixDemo />
                </div>
            </section>
            <div className="page-wrap service-page">
                <section className="service-types" aria-label="Types of fixes">
                    <article className="c k">
                        <Smartphone
                            className={styles.serviceIcon}
                            aria-hidden="true"
                        />
                        <h2>Broken screens</h2>
                        <p>
                            Login links that do nothing, navigation that gets
                            stuck, or screens that work on one Android version
                            and fail on another.
                        </p>
                    </article>
                    <article className="c l">
                        <Keyboard
                            className={styles.serviceIcon}
                            aria-hidden="true"
                        />
                        <h2>Keyboard and layout</h2>
                        <p>
                            Save buttons hidden by the keyboard, controls under
                            the system bars, or forms that overflow on small
                            screens.
                        </p>
                    </article>
                    <article className="c p">
                        <Terminal
                            className={styles.serviceIcon}
                            aria-hidden="true"
                        />
                        <h2>APK build failures</h2>
                        <p>
                            Failed builds in GitHub Actions, Expo EAS, or
                            Gradle, including APKs that build but never appear
                            as artifacts.
                        </p>
                    </article>
                </section>
                <AppTriageWidget />
                <section className="gc service-process">
                    <Glow />
                    <div>
                        <h2>One issue, from report to verified fix.</h2>
                        <ol>
                            <li>
                                <strong>Send what you’re seeing.</strong> A
                                recording, build log, or a few steps to
                                reproduce it is enough to start.
                            </li>
                            <li>
                                <strong>Agree on scope and price.</strong> I’ll
                                confirm what I can fix and quote it before
                                starting.
                            </li>
                            <li>
                                <strong>Review the fix.</strong> You’ll get a
                                pull request and a short video showing the
                                result.
                            </li>
                        </ol>
                    </div>
                    <a className="ghost" href={emailUrl}>
                        Send me your issue ↗
                    </a>
                </section>
                <Link className="editorial-link" href="/#work">
                    See selected work ↗
                </Link>
            </div>
        </>
    );
}
