import type { CSSProperties } from 'react';
import { Fragment } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArticleRow, Glow, RoundLink } from '@/components/portfolio/Design';
import HomeMotion from './_components/HomeMotion';

const intro =
    'I’ve spent two years shipping health, AI and developer-tool products to 20k+ users with Next.js 15, React 19, React Native, Node.js and PostgreSQL. Every decision is measured against frame budgets and deterministic state.';

export default function Home() {
    return (
        <div className="home-reference">
            <HomeMotion />
            <header className="hero" id="home-hero">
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
                                    <b>full-stack & React Native engineer</b>{' '}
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
                    <RoundLink href="#contact" label="Send a request" />
                    <div className="stats">
                        <div>
                            <b data-n="120">
                                <span>120</span>
                                <sup>fps</sup>
                            </b>
                            <small>native React Native</small>
                        </div>
                        <div>
                            <b data-n="20">
                                <span>20</span>
                                <sup>k+</sup>
                            </b>
                            <small>app users</small>
                        </div>
                        <div>
                            <b data-n="30">
                                <span>30</span>
                                <sup>+</sup>
                            </b>
                            <small>Next.js landing pages</small>
                        </div>
                        <div>
                            <b data-n="1.5" data-d="1">
                                <span>1.5</span>
                                <sup>k+</sup>
                            </b>
                            <small>Figma plugin installs</small>
                        </div>
                    </div>
                </div>
            </header>

            <div className="mqw" aria-hidden="true">
                <div className="mq" data-d="1">
                    Selected work <b>→</b> Selected work <b>→</b> Selected work
                </div>
            </div>
            <section className="bento" id="work" aria-label="Selected work">
                <article className="c k">
                    <div>
                        <small>( 01 )</small>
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
                            into clean HTML, Tailwind (v3 & v4), React JSX and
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
            <div className="cta">
                <h3>Which project do you have in mind?</h3>
                <p>
                    Tell me what you’re building and I’ll reply as soon as I
                    can.
                </p>
                <a className="btn" href="#contact">
                    Send a request ↗
                </a>
                <Link className="service-link" href="/android-fixes">
                    Hire me for an Android fix ↗
                </Link>
            </div>

            <section className="pin" id="speed">
                <div className="stick">
                    <div className="blob" aria-hidden="true"></div>
                    <div className="bt">
                        <h2>
                            <span>Fast</span> by design,
                            <br />
                            measured in
                            <br />
                            milliseconds.
                        </h2>
                    </div>
                    <div
                        className="gl"
                        style={{ '--x': '-70px' } as CSSProperties}
                    >
                        <b>&lt;25</b>
                        <span>
                            ms p95 database latency on PostgreSQL with
                            PgBouncer.
                        </span>
                    </div>
                    <div
                        className="gl"
                        style={{ '--x': '70px' } as CSSProperties}
                    >
                        <b>0.000</b>
                        <span>
                            layout shift across landing pages, with 100% Core
                            Web Vitals.
                        </span>
                    </div>
                </div>
            </section>

            <div className="mqw" aria-hidden="true">
                <div className="mq" data-d="-1">
                    Experience <span className="sm"></span> Experience{' '}
                    <span className="sm"></span> Experience
                </div>
            </div>
            <section className="bento" id="experience" aria-label="Experience">
                <article className="c k">
                    <div>
                        <small>( 01 ) Apr 2025 – now</small>
                    </div>
                    <div>
                        <h3>
                            Tap Health
                            <br />
                            Full Stack & Mobile
                        </h3>
                        <p>
                            Shipped glucose tracking, meal logging and
                            multi-step onboarding in React Native and Next.js,
                            plus 30+ landing pages and analytics funnels.
                        </p>
                    </div>
                </article>
                <article className="c g1" data-px=".1">
                    <div>
                        <small>( 02 ) Sep 2024 – Apr 2025</small>
                    </div>
                    <div>
                        <h3>
                            ZarvisGenix
                            <br />
                            Full Stack & React Native
                        </h3>
                        <p>
                            Built doctor portals, HR platforms and an AI
                            speech-to-text pipeline with React, Node.js and
                            PostgreSQL, and pitched the architecture to
                            investors.
                        </p>
                    </div>
                </article>
                <article className="c l">
                    <div>
                        <small>( 03 ) Front end & mobile</small>
                    </div>
                    <div>
                        <h3>Web & mobile toolchain</h3>
                        <p>
                            React, Next.js, TypeScript, React Native, Expo,
                            Tailwind CSS, GSAP, Framer Motion, Redux and
                            Zustand.
                        </p>
                    </div>
                </article>
                <article className="c p" data-px=".1">
                    <div>
                        <small>( 04 ) Back end & delivery</small>
                    </div>
                    <div>
                        <h3>Backend & release</h3>
                        <p>
                            Node.js, NestJS, Express, PostgreSQL, MongoDB,
                            MySQL, Prisma, Docker, AWS, Vercel and EAS builds
                            for the App Store and Google Play.
                        </p>
                    </div>
                </article>
            </section>

            <section className="ar" id="articles">
                <h2>
                    Articles{' '}
                    <span className="bub" aria-hidden="true">
                        ...
                    </span>
                </h2>
                <ArticleRow
                    slug="mastering-gsap-nextjs-scroll-animations"
                    meta="( 01 ) Feb 24, 2026 / 9 min read"
                    title="Mastering GSAP in Next.js 15 and React 19: 60fps scroll animations with zero jitter."
                />
                <ArticleRow
                    slug="how-i-built-figma-to-code-plugin"
                    meta="( 02 ) Feb 20, 2026 / 10 min read"
                    title="How I built a 100% offline Figma-to-Code plugin for React, Tailwind CSS and Next.js."
                />
                <ArticleRow
                    slug="architecting-realtime-voice-ai-interviewer"
                    meta="( 03 ) Feb 17, 2026 / 11 min read"
                    title="Architecting a real-time voice AI interviewer with WebSockets and Monaco Editor."
                />
                <Link className="editorial-link" href="/blog">
                    View all articles ↗
                </Link>
            </section>
        </div>
    );
}
