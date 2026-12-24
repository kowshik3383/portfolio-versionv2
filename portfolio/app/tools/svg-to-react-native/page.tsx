'use client';

import { useCallback, useMemo, useRef, useState } from 'react';
import {
    convertSvg,
    type OutputLang,
} from '@/lib/svg-to-rn';

const EXAMPLE_SVG = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="#0064E0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M2 17l10 5 10-5" stroke="#0064E0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M2 12l10 5 10-5" stroke="#0064E0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
</svg>`;

function syntaxHighlight(code: string): string {
    return code
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
        .replace(/\b(import|export|default|function|return|const|JSX\.Element)\b/g, '<span class="token-keyword">$1</span>')
        .replace(/(&lt;)(\/?)([A-Za-z][A-Za-z0-9]*)/g, '<span class="token-tag">$1$2<span class="token-tag-name">$3</span></span>')
        .replace(/&gt;/g, '<span class="token-tag">&gt;</span>')
        .replace(/([A-Za-z][A-Za-z-]*)=(?=\{)/g, '<span class="token-attr">$1</span>={')
        .replace(/"([^"]*)"/g, '<span class="token-string">"$1"</span>')
        .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="token-number">$1</span>');
}

function sanitizeSvg(svg: string): string {
    return svg
        .replace(/<script\b[\s\S]*?<\/script>/gi, '')
        .replace(/<\/?script[^>]*>/gi, '')
        .replace(/\bon[a-zA-Z]+="[^"]*"/gi, '')
        .replace(/\bon[a-zA-Z]+='[^']*'/gi, '')
        .replace(/\bon[a-zA-Z]+=[^\s>]+/gi, '')
        .replace(/javascript:/gi, '')
        .replace(/data:image[^"'\s]*/gi, '');
}

export default function SvgToReactNativePage() {
    const [svgInput, setSvgInput] = useState(EXAMPLE_SVG);
    const [lang, setLang] = useState<OutputLang>('tsx');
    const [result, setResult] = useState<{ code: string; error: string | null } | null>(null);
    const [isConverting, setIsConverting] = useState(false);
    const [copied, setCopied] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const ext = useMemo(() => (lang === 'tsx' ? 'tsx' : 'jsx'), [lang]);

    const handleConvert = useCallback(() => {
        setIsConverting(true);
        setCopied(false);
        // Run conversion entirely in the browser (client-side only).
        setTimeout(() => {
            setResult(convertSvg(svgInput, lang));
            setIsConverting(false);
        }, 0);
    }, [svgInput, lang]);

    const handleFileChange = useCallback(
        (event: React.ChangeEvent<HTMLInputElement>) => {
            const file = event.target.files?.[0];
            if (!file) return;
            if (!file.type.includes('svg') && !file.name.toLowerCase().endsWith('.svg')) {
                setResult({ code: '', error: 'Please upload a valid .svg file.' });
                return;
            }
            const reader = new FileReader();
            reader.onload = (e) => {
                const text = e.target?.result;
                if (typeof text === 'string') {
                    setSvgInput(text);
                    setResult(null);
                    setCopied(false);
                }
            };
            reader.onerror = () => {
                setResult({ code: '', error: 'Failed to read the uploaded file.' });
            };
            reader.readAsText(file);
            event.target.value = '';
        },
        [],
    );

    const handleCopy = useCallback(async () => {
        if (!result?.code) return;
        try {
            await navigator.clipboard.writeText(result.code);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
        }
    }, [result?.code]);

    const handleDownload = useCallback(() => {
        if (!result?.code) return;
        const blob = new Blob([result.code], {
            type: lang === 'tsx' ? 'text/typescript' : 'text/javascript',
        });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = `SvgComponent.${ext}`;
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
        URL.revokeObjectURL(url);
    }, [result?.code, lang, ext]);

    return (
        <div className="min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)]">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
                <nav className="flex items-center gap-2 text-xs font-mono text-[var(--color-ink-faint)] mb-2">
                    <a
                        href="/tools"
                        className="text-[#0064E0] hover:underline"
                    >
                        Tools
                    </a>
                    <span>/</span>
                    <span>SVG → React Native</span>
                </nav>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0D8626]/10 border border-[#0D8626]/20 text-[11px] font-mono font-medium text-[#0D8626] mb-4">
                    <span className="size-1.5 rounded-full bg-[#0D8626] animate-pulse" />
                    <span>Client-side tool</span>
                </div>

                <h1 className="font-outfit text-3xl sm:text-4xl font-bold tracking-tight leading-tight mb-3">
                    SVG to React Native converter
                </h1>
                <p className="text-lg text-[var(--color-ink-muted)] max-w-3xl mb-10 leading-relaxed">
                    Paste SVG markup or upload an .svg file and convert it into a{' '}
                    <span className="font-mono">react-native-svg</span> component
                    (TSX or JSX). Everything runs in your browser — nothing is
                    uploaded or stored.
                </p>

                <div className="grid gap-8 lg:grid-cols-12">
                    {/* Input column */}
                    <div className="lg:col-span-5 space-y-4">
                        <div className="rounded-[var(--radius-container)] border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm p-5 sm:p-7">
                            <div className="flex items-center justify-between mb-4">
                                <label
                                    htmlFor="svg-input"
                                    className="font-outfit font-semibold text-[var(--color-ink)] text-sm"
                                >
                                    SVG input
                                </label>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSvgInput(EXAMPLE_SVG);
                                        setResult(null);
                                        setCopied(false);
                                    }}
                                    className="text-xs font-mono text-[#0064E0] hover:text-[#0052B3] underline-offset-4"
                                >
                                    Load example
                                </button>
                            </div>
                            <textarea
                                id="svg-input"
                                value={svgInput}
                                onChange={(e) => {
                                    setSvgInput(e.target.value);
                                    setResult(null);
                                    setCopied(false);
                                }}
                                className="w-full h-64 mt-2 rounded-lg border border-[var(--color-border)] bg-transparent px-4 py-3 text-sm font-mono text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[#0064E0]/30 focus:border-[#0064E0] transition-all resize-y"
                                placeholder="Paste SVG markup here…"
                                spellCheck={false}
                            />
                            <div className="flex items-center gap-3 mt-3">
                                <input
                                    ref={fileInputRef}
                                    id="svg-file"
                                    type="file"
                                    accept="image/svg+xml"
                                    className="sr-only"
                                    onChange={handleFileChange}
                                />
                                <label
                                    htmlFor="svg-file"
                                    className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-paper-light)] text-xs font-medium text-[var(--color-ink-muted)] hover:bg-[#0064E0]/5 hover:text-[#0064E0] transition-colors cursor-pointer"
                                >
                                    Upload .svg file
                                </label>
                                <span className="ml-auto text-[10px] font-mono text-[var(--color-ink-faint)]">
                                    Client-side only
                                </span>
                            </div>
                        </div>

                        <div className="rounded-[var(--radius-container)] border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm p-5 sm:p-7">
                            <div className="flex items-center gap-2 mb-3">
                                <span className="font-outfit font-semibold text-[var(--color-ink)] text-sm">Output language</span>
                                <div className="flex items-center gap-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-paper-light)]">
                                    <button
                                        onClick={() => setLang('tsx')}
                                        className={`
                                            px-3 py-1.5 rounded-md text-xs font-medium transition-colors
                                            ${lang === 'tsx'
                                                ? 'bg-[#0064E0] text-white shadow-xs'
                                                : 'text-[var(--color-ink-muted)] hover:text-[#0064E0]'}
                                        `}
                                    >
                                        TypeScript (.tsx)
                                    </button>
                                    <button
                                        onClick={() => setLang('jsx')}
                                        className={`
                                            px-3 py-1.5 rounded-md text-xs font-medium transition-colors
                                            ${lang === 'jsx'
                                                ? 'bg-[#0064E0] text-white shadow-xs'
                                                : 'text-[var(--color-ink-muted)] hover:text-[#0064E0]'}
                                        `}
                                    >
                                        JavaScript (.jsx)
                                    </button>
                                </div>
                            </div>
                            <button
                                onClick={handleConvert}
                                disabled={isConverting || !svgInput.trim()}
                                className="w-full py-3.5 rounded-lg bg-[#0064E0] text-white font-outfit font-semibold hover:bg-[#0052B3] disabled:opacity-50 disabled:pointer-events-none transition-all shadow-xs active:scale-[0.98]"
                            >
                                {isConverting ? 'Converting…' : 'Convert to React Native'}
                            </button>
                        </div>
                    </div>

                    {/* Output column */}
                    <div className="lg:col-span-7 space-y-4">
                        {result && result.error ? (
                            <div className="rounded-lg border border-[#E3193B]/20 bg-[#FDF2F4] p-4">
                                <h3 className="font-outfit font-bold text-sm text-[#C4122F] mb-1">Conversion error</h3>
                                <p className="text-sm text-[#C4122F]/90">{result.error}</p>
                            </div>
                        ) : null}

                        {result && result.code ? (
                            <>
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-2">
                                        <span className="font-outfit font-semibold text-[var(--color-ink)] text-sm">Generated code</span>
                                        <span className="text-[10px] font-mono text-[var(--color-ink-faint)] uppercase tracking-wider">{ext.toUpperCase()}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={handleCopy}
                                            disabled={!result.code}
                                            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] text-xs font-medium text-[var(--color-ink-muted)] hover:bg-[#FAF8F5] transition-colors disabled:opacity-50 disabled:pointer-events-none"
                                        >
                                            {copied ? (
                                                <span className="flex items-center gap-1 text-[#0D8626] font-bold">Copied ✓</span>
                                            ) : (
                                                <>
                                                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
                                                    Copy code
                                                </>
                                            )}
                                        </button>
                                        <button
                                            onClick={handleDownload}
                                            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0064E0] text-white text-xs font-medium hover:bg-[#0052B3] transition-colors shadow-xs active:scale-[0.98]"
                                        >
                                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                                            Download SvgComponent.{ext}
                                        </button>
                                    </div>
                                </div>

                                <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-card-subtle)] shadow-sm overflow-hidden">
                                    <pre className="m-0 p-0 overflow-x-auto">
                                        <code
                                            className="block p-4 sm:p-5 text-xs sm:text-sm font-mono leading-relaxed text-[var(--color-ink)]"
                                            dangerouslySetInnerHTML={{ __html: syntaxHighlight(result.code) }}
                                        />
                                    </pre>
                                </div>

                                <div className="mt-6 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm p-5 sm:p-7">
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="font-outfit font-semibold text-[var(--color-ink)] text-sm">Preview</span>
                                        <span className="text-[10px] font-mono text-[var(--color-ink-faint)] uppercase tracking-wide">original svg</span>
                                    </div>
                                    <div className="flex items-center justify-center min-h-[200px] rounded-lg border border-[var(--color-border-subtle)] bg-[#FAF8F5] overflow-hidden relative">
                                        <div
                                            className="w-full h-full overflow-auto max-w-full max-h-full"
                                            dangerouslySetInnerHTML={{ __html: sanitizeSvg(svgInput) }}
                                        />
                                    </div>
                                    <p className="mt-3 text-xs text-[var(--color-ink-faint)] leading-relaxed">
                                        Preview renders your original SVG markup. The converted output draws the
                                        same shapes using <span className="font-mono">react-native-svg</span>
                                        components in React Native.
                                    </p>
                                </div>
                            </>
                        ) : (
                            <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm p-5 sm:p-7 text-center">
                                <p className="text-[var(--color-ink-muted)] text-sm leading-relaxed">
                                    Convert an SVG above to see generated <span className="font-mono">react-native-svg</span>
                                    code and a live preview here.
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                <section className="mt-16 sm:mt-24 border-t border-[var(--color-border-subtle)] pt-12 sm:pt-16">
                    <h2 className="font-outfit text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-ink)] mb-2">How to use</h2>
                    <p className="text-[var(--color-ink-muted)] mb-8 leading-relaxed">
                        1. Paste SVG markup into the editor or upload an .svg file (read locally via FileReader —
                        no upload). 2. Pick TypeScript or JavaScript output. 3. Click Convert. 4. Preview the
                        original SVG, then copy or download the generated component for use with{' '}
                        <span className="font-mono">react-native-svg</span>.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-5 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)]">
                            <h3 className="font-outfit font-bold text-sm text-[var(--color-ink)] mb-2">Supported elements</h3>
                            <p className="text-xs text-[var(--color-ink-muted)] leading-relaxed">
                                Svg, Rect, Circle, Ellipse, Line, Polyline, Polygon, Path, G, Defs, gradients
                                (linear/radial), Stop, and Use. Common props like fill, stroke, strokeWidth,
                                viewBox, transform, and d are mapped automatically.
                            </p>
                        </div>
                        <div className="p-5 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)]">
                            <h3 className="font-outfit font-bold text-sm text-[var(--color-ink)] mb-2">Privacy</h3>
                            <p className="text-xs text-[var(--color-ink-muted)] leading-relaxed">
                                Conversion happens entirely in your browser using the SVG markup you provide.
                                Files are read with FileReader and never sent to any server.
                            </p>
                        </div>
                    </div>

                    <h2 className="font-outfit text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-ink)] mt-12 sm:mt-16 mb-6">FAQ</h2>
                    <dl className="space-y-4">
                        <div className="border border-[var(--color-border)] rounded-lg p-4 sm:p-5">
                            <dt className="font-outfit font-bold text-sm text-[var(--color-ink)] mb-1">Do I need to install anything?</dt>
                            <dd className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
                                No. The converter runs in the browser. To render the generated code in a
                                project, install <span className="font-mono">react-native-svg</span>.
                            </dd>
                        </div>
                        <div className="border border-[var(--color-border)] rounded-lg p-4 sm:p-5">
                            <dt className="font-outfit font-bold text-sm text-[var(--color-ink)] mb-1">TSX or JSX — which should I pick?</dt>
                            <dd className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
                                Pick TypeScript (.tsx) for type-safe React Native projects.                                 Pick JavaScript (.jsx) for plain React Native or Expo projects without TypeScript.
                            </dd>
                        </div>
                        <div className="border border-[var(--color-border)] rounded-lg p-4 sm:p-5">
                            <dt className="font-outfit font-bold text-sm text-[var(--color-ink)] mb-1">Is my SVG sent to a server?</dt>
                            <dd className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
                                No. All parsing and code generation happens client-side in your browser. Uploaded
                                files are read locally with FileReader and are never uploaded anywhere.
                            </dd>
                        </div>
                        <div className="border border-[var(--color-border)] rounded-lg p-4 sm:p-5">
                            <dt className="font-outfit font-bold text-sm text-[var(--color-ink)] mb-1">Why did conversion fail?</dt>
                            <dd className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
                                Make sure the input has a root <span className="font-mono">&lt;svg&gt;</span> element. Unsupported tags
                                or malformed markup produce a clear error message above.
                            </dd>
                        </div>
                    </dl>
                </section>
            </div>
        </div>
    );
}
