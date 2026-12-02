import Link from 'next/link';
import type { ReactNode } from 'react';

export function Glow() {
    return (
        <>
            <i aria-hidden="true" />
            <i aria-hidden="true" />
            <i aria-hidden="true" />
        </>
    );
}

export function RoundLink({
    href,
    label,
    up = false,
}: {
    href: string;
    label: string;
    up?: boolean;
}) {
    return (
        <a className={up ? 'badge fb' : 'badge'} href={href} aria-label={label}>
            <svg className="badge-ring" viewBox="0 0 118 118" aria-hidden="true">
                <text>
                    <textPath href="#badge-circle">
                        {label} • {label} •
                    </textPath>
                </text>
            </svg>
            <svg
                width={up ? 18 : 22}
                height={up ? 18 : 22}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.6"
                aria-hidden="true"
            >
                <path d={up ? 'M12 20V4m-6 6 6-6 6 6' : 'M5 19 19 5M9 5h10v10'} />
            </svg>
        </a>
    );
}

export function PageHero({
    title,
    children,
}: {
    title: ReactNode;
    children?: ReactNode;
}) {
    return (
        <header className="page-hero">
            <div className="page-wrap">
                <h1>{title}</h1>
                {children}
            </div>
        </header>
    );
}

export function ArticleRow({
    slug,
    title,
    meta,
}: {
    slug: string;
    title: string;
    meta: string;
}) {
    return (
        <Link className="row" href={`/blog/${slug}`}>
            <small>{meta}</small>
            <p>
                <i aria-hidden="true">“</i>
                {title}
                <i aria-hidden="true">”</i>
            </p>
        </Link>
    );
}

export function formatArticleDate(date: string) {
    return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
    }).format(new Date(date));
}
