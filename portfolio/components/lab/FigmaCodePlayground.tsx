'use client';

import { useMemo, useState } from 'react';

type Direction = 'row' | 'col';

export default function FigmaCodePlayground() {
    const [direction, setDirection] = useState<Direction>('row');
    const [gap, setGap] = useState(16);
    const [padding, setPadding] = useState(20);
    const [radius, setRadius] = useState(18);
    const [title, setTitle] = useState('Instant Checkout');
    const [subtitle, setSubtitle] = useState('Zero layout shift · 120fps');
    const [cta, setCta] = useState('Ship it');
    const [copied, setCopied] = useState(false);

    const code = useMemo(() => {
        const flexDir = direction === 'row' ? 'flex-row items-center justify-between' : 'flex-col items-start';
        const gapClass = `gap-[${gap}px]`;
        const padClass = `p-[${padding}px]`;
        const radClass = `rounded-[${radius}px]`;

        return `<div className="flex ${flexDir} ${gapClass} ${padClass} ${radClass} border border-white/15 bg-zinc-900/90 text-white">
  <div className="space-y-1">
    <h3 className="text-lg font-semibold tracking-tight">${title}</h3>
    <p className="text-sm text-zinc-400">${subtitle}</p>
  </div>
  <button className="rounded-full bg-violet-400 px-4 py-2 text-sm font-medium text-zinc-950 transition hover:bg-violet-300">
    ${cta}
  </button>
</div>`;
    }, [direction, gap, padding, radius, title, subtitle, cta]);

    async function copyCode() {
        try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            // Clipboard may be unavailable in restricted contexts
        }
    }

    return (
        <div className="gc lab-card">
            <div className="lab-card-head">
                <div>
                    <span className="lab-kicker">( 02 ) MINI FIGMA-TO-CODE AST</span>
                    <h3>Auto Layout → Tailwind &amp; React JSX (0ms Offline)</h3>
                </div>
                <button type="button" className="lab-pill active" onClick={copyCode}>
                    {copied ? 'Copied JSX ✓' : 'Copy JSX'}
                </button>
            </div>

            <div className="figma-grid">
                <div className="figma-controls">
                    <div className="figma-row">
                        <span>Auto Layout</span>
                        <div className="lab-controls">
                            <button
                                type="button"
                                className={`lab-pill ${direction === 'row' ? 'active' : ''}`}
                                onClick={() => setDirection('row')}
                            >
                                Horizontal
                            </button>
                            <button
                                type="button"
                                className={`lab-pill ${direction === 'col' ? 'active' : ''}`}
                                onClick={() => setDirection('col')}
                            >
                                Vertical
                            </button>
                        </div>
                    </div>

                    <label className="figma-range">
                        <span>Gap: {gap}px</span>
                        <input type="range" min={4} max={36} value={gap} onChange={(e) => setGap(Number(e.target.value))} />
                    </label>
                    <label className="figma-range">
                        <span>Padding: {padding}px</span>
                        <input type="range" min={8} max={36} value={padding} onChange={(e) => setPadding(Number(e.target.value))} />
                    </label>
                    <label className="figma-range">
                        <span>Radius: {radius}px</span>
                        <input type="range" min={0} max={32} value={radius} onChange={(e) => setRadius(Number(e.target.value))} />
                    </label>

                    <div className="figma-inputs">
                        <input value={title} onChange={(e) => setTitle(e.target.value)} aria-label="Card title" />
                        <input value={subtitle} onChange={(e) => setSubtitle(e.target.value)} aria-label="Card subtitle" />
                        <input value={cta} onChange={(e) => setCta(e.target.value)} aria-label="Button label" />
                    </div>
                </div>

                <div className="figma-output">
                    <div className="figma-canvas">
                        <div
                            className="figma-preview"
                            style={{
                                display: 'flex',
                                flexDirection: direction === 'row' ? 'row' : 'column',
                                alignItems: direction === 'row' ? 'center' : 'flex-start',
                                justifyContent: 'space-between',
                                gap: `${gap}px`,
                                padding: `${padding}px`,
                                borderRadius: `${radius}px`,
                            }}
                        >
                            <div>
                                <strong>{title || 'Untitled'}</strong>
                                <p>{subtitle || 'Subtitle'}</p>
                            </div>
                            <span className="figma-btn">{cta || 'Action'}</span>
                        </div>
                    </div>
                    <pre className="figma-code">
                        <code>{code}</code>
                    </pre>
                </div>
            </div>
        </div>
    );
}
