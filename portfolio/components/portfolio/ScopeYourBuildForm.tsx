'use client';

import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { GENERAL_INFO } from '@/lib/data';
import { Glow } from './Design';

type Platform = 'Next.js Web' | 'React Native Mobile' | 'AI Workflow' | 'Figma Plugin';
type Timeline = '2-Week Sprint' | '1-Month MVP' | 'Full-Time Role';

const PLATFORMS: Platform[] = [
    'Next.js Web',
    'React Native Mobile',
    'AI Workflow',
    'Figma Plugin',
];

const TIMELINES: Timeline[] = ['2-Week Sprint', '1-Month MVP', 'Full-Time Role'];

const STACK_MAP: Record<Platform, string[]> = {
    'Next.js Web': ['Next.js 15 App Router', 'React 19', 'Tailwind CSS', 'PostgreSQL + Prisma'],
    'React Native Mobile': ['React Native / Expo EAS', 'Reanimated 3 (120fps)', 'Offline Sync'],
    'AI Workflow': ['Streaming LLM / WebSockets', 'Zod Structured Outputs', 'Voice / RAG'],
    'Figma Plugin': ['Figma Plugin API', 'Offline AST Parser', 'Tailwind / JSX Codegen'],
};

export default function ScopeYourBuildForm() {
    const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>(['Next.js Web']);
    const [timeline, setTimeline] = useState<Timeline>('1-Month MVP');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [notes, setNotes] = useState('');
    const [status, setStatus] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    function togglePlatform(p: Platform) {
        setSelectedPlatforms((prev) => {
            if (prev.includes(p)) {
                return prev.length > 1 ? prev.filter((item) => item !== p) : prev;
            }
            return [...prev, p];
        });
    }

    const recommendedStack = useMemo(() => {
        const items = selectedPlatforms.flatMap((p) => STACK_MAP[p]);
        return Array.from(new Set(items));
    }, [selectedPlatforms]);

    const specSummary = useMemo(() => {
        return [
            `Platforms: ${selectedPlatforms.join(', ')}`,
            `Engagement: ${timeline}`,
            `Recommended Stack: ${recommendedStack.join(' · ')}`,
            notes ? `Notes: ${notes}` : '',
            name || email ? `From: ${name} (${email})` : '',
        ]
            .filter(Boolean)
            .join('\n');
    }, [selectedPlatforms, timeline, recommendedStack, notes, name, email]);

    async function copySpec() {
        try {
            await navigator.clipboard.writeText(specSummary);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            // Clipboard unavailable
        }
    }

    async function sendRequest(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

        if (endpoint) {
            try {
                setStatus('Sending specification…');
                const res = await fetch(endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        name,
                        email,
                        platforms: selectedPlatforms,
                        timeline,
                        recommendedStack,
                        notes,
                    }),
                });
                if (res.ok) {
                    setStatus('Request sent! Kowshik will reply shortly.');
                    return;
                }
            } catch {
                // Fall back to mailto below
            }
        }

        const subject = encodeURIComponent(`[${timeline}] ${selectedPlatforms.join(' + ')} — ${name}`);
        const body = encodeURIComponent(specSummary);
        window.location.href = `mailto:${GENERAL_INFO.email}?subject=${subject}&body=${body}`;
        setStatus('Opened your email client with the pre-filled architecture spec.');
    }

    return (
        <form className="gc form" onSubmit={sendRequest}>
            <Glow />
            <h2>
                Scope your build in 20 seconds.{' '}
                <span>
                    Pick your target platforms and timeline to generate a live
                    stack blueprint, then send it straight to me.
                </span>
            </h2>

            <div className="scope-board">
                <div className="scope-group">
                    <small>1. Target Platform(s)</small>
                    <div className="scope-pills">
                        {PLATFORMS.map((p) => (
                            <button
                                key={p}
                                type="button"
                                className={`scope-pill ${selectedPlatforms.includes(p) ? 'active' : ''}`}
                                onClick={() => togglePlatform(p)}
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="scope-group">
                    <small>2. Timeline / Engagement</small>
                    <div className="scope-pills">
                        {TIMELINES.map((t) => (
                            <button
                                key={t}
                                type="button"
                                className={`scope-pill ${timeline === t ? 'active' : ''}`}
                                onClick={() => setTimeline(t)}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="scope-blueprint">
                    <div className="scope-blueprint-head">
                        <small>Recommended Architecture</small>
                        <button type="button" className="scope-copy" onClick={copySpec}>
                            {copied ? 'Copied Spec ✓' : 'Copy Spec'}
                        </button>
                    </div>
                    <div className="scope-tags">
                        {recommendedStack.map((tech) => (
                            <span key={tech}>{tech}</span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="fg">
                <label>
                    Name *
                    <input
                        name="n"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        autoComplete="name"
                        required
                    />
                </label>
                <label>
                    Email *
                    <input
                        name="e"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        autoComplete="email"
                        required
                    />
                </label>
                <label className="w">
                    What are you building?
                    <textarea
                        name="m"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Describe the project, bottleneck, or role"
                    />
                </label>
            </div>
            <div className="send">
                <button className="ghost" type="submit">
                    Send architecture spec ↗
                </button>
                {status && <p className="scope-status">{status}</p>}
            </div>
        </form>
    );
}
