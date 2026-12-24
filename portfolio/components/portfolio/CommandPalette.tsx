'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import profile from '@/data/profile.json';

interface NavCommand {
    label: string;
    hint: string;
    href: string;
}

const NAV_COMMANDS: NavCommand[] = [
    { label: 'Home', hint: '/', href: '/' },
    { label: 'Interactive Lab (60fps + Figma AST)', hint: '/lab', href: '/lab' },
    { label: 'Engineering Articles (31 posts)', hint: '/blog', href: '/blog' },
    { label: 'Android Fixes & Bug Triage', hint: '/android-fixes', href: '/android-fixes' },
    { label: 'Resume & Experience', hint: '/resume', href: '/resume' },
    { label: 'Scope Your Build / Contact', hint: '/#contact', href: '/#contact' },
];

function evaluateRecruiterQuery(raw: string) {
    const q = raw.trim().toLowerCase();
    if (!q || q.length < 2) return null;

    const allSkills = [
        ...profile.skills.mobile,
        ...profile.skills.frontend,
        ...profile.skills.backend,
        ...profile.skills.cloud_tools,
    ];

    const matchedSkills = allSkills.filter((skill) =>
        q.split(/[\s,+/]+/).some((tok) => tok.length > 1 && skill.toLowerCase().includes(tok)),
    );

    const matchedApps = profile.apps.filter(
        (app) =>
            app.name.toLowerCase().includes(q) ||
            app.stack.toLowerCase().includes(q) ||
            app.oneLiner.toLowerCase().includes(q),
    );

    if (q.includes('avail') || q.includes('notice') || q.includes('hire') || q.includes('remote')) {
        return {
            heading: `Availability: ${profile.availability.status}`,
            detail: `Notice: ${profile.availability.noticePeriod} · ${profile.location}`,
            chips: profile.availability.openTo,
        };
    }

    if (matchedSkills.length > 0 || matchedApps.length > 0 || q.startsWith('fit')) {
        const score = Math.min(99, 78 + matchedSkills.length * 5 + matchedApps.length * 4);
        return {
            heading: `Role / Stack Match: ${score}% Fit (${profile.experience.total})`,
            detail:
                matchedApps[0]?.oneLiner ||
                'Hands-on production experience across Next.js 15, React 19, React Native, Node.js, and PostgreSQL.',
            chips: matchedSkills.length > 0 ? matchedSkills : ['Next.js 15', 'React Native', 'TypeScript', 'Node.js'],
        };
    }

    return null;
}

export default function CommandPalette() {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const router = useRouter();

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setOpen((prev) => !prev);
            } else if (e.key === 'Escape') {
                setOpen(false);
            }
        };
        const onCustomOpen = () => setOpen(true);

        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('open-command-palette', onCustomOpen);
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            window.removeEventListener('open-command-palette', onCustomOpen);
        };
    }, []);

    const filteredCommands = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return NAV_COMMANDS;
        return NAV_COMMANDS.filter(
            (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q),
        );
    }, [query]);

    const fitResult = useMemo(() => evaluateRecruiterQuery(query), [query]);

    if (!open) return null;

    return (
        <div
            className="cmd-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette and recruiter match"
            onClick={() => setOpen(false)}
        >
            <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
                <div className="cmd-input-row">
                    <span className="cmd-prompt">&gt;_</span>
                    <input
                        autoFocus
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Jump to page or ask: 'fit React Native Next.js', 'availability'..."
                        aria-label="Command search"
                    />
                    <button type="button" className="cmd-esc" onClick={() => setOpen(false)}>
                        ESC
                    </button>
                </div>

                {fitResult && (
                    <div className="cmd-fit">
                        <strong>{fitResult.heading}</strong>
                        <p>{fitResult.detail}</p>
                        <div className="cmd-chips">
                            {fitResult.chips.map((chip) => (
                                <span key={chip}>{chip}</span>
                            ))}
                        </div>
                    </div>
                )}

                <div className="cmd-list">
                    {filteredCommands.map((cmd) => (
                        <button
                            key={cmd.href}
                            type="button"
                            className="cmd-item"
                            onClick={() => {
                                setOpen(false);
                                router.push(cmd.href);
                            }}
                        >
                            <span>{cmd.label}</span>
                            <small>{cmd.hint}</small>
                        </button>
                    ))}
                    {filteredCommands.length === 0 && !fitResult && (
                        <div className="cmd-empty">
                            Try typing &quot;lab&quot;, &quot;blog&quot;, &quot;availability&quot;, or &quot;fit React Native&quot;.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
