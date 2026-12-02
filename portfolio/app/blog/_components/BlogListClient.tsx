'use client';

import { useState } from 'react';
import {
    ArticleRow,
    formatArticleDate,
    PageHero,
} from '@/components/portfolio/Design';
import type { IBlogPost } from '@/types';

interface Facet {
    name: string;
    count: number;
}

interface Props {
    posts: IBlogPost[];
    categories: Facet[];
    tags: Facet[];
}

export default function BlogListClient({ posts, categories, tags }: Props) {
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState('');
    const [tag, setTag] = useState('');
    const search = query.trim().toLowerCase();
    const filtered = posts.filter(
        (post) =>
            (!category || post.category === category) &&
            (!tag || post.tags.includes(tag)) &&
            [post.title, post.excerpt, post.category, ...post.tags].some(
                (value) => value.toLowerCase().includes(search),
            ),
    );

    return (
        <>
            <PageHero
                title={
                    <>
                        Engineering <em>articles</em>
                        <span className="bub" aria-hidden="true">
                            ...
                        </span>
                    </>
                }
            >
                <p>
                    Notes on building fast web and mobile products with React
                    Native, Next.js, and TypeScript.
                </p>
            </PageHero>
            <section
                className="page-wrap article-index"
                aria-label="All articles"
            >
                <div className="editorial-filters">
                    <label>
                        Search articles
                        <input
                            type="search"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            placeholder="Search by title or topic"
                        />
                    </label>
                    <label>
                        Category
                        <select
                            value={category}
                            onChange={(event) =>
                                setCategory(event.target.value)
                            }
                        >
                            <option value="">All categories</option>
                            {categories.map(({ name, count }) => (
                                <option key={name} value={name}>
                                    {name} ({count})
                                </option>
                            ))}
                        </select>
                    </label>
                    <label>
                        Topic
                        <select
                            value={tag}
                            onChange={(event) => setTag(event.target.value)}
                        >
                            <option value="">All topics</option>
                            {tags.map(({ name, count }) => (
                                <option key={name} value={name}>
                                    {name} ({count})
                                </option>
                            ))}
                        </select>
                    </label>
                </div>
                <p className="editorial-meta result-count" role="status">
                    {filtered.length}{' '}
                    {filtered.length === 1 ? 'article' : 'articles'}
                </p>
                {filtered.map((post, index) => (
                    <ArticleRow
                        key={post.slug}
                        slug={post.slug}
                        title={post.title}
                        meta={`( ${String(index + 1).padStart(2, '0')} ) ${formatArticleDate(post.publishedAt)} / ${post.readingTime} / ${post.category}`}
                    />
                ))}
                {!filtered.length && <p>No articles match these filters.</p>}
            </section>
        </>
    );
}
