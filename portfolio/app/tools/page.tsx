import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Developer Tools | Kowshik Valipireddy',
    description:
        'Free browser-based developer tools by Kowshik Valipireddy. Convert SVG to React Native code locally in your browser — no uploads, no servers.',
    alternates: {
        canonical: 'https://kowshikvalipireddy.site/tools',
    },
    openGraph: {
        title: 'Developer Tools | Kowshik Valipireddy',
        description:
            'Free browser-based developer tools. Convert SVG to React Native locally in your browser — nothing leaves your machine.',
        url: 'https://kowshikvalipireddy.site/tools',
        siteName: 'Kowshik Valipireddy Portfolio',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Developer Tools | Kowshik Valipireddy',
        description:
            'Free browser-based developer tools by Kowshik Valipireddy.',
    },
    robots: {
        index: true,
        follow: true,
    },
};

interface Tool {
    name: string;
    url: string;
    description: string;
}

const TOOLS: Tool[] = [
    {
        name: 'SVG → React Native',
        url: '/tools/svg-to-react-native',
        description:
            'Convert any SVG into a react-native-svg component (TSX or JSX) entirely in the browser. Paste SVG or upload a file, preview, copy, and download — nothing is uploaded anywhere.',
    },
];

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Developer Tools | Kowshik Valipireddy',
    description:
        'Free browser-based developer tools by Kowshik Valipireddy. Convert SVG to React Native code locally in your browser.',
    url: 'https://kowshikvalipireddy.site/tools',
    publisher: {
        '@type': 'Person',
        name: 'Kowshik Valipireddy',
        url: 'https://kowshikvalipireddy.site',
    },
    inLanguage: 'en-US',
    isPartOf: {
        '@type': 'Website',
        '@id': 'https://kowshikvalipireddy.site/#website',
        url: 'https://kowshikvalipireddy.site',
        name: 'Kowshik Valipireddy - Official Portfolio & Blog',
    },
};

export default function ToolsPage() {
    return (
        <div className="min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0064E0]/10 border border-[#0064E0]/20 text-[11px] font-mono font-medium text-[#0064E0] mb-4">
                    <span className="size-1.5 rounded-full bg-[#0064E0] animate-pulse" />
                    <span>Developer tools</span>
                </div>
                <h1 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mb-6">
                    Tools built for the browser
                </h1>
                <p className="text-lg text-[var(--color-ink-muted)] max-w-2xl mb-12 leading-relaxed">
                    Client-side utilities that run entirely in your browser. No
                    uploads, no servers, no tracking — your data never leaves
                    your machine.
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {TOOLS.map((tool) => (
                        <Link
                            key={tool.name}
                            href={tool.url}
                            className="group block p-8 rounded-[var(--radius-page)] border border-[var(--color-border)] bg-[var(--color-card)] hover:border-[#0064E0]/50 hover:shadow-med transition-all duration-300"
                        >
                            <div className="size-10 rounded-full bg-[#EBF4FF] flex items-center justify-center mb-4 group-hover:bg-[#0064E0] group-hover:text-white transition-colors">
                                <svg
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    className="w-5 h-5"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={1.5}
                                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                    />
                                </svg>
                            </div>
                            <h3
                                className="font-outfit text-xl font-bold tracking-tight text-[var(--color-ink)] mb-2 group-hover:text-[#0064E0] transition-colors"
                            >
                                {tool.name}
                            </h3>
                            <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
                                {tool.description}
                            </p>
                            <span className="mt-6 inline-flex items-center gap-1 text-xs font-semibold text-[#0064E0] hover:underline-offset-4 hover:underline transition-colors">
                                Open tool <span>→</span>
                            </span>
                        </Link>
                    ))}
                </div>

                <section className="mt-20 sm:mt-28 border-t border-[var(--color-border-subtle)] pt-12 sm:pt-16">
                    <h2 className="font-outfit text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-ink)] mb-6">
                        How it works
                    </h2>
                    <ol className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-[var(--color-ink-muted)] leading-relaxed">
                        <li className="flex flex-col gap-2">
                            <span className="font-outfit font-bold text-[var(--color-brand)] text-xs uppercase tracking-wider">
                                01
                            </span>
                            Paste SVG markup or upload an .svg file.
                        </li>
                        <li className="flex flex-col gap-2">
                            <span className="font-outfit font-bold text-[var(--color-brand)] text-xs uppercase tracking-wider">
                                02
                            </span>
                            Choose TypeScript (TSX) or JavaScript (JSX).
                        </li>
                        <li className="flex flex-col gap-2">
                            <span className="font-outfit font-bold text-[var(--color-brand)] text-xs uppercase tracking-wider">
                                03
                            </span>
                            Convert, preview, copy, or download — all client-side.
                        </li>
                    </ol>
                </section>
            </div>
        </div>
    );
}
