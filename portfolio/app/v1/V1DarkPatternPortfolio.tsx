'use client';

import type { CSSProperties } from 'react';
import { Fragment, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Glow, RoundLink } from '@/components/portfolio/Design';
import HomeMotion from '@/app/_components/HomeMotion';
import profile from '@/data/profile.json';

const intro =
    'I’ve spent two years shipping health, AI, and developer-tool products across web and mobile with Next.js, React Native, Node.js, and PostgreSQL.';

export default function V1DarkPatternPortfolio() {
    // #1 False Urgency: resetting countdown
    const [secondsLeft, setSecondsLeft] = useState(179);

    // #2 Basket Sneaking + #8 Drip Pricing
    const [addons, setAddons] = useState({
        polish: true,
        audit: true,
    });
    const [showFees, setShowFees] = useState(false);

    // #3 Confirm Shaming toast
    const [declineToast, setDeclineToast] = useState<string | null>(null);

    // #4 Forced Action gate
    const [gateUnlocked, setGateUnlocked] = useState(false);
    const [favStack, setFavStack] = useState('');

    // #5 Subscription Trap
    const [subscribed, setSubscribed] = useState(false);
    const [unsubStep, setUnsubStep] = useState<0 | 1 | 2>(0);

    // #7 Bait & Switch reveal
    const [resumeRevealed, setResumeRevealed] = useState(false);

    // #10 Nagging toast
    const [nagVisible, setNagVisible] = useState(false);
    const [nagDismissedForever, setNagDismissedForever] = useState(false);

    // #11 Trick Question
    const [trickChecked, setTrickChecked] = useState(true);

    useEffect(() => {
        const t = window.setInterval(() => {
            setSecondsLeft((s) => (s <= 1 ? 179 : s - 1));
        }, 1000);
        return () => window.clearInterval(t);
    }, []);

    useEffect(() => {
        if (nagDismissedForever) return;
        const t = window.setTimeout(() => {
            setNagVisible(true);
        }, 4000);
        return () => window.clearTimeout(t);
    }, [nagDismissedForever]);

    const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
    const secs = String(secondsLeft % 60).padStart(2, '0');

    return (
        <div className="home-reference">
            <HomeMotion />

            <header className="hero" id="v1-hero">
                {/* #1 False Urgency bar */}
                <div
                    className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-2.5"
                    style={{
                        background: 'rgba(255, 255, 255, 0.72)',
                        borderColor: '#b9b6db',
                        backdropFilter: 'blur(10px)',
                    }}
                >
                    <span
                        style={{
                            fontFamily: 'var(--m)',
                            fontSize: 11,
                            fontWeight: 600,
                            color: 'var(--pur)',
                        }}
                    >
                        ● ONLY 1 SLOT LEFT THIS QUARTER · OFFER EXPIRES IN {mins}:{secs}
                    </span>

                    <Link
                        href="/"
                        className="editorial-link"
                        style={{ fontSize: 12 }}
                    >
                        View main portfolio ↗
                    </Link>
                </div>

                <h1>
                    <span className="ln">
                        <span>
                            Building <em>apps</em> that
                        </span>
                    </span>
                    <span className="ln">
                        <span>
                            feel instant{' '}
                            <span className="pill">
                                <u aria-hidden="true">(</u>
                                <span className="av">
                                    <Image
                                        src="/kowshik-valipireddy.png"
                                        width={34}
                                        height={34}
                                        alt="Kowshik Valipireddy"
                                    />
                                    <Image
                                        src="/logo/react-native.svg"
                                        width={34}
                                        height={34}
                                        alt=""
                                    />
                                    <Image
                                        src="/logo/next.png"
                                        width={34}
                                        height={34}
                                        alt=""
                                    />
                                </span>
                                <span>
                                    I’m a{' '}
                                    <b>full-stack &amp; React Native engineer</b>{' '}
                                    shipping web and mobile products.
                                </span>
                                <u aria-hidden="true">)</u>
                            </span>
                        </span>
                    </span>
                </h1>

                <div className="gc intro">
                    <Glow />
                    <p className="rv">
                        {intro.split(' ').map((word, index) => (
                            <Fragment key={index}>
                                <span>{word}</span>{' '}
                            </Fragment>
                        ))}
                    </p>

                    <div className="flex flex-wrap items-center gap-4">
                        <RoundLink href="#hire-scope" label="Hire Kowshik" />
                        {/* #7 Bait & Switch */}
                        <button
                            type="button"
                            onClick={() => setResumeRevealed(true)}
                            className="btn"
                        >
                            Download 100-Page Architecture Bible ↗
                        </button>
                        {/* #3 Confirm Shaming + #6 Interface Interference */}
                        <button
                            type="button"
                            onClick={() =>
                                setDeclineToast(
                                    'Bold choice. Enjoy 12 FPS jank and layout shifts!',
                                )
                            }
                            style={{
                                background: 'none',
                                border: 0,
                                fontSize: 11,
                                color: '#6b6885',
                                textDecoration: 'underline',
                                cursor: 'pointer',
                            }}
                        >
                            No thanks, I prefer 12 FPS jank &amp; layout shifts
                        </button>
                    </div>

                    {resumeRevealed && (
                        <div
                            className="mt-5 rounded-2xl border p-4 text-sm"
                            style={{
                                background: 'var(--lav2)',
                                borderColor: '#b9b6db',
                            }}
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <p className="font-semibold text-[var(--ink)]">
                                        Nobody reads 100 pages.
                                    </p>
                                    <p className="mt-1 text-xs text-[#43405c]">
                                        Here’s my crisp 1-page engineering resume instead:
                                    </p>
                                    <Link
                                        href="/resume"
                                        className="editorial-link mt-2 inline-block text-xs"
                                    >
                                        Open Resume ↗
                                    </Link>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setResumeRevealed(false)}
                                    className="editorial-chip"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>
                    )}

                    <div className="stats">
                        <div>
                            <b data-n="2">
                                <span>2</span>
                                <sup>+</sup>
                            </b>
                            <small>years in production</small>
                        </div>
                        <div>
                            <b data-n="30">
                                <span>30</span>
                                <sup>+</sup>
                            </b>
                            <small>Next.js pages shipped</small>
                        </div>
                        <div>
                            <b data-n="1.5" data-d="1">
                                <span>1.5</span>
                                <sup>k+</sup>
                            </b>
                            <small>Figma plugin installs</small>
                        </div>
                        <div>
                            <b data-n="4">
                                <span>4</span>
                            </b>
                            <small>live products &amp; tools</small>
                        </div>
                    </div>
                </div>
            </header>

            {/* BENTO WORK SECTION (#9 Disguised Ad on card 01) */}
            <section className="bento" id="work" aria-label="Selected work">
                <article className="c k">
                    <div>
                        <small>( 01 ) · Sponsored · Featured Tool</small>
                        <Image
                            loading="lazy"
                            className="shot"
                            width={800}
                            height={500}
                            src="/c96141d7cf5528a042ffdc81b2207244be355d8d.png"
                            alt="Figma to Code plugin"
                        />
                    </div>
                    <div>
                        <h3>Figma to Code</h3>
                        <p>
                            A Figma plugin that turns frames and Auto Layouts
                            into clean HTML, Tailwind (v3 &amp; v4), React JSX and
                            Next.js projects, fully offline.
                        </p>
                        <div className="tags">
                            TypeScript · Figma Plugin API · Tailwind CSS
                        </div>
                        <div className="lk">
                            <a href="https://www.figma.com/community/plugin/1670837309887282952/figma-to-code-html-tailwind-react">
                                Live preview
                            </a>
                            <Link href="/projects/figma-to-code-plugin">
                                Case study
                            </Link>
                        </div>
                    </div>
                </article>

                <article className="c g1" data-px=".1">
                    <div>
                        <small>( 02 )</small>
                        <Image
                            loading="lazy"
                            className="shot"
                            width={800}
                            height={500}
                            src="/image%20(6).png"
                            alt="AI Technical Interviewer"
                        />
                    </div>
                    <div>
                        <h3>AI Technical Interviewer</h3>
                        <p>
                            A voice-first evaluation platform that speaks aloud,
                            watches keystrokes live over WebSockets, offers
                            hints and outputs a hiring scorecard.
                        </p>
                        <div className="tags">
                            Next.js 15 · WebSockets · Monaco Editor
                        </div>
                        <div className="lk">
                            <a href="https://ai-interviewer-ten-delta.vercel.app/">
                                Live preview
                            </a>
                            <Link href="/projects/ai-technical-interviewer">
                                Case study
                            </Link>
                        </div>
                    </div>
                </article>

                <article className="c l">
                    <div>
                        <small>( 03 )</small>
                        <Image
                            loading="lazy"
                            className="shot"
                            width={800}
                            height={500}
                            src="/image%20(5).png"
                            alt="HealthTrack Analytics Platform"
                        />
                    </div>
                    <div>
                        <h3>HealthTrack Analytics</h3>
                        <p>
                            A full-stack health dashboard with onboarding, meal
                            planning, hydration and sleep logs, and interactive
                            progress charts.
                        </p>
                        <div className="tags">
                            Next.js 15 · Prisma · PostgreSQL · Recharts
                        </div>
                        <div className="lk">
                            <a href="https://tracker-mocha-ten.vercel.app/">
                                Live preview
                            </a>
                            <Link href="/projects/healthtrack-analytics-platform">
                                Case study
                            </Link>
                        </div>
                    </div>
                </article>

                <article className="c p" data-px=".1">
                    <div>
                        <small>( 04 )</small>
                        <Image
                            loading="lazy"
                            className="shot"
                            width={800}
                            height={500}
                            src="/image%20(4).png"
                            alt="Antique Journal"
                        />
                    </div>
                    <div>
                        <h3>Antique Journal</h3>
                        <p>
                            A tactile journal pairing leather-bound warmth with
                            AI semantic recall, mood tracking and zero-knowledge
                            client encryption.
                        </p>
                        <div className="tags">
                            Next.js 15 · Vector embeddings · Client encryption
                        </div>
                        <div className="lk">
                            <a href="https://antique-journal2.vercel.app/">
                                Live preview
                            </a>
                            <Link href="/projects/antique-journal-ai-sanctuary">
                                Case study
                            </Link>
                        </div>
                    </div>
                </article>
            </section>

            {/* SCROLL-PINNED PURPLE BLOB SECTION matching / route */}
            <section className="pin" id="why-kowshik" aria-label="Why hire Kowshik">
                <div className="stick">
                    <div className="blob" aria-hidden="true"></div>
                    <div className="bt">
                        <h2>
                            <span>One engineer</span>
                            <br />
                            who ships web, mobile
                            <br />
                            &amp; AI end-to-end.
                        </h2>
                    </div>
                    <div
                        className="gl"
                        style={{ '--x': '-70px' } as CSSProperties}
                    >
                        <b>2+</b>
                        <span>
                            years shipping production Next.js, React Native &amp;
                            Node.js apps — from UI to App Store.
                        </span>
                    </div>
                    <div
                        className="gl"
                        style={{ '--x': '70px' } as CSSProperties}
                    >
                        <b>1.5k+</b>
                        <span>
                            Figma plugin installs &amp; 30+ Next.js pages
                            shipped in production.
                        </span>
                    </div>
                </div>
            </section>

            {/* #4 FORCED ACTION (SKIPPABLE) + EXPERIENCE */}
            <section className="page-wrap py-12" id="experience">
                <h2 className="mb-6 text-3xl font-light tracking-tight">
                    Work experience
                </h2>

                {!gateUnlocked ? (
                    <div
                        className="rounded-3xl border p-7"
                        style={{
                            background: 'var(--grey)',
                            borderColor: '#d8d5f2',
                        }}
                    >
                        <h3 className="text-xl font-normal">
                            Tell me your favorite framework to unlock my experience
                        </h3>
                        <div className="mt-4 flex flex-wrap items-center gap-3">
                            <input
                                type="text"
                                value={favStack}
                                onChange={(e) => setFavStack(e.target.value)}
                                placeholder="e.g. Next.js, React Native..."
                                className="rounded-xl border border-[#dcdcea] bg-white px-4 py-2.5 text-sm outline-none focus:border-[var(--pur)]"
                            />
                            <button
                                type="button"
                                onClick={() => setGateUnlocked(true)}
                                className="btn"
                            >
                                Unlock Experience ↗
                            </button>
                            <button
                                type="button"
                                onClick={() => setGateUnlocked(true)}
                                className="editorial-link text-xs"
                                style={{
                                    background: 'none',
                                    borderTop: 0,
                                    borderLeft: 0,
                                    borderRight: 0,
                                    cursor: 'pointer',
                                }}
                            >
                                Skip →
                            </button>
                        </div>
                    </div>
                ) : (
                    <section className="bento" style={{ paddingInline: 0 }}>
                        {profile.experience.roles.map((role, idx) => (
                            <article
                                key={role.company}
                                className={idx === 0 ? 'c k' : 'c g1'}
                            >
                                <div>
                                    <small>{role.period}</small>
                                </div>
                                <div>
                                    <h3>
                                        {role.company}
                                        <br />
                                        {role.title}
                                    </h3>
                                    <p>{role.highlights[0]}</p>
                                </div>
                            </article>
                        ))}
                    </section>
                )}
            </section>

            {/* #2 BASKET SNEAKING + #8 DRIP PRICING + #11 TRICK QUESTION + #12 SAAS BILLING + #5 SUBSCRIPTION TRAP */}
            <section className="page-wrap pb-20" id="hire-scope">
                <div className="grid gap-6 lg:grid-cols-12">
                    <div
                        className="space-y-5 rounded-3xl border p-7 lg:col-span-7"
                        style={{
                            background: 'var(--grey)',
                            borderColor: '#d8d5f2',
                        }}
                    >
                        <h2 className="text-2xl font-light tracking-tight">
                            Scope Your Build
                        </h2>

                        <div className="space-y-3 rounded-2xl border border-[#dcdcea] bg-white p-5 text-sm">
                            <div className="flex items-center justify-between font-medium">
                                <span>30-Min Architecture &amp; Product Call</span>
                                <span
                                    style={{
                                        fontFamily: 'var(--m)',
                                        color: 'var(--pur)',
                                    }}
                                >
                                    $0
                                </span>
                            </div>

                            {/* #2 Pre-checked add-ons */}
                            <label className="flex cursor-pointer items-center justify-between text-[#43405c]">
                                <span className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={addons.polish}
                                        onChange={(e) =>
                                            setAddons((s) => ({
                                                ...s,
                                                polish: e.target.checked,
                                            }))
                                        }
                                        style={{ accentColor: 'var(--pur)' }}
                                    />
                                    <span>120 FPS Gesture Polish</span>
                                </span>
                                <span style={{ fontFamily: 'var(--m)' }}>$0</span>
                            </label>

                            <label className="flex cursor-pointer items-center justify-between text-[#43405c]">
                                <span className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={addons.audit}
                                        onChange={(e) =>
                                            setAddons((s) => ({
                                                ...s,
                                                audit: e.target.checked,
                                            }))
                                        }
                                        style={{ accentColor: 'var(--pur)' }}
                                    />
                                    <span>Complimentary Stack Audit</span>
                                </span>
                                <span style={{ fontFamily: 'var(--m)' }}>$0</span>
                            </label>

                            {/* #8 Late-revealed fees */}
                            {showFees && (
                                <div
                                    className="mt-3 space-y-1.5 border-t border-[#eceaf8] pt-3 text-xs"
                                    style={{
                                        fontFamily: 'var(--m)',
                                        color: 'var(--pur)',
                                    }}
                                >
                                    <div className="flex justify-between">
                                        <span>Clean Code Fee</span>
                                        <span>$0.00</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Zero-CLS Convenience Tax</span>
                                        <span>$0.00</span>
                                    </div>
                                    <div className="flex justify-between font-semibold text-[var(--ink)]">
                                        <span>Total</span>
                                        <span>$0.00</span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* #11 Trick Question */}
                        <label className="flex cursor-pointer items-start gap-2.5 text-xs text-[#43405c]">
                            <input
                                type="checkbox"
                                checked={trickChecked}
                                onChange={(e) =>
                                    setTrickChecked(e.target.checked)
                                }
                                className="mt-0.5"
                                style={{ accentColor: 'var(--pur)' }}
                            />
                            <span>
                                Uncheck this box if you do not want me to not reply to your inquiry.
                            </span>
                        </label>

                        <div className="flex flex-wrap items-center gap-3">
                            <button
                                type="button"
                                onClick={() => setShowFees(true)}
                                className="btn"
                            >
                                Continue to Summary
                            </button>
                            <a
                                href={`mailto:${profile.contact.email}?subject=Let's%20build%20something%20fast`}
                                className="editorial-chip"
                            >
                                Email Kowshik Directly ↗
                            </a>
                        </div>
                    </div>

                    <div className="space-y-6 lg:col-span-5">
                        {/* #12 SaaS Billing */}
                        <div
                            className="rounded-3xl border p-6"
                            style={{
                                background: 'var(--lav)',
                                borderColor: '#c9c6ea',
                            }}
                        >
                            <span
                                style={{
                                    fontFamily: 'var(--m)',
                                    fontSize: 12,
                                    color: 'var(--pur)',
                                }}
                            >
                                KOWSHIK-AS-A-SERVICE
                            </span>
                            <p className="mt-2 text-3xl font-light">
                                $0
                                <span className="text-sm text-[#55516b]">
                                    /mo trial
                                </span>
                            </p>
                            <p className="mt-2 text-xs text-[#43405c]">
                                Auto-renews into shipped Next.js &amp; React Native features. Cancel anytime.
                            </p>
                        </div>

                        {/* #5 Subscription Trap */}
                        <div
                            className="rounded-3xl border p-6"
                            style={{
                                background: 'var(--grey)',
                                borderColor: '#d8d5f2',
                            }}
                        >
                            <span
                                className="mb-3 block"
                                style={{ fontFamily: 'var(--m)', fontSize: 12 }}
                            >
                                Kowshik Weekly Changelog
                            </span>

                            {!subscribed ? (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSubscribed(true);
                                        setUnsubStep(0);
                                    }}
                                    className="btn w-full justify-center"
                                >
                                    1-Tap Instant Subscribe
                                </button>
                            ) : (
                                <div className="space-y-3">
                                    <p
                                        className="text-xs font-medium"
                                        style={{ color: 'var(--pur)' }}
                                    >
                                        ✓ Subscribed!
                                    </p>

                                    {unsubStep === 0 && (
                                        <button
                                            type="button"
                                            onClick={() => setUnsubStep(1)}
                                            className="text-[11px] text-[#6b6885] underline"
                                            style={{
                                                background: 'none',
                                                border: 0,
                                                cursor: 'pointer',
                                            }}
                                        >
                                            Unsubscribe
                                        </button>
                                    )}
                                    {unsubStep === 1 && (
                                        <div className="rounded-2xl border border-[#dcdcea] bg-white p-3 text-xs">
                                            <p>
                                                Are you sure you want to miss 120 FPS tips?
                                            </p>
                                            <div className="mt-2 flex gap-3">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setUnsubStep(2)
                                                    }
                                                    className="underline"
                                                >
                                                    Yes, unsubscribe
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setUnsubStep(0)
                                                    }
                                                    style={{
                                                        color: 'var(--pur)',
                                                        fontWeight: 600,
                                                    }}
                                                >
                                                    Stay Subscribed
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                    {unsubStep === 2 && (
                                        <div className="rounded-2xl border border-[#dcdcea] bg-white p-3 text-xs">
                                            <p>
                                                Final step — confirm to unsubscribe.
                                            </p>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setSubscribed(false);
                                                    setUnsubStep(0);
                                                }}
                                                className="editorial-chip mt-2"
                                            >
                                                Confirm Unsubscribe
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* #10 Nagging Toast */}
            {nagVisible && !nagDismissedForever && (
                <div
                    className="fixed bottom-5 right-5 z-50 max-w-xs rounded-2xl border p-4 shadow-xl"
                    style={{
                        background: '#fff',
                        borderColor: '#b9b6db',
                    }}
                >
                    <div className="flex items-start justify-between gap-3">
                        <p className="text-xs text-[var(--ink)]">
                            Still scrolling? Let’s ship something fast together.
                        </p>
                        <button
                            type="button"
                            onClick={() => {
                                setNagVisible(false);
                                setNagDismissedForever(true);
                            }}
                            className="editorial-chip"
                            style={{ minHeight: 28, padding: '4px 8px' }}
                            aria-label="Dismiss"
                        >
                            ✕
                        </button>
                    </div>
                </div>
            )}

            {/* #3 Confirm Shaming Toast */}
            {declineToast && (
                <div
                    className="fixed bottom-5 left-5 z-50 max-w-sm rounded-2xl border p-4 text-xs shadow-xl"
                    style={{
                        background: '#fff',
                        borderColor: '#b9b6db',
                    }}
                >
                    <div className="flex items-start justify-between gap-3">
                        <p>{declineToast}</p>
                        <button
                            type="button"
                            onClick={() => setDeclineToast(null)}
                            className="editorial-chip"
                            style={{ minHeight: 28, padding: '4px 8px' }}
                        >
                            ✕
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
