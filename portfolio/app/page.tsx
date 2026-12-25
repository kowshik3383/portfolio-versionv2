import type { CSSProperties } from 'react';
import { Fragment } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArticleRow, Glow, RoundLink } from '@/components/portfolio/Design';
import { getAllBlogs } from '@/lib/blogs';
import HomeMotion from './_components/HomeMotion';

const intro =
    'I build and ship production web, React Native, and AI products end-to-end—including four live civic apps on Google Play, developer tools, and sub-second Next.js experiences.';

export default function Home() {
    const allBlogs = getAllBlogs();
    const latestArticles = allBlogs.slice(0, 3);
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
                            <b data-n="4">
                                <span>4</span>
                            </b>
                            <small>live Play Store apps</small>
                        </div>
                        <div>
                            <b data-n="1.5" data-d="1">
                                <span>1.5</span>
                                <sup>k+</sup>
                            </b>
                            <small>Figma plugin installs</small>
                        </div>
                        <div>
                            <b data-n="30">
                                <span>30</span>
                                <sup>+</sup>
                            </b>
                            <small>Next.js pages shipped</small>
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
                            src="/projects/images/nagarseva.jpg"
                            alt="NagarSeva multi-tenant civic platform with four live Google Play apps"
                        />
                    </div>
                    <div>
                        <h3>NagarSeva</h3>
                        <p>
                            Multi-tenant civic grievance suite with four live
                            Android apps on Google Play for Ashta and
                            Urun-Ishwarpur, a Next.js 16 admin portal, and an
                            Express + PostgreSQL API.
                        </p>
                        <div className="tags">
                            4 Play Store Apps · React Native · Expo · Next.js 16
                            · PostgreSQL
                        </div>
                        <div className="lk">
                            <Link href="/nagarseva">Explore 4 apps</Link>
                            <Link href="/projects/nagarseva">Case study</Link>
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
                            src="/c96141d7cf5528a042ffdc81b2207244be355d8d.png"
                            alt="Figma to Code plugin"
                        />
                    </div>
                    <div>
                        <h3>Figma to Code</h3>
                        <p>
                            A 100% offline Figma Community plugin with 1.5k+
                            installs that turns frames and Auto Layouts into
                            clean HTML, Tailwind (v3 &amp; v4), React JSX, and
                            Next.js code.
                        </p>
                        <div className="tags">
                            TypeScript · Figma Plugin API · Tailwind CSS
                        </div>
                        <div className="lk">
                            <a
                                href="https://www.figma.com/community/plugin/1670837309887282952/figma-to-code-html-tailwind-react"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Live preview
                            </a>
                            <Link href="/projects/figma-to-code-plugin">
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
                            src="/image%20(6).png"
                            alt="AI Technical Interviewer"
                        />
                    </div>
                    <div>
                        <h3>AI Technical Interviewer</h3>
                        <p>
                            Voice-first technical interview simulator that
                            speaks aloud, watches live keystrokes over
                            WebSockets, offers adaptive hints, and generates a
                            hiring scorecard.
                        </p>
                        <div className="tags">
                            Next.js 15 · WebSockets · Monaco Editor
                        </div>
                        <div className="lk">
                            <a
                                href="https://ai-interviewer-ten-delta.vercel.app/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Live preview
                            </a>
                            <Link href="/projects/ai-technical-interviewer">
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
                            A tactile digital journal pairing editorial warmth
                            with AI semantic memory recall, mood tracking, and
                            zero-knowledge client encryption.
                        </p>
                        <div className="tags">
                            Next.js 15 · Vector Embeddings · Client Encryption
                        </div>
                        <div className="lk">
                            <a
                                href="https://antique-journal2.vercel.app/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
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
                <h3>Need a web, mobile, or AI product shipped?</h3>
                <p>
                    From Play Store releases to high-converting Next.js
                    platforms, tell me what you’re building and I’ll reply
                    within a day.
                </p>
                <a className="btn" href="#contact">
                    Get in touch ↗
                </a>
                <Link className="service-link" href="/tools">
                    Explore Free Dev Tools ↗
                </Link>
            </div>

            <section className="pin" id="why-kowshik" aria-label="Why hire Kowshik">
                <div className="stick">
                    <div className="blob" aria-hidden="true"></div>
                    <div className="bt">
                        <h2>
                            <span>One engineer</span>
                            <br />
                            shipping web, mobile
                            <br />
                            &amp; AI to production.
                        </h2>
                    </div>
                    <div
                        className="gl"
                        style={{ '--x': '-70px' } as CSSProperties}
                    >
                        <b>4</b>
                        <span>
                            live React Native apps on Google Play, backed by
                            multi-tenant Node.js &amp; PostgreSQL APIs.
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
                            Built patient glucose tracking, meal logging, and
                            multi-step onboarding in React Native and Next.js,
                            alongside 30+ sub-second landing pages and telemetry
                            funnels.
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
                            Shipped doctor portals, HR platforms, and an AI
                            speech-to-text transcription pipeline with React,
                            React Native, Node.js, and PostgreSQL from scratch.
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
                        <small>APIs &amp; Store Releases</small>
                    </div>
                    <div>
                        <h3>Backend &amp; Delivery</h3>
                        <p>
                            Node.js, NestJS, Express, PostgreSQL, MongoDB,
                            Prisma, Docker, AWS, Vercel, and EAS builds live on
                            Google Play &amp; the App Store.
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
                    const dateStr = new Date(
                        post.publishedAt,
                    ).toLocaleDateString('en-US', {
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
                    View all {allBlogs.length} articles ↗
                </Link>
            </section>
        </div>
    );
}
