'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

interface TriageResult {
    category: string;
    severity: string;
    cause: string;
    steps: string[];
    estimate: string;
}

const PRESETS = [
    {
        label: 'Android Keyboard Covers Input',
        text: 'React Native TextInput inside modal gets covered by keyboard on Android 15 edge-to-edge mode',
    },
    {
        label: 'Expo / Gradle Build Fails',
        text: 'Gradle sync failed: Duplicate class kotlin.collections found in modules after upgrading SDK',
    },
    {
        label: 'Next.js Hydration Mismatch',
        text: 'Hydration failed because the server rendered HTML didn\'t match the client Date.now() output',
    },
];

function analyzeIssue(input: string): TriageResult | null {
    const q = input.trim().toLowerCase();
    if (!q) return null;

    if (q.includes('keyboard') || q.includes('inset') || q.includes('edge-to-edge') || q.includes('textinput')) {
        return {
            category: 'Android WindowInsets & Keyboard Sync',
            severity: 'High UX Impact',
            cause: 'Android 15 enforces edge-to-edge rendering where adjustResize alone no longer shrinks WebView/RN roots inside modals.',
            steps: [
                'Set softwareKeyboardLayoutMode: "pan" or handle WindowInsetsCompat.Type.ime() explicitly.',
                'Drive bottom padding on the UI thread with Reanimated useAnimatedKeyboard().',
                'Wrap modal content in SafeAreaProvider with initialWindowMetrics.',
            ],
            estimate: '24–48 hr targeted fix',
        };
    }

    if (q.includes('gradle') || q.includes('kotlin') || q.includes('expo') || q.includes('xcode') || q.includes('pod')) {
        return {
            category: 'Native Build & Dependency Conflict',
            severity: 'Release Blocker',
            cause: 'Transitive Kotlin stdlib / native module version mismatch between autolinked React Native packages.',
            steps: [
                'Pin kotlinVersion & compileSdkVersion in android/build.gradle or expo-build-properties.',
                'Inspect dependency tree with ./gradlew app:dependencies --configuration releaseRuntimeClasspath.',
                'Exclude duplicate transitive artifacts or align library versions via resolutions.',
            ],
            estimate: '1–2 day build stabilization',
        };
    }

    if (q.includes('hydration') || q.includes('ssr') || q.includes('use client') || q.includes('lcp') || q.includes('cls')) {
        return {
            category: 'Next.js SSR / Core Web Vitals',
            severity: 'Medium-High Impact',
            cause: 'Non-deterministic values (dates, random IDs, window checks) or oversized client bundles on initial render.',
            steps: [
                'Defer browser-only state to useEffect after mount; keep Server Components deterministic.',
                'Push "use client" boundaries down to small interactive leaf nodes.',
                'Reserve explicit width/height on media and dynamic-import heavy client widgets.',
            ],
            estimate: '1–3 day performance pass',
        };
    }

    return {
        category: 'Full-Stack / Mobile Diagnostic',
        severity: 'Needs Profiling',
        cause: 'Likely state synchronization, network waterfall, or native bridge bottleneck.',
        steps: [
            'Capture a reproducible minimal trace (React DevTools Profiler / Flipper / Perfetto).',
            'Isolate whether the bottleneck sits in JS execution, layout, or API latency.',
            'Apply deterministic state boundaries and automated regression checks.',
        ],
        estimate: '48 hr architecture audit & fix',
    };
}

export default function AppTriageWidget() {
    const [input, setInput] = useState(PRESETS[0].text);
    const result = useMemo(() => analyzeIssue(input), [input]);

    return (
        <div className="gc triage-box">
            <div className="lab-card-head">
                <div>
                    <span className="lab-kicker">( TRIAGE ) PASTE YOUR BROKEN APP LOG OR BUG</span>
                    <h3>Instant Diagnostic &amp; Fix Plan</h3>
                </div>
            </div>

            <div className="triage-presets">
                {PRESETS.map((preset) => (
                    <button
                        key={preset.label}
                        type="button"
                        className="lab-pill"
                        onClick={() => setInput(preset.text)}
                    >
                        {preset.label}
                    </button>
                ))}
            </div>

            <textarea
                className="triage-input"
                rows={3}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Paste an Android keyboard bug, Gradle error, or Next.js hydration warning..."
                aria-label="Paste your bug or error log"
            />

            {result && (
                <div className="triage-result">
                    <div className="triage-meta">
                        <span><strong>Domain:</strong> {result.category}</span>
                        <span><strong>Severity:</strong> {result.severity}</span>
                        <span><strong>Est. Turnaround:</strong> {result.estimate}</span>
                    </div>
                    <p className="triage-cause">{result.cause}</p>
                    <ul className="triage-steps">
                        {result.steps.map((step) => (
                            <li key={step}>{step}</li>
                        ))}
                    </ul>
                    <div className="triage-actions">
                        <Link className="btn" href="/#contact">
                            Send this triage to Kowshik ↗
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}
