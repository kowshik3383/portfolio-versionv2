import type { CSSProperties } from 'react';
import { Fragment } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArticleRow, Glow, RoundLink } from '@/components/portfolio/Design';
import { getAllBlogs } from '@/lib/blogs';
import HomeMotion from './_components/HomeMotion';

const intro =
    'I’ve spent two years shipping health, AI, and developer-tool products across web and mobile with Next.js, React Native, Node.js, and PostgreSQL.';

export default function Home() {
    const latestArticles = getAllBlogs().slice(0, 3);
    return (
        <div className="home-reference">
            <HomeMotion />
            <header className="hero" id="home-hero">
                <h1>
                    Kowshik Valipireddy, Full Stack &amp; React Native Engineer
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
                    <RoundLink href="#contact" label="Get in touch" />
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
                <h3>Have a product or role in mind?</h3>
                <p>
                    Tell me what you’re building and I’ll get back to you
                    within a day.
                </p>
                <a className="btn" href="#contact">
                    Get in touch ↗
                </a>
                <Link className="service-link" href="/lab">
                    Explore Interactive Lab ↗
                </Link>
            </div>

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

            <section className="bento" id="experience" aria-label="Work experience">
                <article className="c k">
                    <div>
                        <small>Apr 2025 – Present</small>
                    </div>
                    <div>
                        <h3>
                            Tap Health
                            <br />
                            Full Stack &amp; Mobile Developer
                        </h3>
                        <p>
                            Shipped glucose tracking, meal logging, and
                            multi-step onboarding in React Native and Next.js,
                            plus 30+ landing pages and analytics funnels.
                        </p>
                    </div>
                </article>
                <article className="c g1" data-px=".1">
                    <div>
                        <small>Sep 2024 – Apr 2025</small>
                    </div>
                    <div>
                        <h3>
                            ZarvisGenix
                            <br />
                            Full Stack &amp; React Native Developer
                        </h3>
                        <p>
                            Built doctor portals, HR platforms, and an AI
                            speech-to-text pipeline with React, Node.js, and
                            PostgreSQL from scratch.
                        </p>
                    </div>
                </article>
            </section>

            <section className="bento" id="stack" aria-label="Core stack">
                <article className="c l">
                    <div>
                        <small>Web &amp; Mobile</small>
                    </div>
                    <div>
                        <h3>Frontend &amp; Native</h3>
                        <p>
                            React, Next.js, TypeScript, React Native, Expo,
                            Tailwind CSS, GSAP, Framer Motion, Redux, and
                            Zustand.
                        </p>
                    </div>
                </article>
                <article className="c p" data-px=".1">
                    <div>
                        <small>APIs &amp; Delivery</small>
                    </div>
                    <div>
                        <h3>Backend &amp; Release</h3>
                        <p>
                            Node.js, NestJS, Express, PostgreSQL, MongoDB,
                            Prisma, Docker, AWS, Vercel, and EAS builds for
                            the App Store and Google Play.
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
                {latestArticles.map((post, idx) => {
                    const num = String(idx + 1).padStart(2, '0');
                    const dateStr = new Date(post.publishedAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                    });
                    return (
                        <ArticleRow
                            key={post.slug}
                            slug={post.slug}
                            meta={`( ${num} ) ${dateStr} / ${post.readingTime}`}
                            title={post.title}
                        />
                    );
                })}
                <Link className="editorial-link" href="/blog">
                    View all {getAllBlogs().length} articles ↗
                </Link>
            </section>
        </div>
    );
}
