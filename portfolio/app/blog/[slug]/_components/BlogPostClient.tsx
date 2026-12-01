'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import parse, { Element } from 'html-react-parser';
import {
    ArticleRow,
    formatArticleDate,
    PageHero,
} from '@/components/portfolio/Design';
import type { IBlogPost } from '@/types';

interface Props {
    post: IBlogPost;
    relatedPosts: IBlogPost[];
}

export default function BlogPostClient({ post, relatedPosts }: Props) {
    const progressRef = useRef<HTMLDivElement>(null);
    const copyTimer = useRef<number>();
    const [activeSection, setActiveSection] = useState('');
    const [copyLabel, setCopyLabel] = useState('Copy link');

    useEffect(() => {
        const headings = post.tableOfContents.map(({ id }) =>
            document.getElementById(id),
        );
        let frame = 0;
        const update = () => {
            frame = 0;
            const scrollable =
                document.documentElement.scrollHeight - window.innerHeight;
            const progress =
                scrollable > 0
                    ? Math.min(1, Math.max(0, window.scrollY / scrollable))
                    : 0;
            if (progressRef.current)
                progressRef.current.style.transform = `scaleX(${progress})`;

            let current = '';
            for (const heading of headings) {
                if (heading && heading.getBoundingClientRect().top <= 160)
                    current = heading.id;
            }
            setActiveSection(current);
        };
        const schedule = () => {
            if (!frame) frame = window.requestAnimationFrame(update);
        };

        update();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        return () => {
            window.cancelAnimationFrame(frame);
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
            window.clearTimeout(copyTimer.current);
        };
    }, [post.tableOfContents]);

    async function copyLink() {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopyLabel('Link copied');
        } catch {
            setCopyLabel('Couldn’t copy link');
        }
        window.clearTimeout(copyTimer.current);
        copyTimer.current = window.setTimeout(
            () => setCopyLabel('Copy link'),
            2500,
        );
    }

    const url = encodeURIComponent(
        `https://kowshik-valipireddy.pages.dev/blog/${post.slug}`,
    );

    return (
        <article>
            <div
                className="reading-progress"
                ref={progressRef}
                aria-hidden="true"
            />
            <PageHero title={post.title}>
                <div className="editorial-meta">
                    {post.category} /{' '}
                    <time dateTime={post.publishedAt}>
                        {formatArticleDate(post.publishedAt)}
                    </time>{' '}
                    / {post.readingTime}
                    {post.updatedAt && post.updatedAt !== post.publishedAt && (
                        <>
                            {' '}
                            / Updated{' '}
                            <time dateTime={post.updatedAt}>
                                {formatArticleDate(post.updatedAt)}
                            </time>
                        </>
                    )}
                </div>
                <p>{post.excerpt}</p>
                <Link className="editorial-link" href="/blog">
                    ← All articles
                </Link>
            </PageHero>
            <div className="page-wrap article-page">
                <div className="article-toolbar">
                    <div className="article-author">
                        <Image
                            src={post.author.avatar}
                            alt=""
                            width={42}
                            height={42}
                        />
                        <div>
                            <strong>{post.author.name}</strong>
                            <small>{post.author.role}</small>
                        </div>
                    </div>
                    <div
                        className="editorial-actions"
                        aria-label="Share article"
                    >
                        <a
                            className="editorial-chip"
                            href={`https://twitter.com/intent/tweet?url=${url}&text=${encodeURIComponent(post.title)}`}
                            target="_blank"
                            rel="noreferrer"
                        >
                            Share on X
                        </a>
                        <a
                            className="editorial-chip"
                            href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`}
                            target="_blank"
                            rel="noreferrer"
                        >
                            Share on LinkedIn
                        </a>
                        <button
                            className="editorial-chip"
                            type="button"
                            onClick={copyLink}
                            aria-live="polite"
                        >
                            {copyLabel}
                        </button>
                    </div>
                </div>
                <div className="article-cover">
                    <Image
                        src={post.coverImage}
                        alt=""
                        fill
                        sizes="(max-width: 1040px) 100vw, 980px"
                    />
                </div>
                <div
                    className={
                        post.tableOfContents.length
                            ? 'article-layout'
                            : 'article-layout article-layout-single'
                    }
                >
                    {post.tableOfContents.length > 0 && (
                        <aside className="article-toc">
                            <nav aria-label="On this page">
                                <h2 className="editorial-meta">On this page</h2>
                                {post.tableOfContents.map((item) => (
                                    <a
                                        className={
                                            item.level === 3
                                                ? 'toc-subsection'
                                                : undefined
                                        }
                                        key={item.id}
                                        href={`#${item.id}`}
                                        aria-current={
                                            activeSection === item.id
                                                ? 'location'
                                                : undefined
                                        }
                                    >
                                        {item.title}
                                    </a>
                                ))}
                            </nav>
                        </aside>
                    )}
                    <div className="article-copy">
                        <div className="prose-content">
                            {parse(post.content, {
                                replace(node) {
                                    if (node instanceof Element)
                                        delete node.attribs.class;
                                },
                            })}
                        </div>
                        {post.relatedProjectSlug && (
                            <section className="editorial-panel">
                                <h2>
                                    {post.relatedProjectTitle ??
                                        'Related project'}
                                </h2>
                                {post.relatedProjectDescription && (
                                    <p>{post.relatedProjectDescription}</p>
                                )}
                                <Link
                                    className="btn"
                                    href={`/projects/${post.relatedProjectSlug}`}
                                >
                                    Read the case study ↗
                                </Link>
                            </section>
                        )}
                        <ul
                            className="editorial-actions topic-list"
                            aria-label="Article topics"
                        >
                            {post.tags.map((tag) => (
                                <li className="editorial-chip" key={tag}>
                                    {tag}
                                </li>
                            ))}
                        </ul>
                        {post.author.bio && (
                            <section className="editorial-panel">
                                <h2>About {post.author.name}</h2>
                                <p>{post.author.bio}</p>
                            </section>
                        )}
                    </div>
                </div>
                {relatedPosts.length > 0 && (
                    <section className="related-articles">
                        <h2>Related articles</h2>
                        {relatedPosts.map((related) => (
                            <ArticleRow
                                key={related.slug}
                                slug={related.slug}
                                title={related.title}
                                meta={`${formatArticleDate(related.publishedAt)} / ${related.readingTime}`}
                            />
                        ))}
                        <Link className="editorial-link" href="/blog">
                            View all articles ↗
                        </Link>
                    </section>
                )}
            </div>
        </article>
    );
}
