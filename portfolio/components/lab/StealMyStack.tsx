'use client';

import { useState } from 'react';

interface PatternItem {
    id: string;
    tag: string;
    title: string;
    summary: string;
    code: string;
}

const PATTERNS: PatternItem[] = [
    {
        id: 'reanimated-kbd',
        tag: 'React Native · 120fps',
        title: 'Zero-Jank Keyboard Padding Worklet',
        summary: 'Syncs bottom padding directly on the UI thread via Reanimated without React bridge re-renders.',
        code: `const keyboard = useAnimatedKeyboard();
const animatedStyle = useAnimatedStyle(() => ({
  paddingBottom: Math.max(16, keyboard.height.value),
}));`,
    },
    {
        id: 'gsap-scope',
        tag: 'Next.js 15 · GSAP',
        title: 'Leak-Free useGSAP ScrollTrigger Scope',
        summary: 'Automatic tween reversion on React 19 strict-mode double-mounts and route transitions.',
        code: `useGSAP(() => {
  gsap.from('.reveal', {
    y: 24, opacity: 0, stagger: 0.06,
    scrollTrigger: { trigger: root.current, start: 'top 80%' },
  });
}, { scope: root });`,
    },
    {
        id: 'zod-api',
        tag: 'Node / Edge · BOLA Defense',
        title: 'Owner-Scoped Query Guard',
        summary: 'Prevents Broken Object Level Authorization by binding session ownership inside the database where clause.',
        code: `const record = await prisma.document.findFirst({
  where: { id: params.id, userId: session.userId },
});
if (!record) return Response.json({ error: 'Not found' }, { status: 404 });`,
    },
];

export default function StealMyStack() {
    const [copiedId, setCopiedId] = useState<string | null>(null);

    async function handleCopy(item: PatternItem) {
        try {
            await navigator.clipboard.writeText(item.code);
            setCopiedId(item.id);
            setTimeout(() => setCopiedId(null), 1600);
        } catch {
            // Clipboard unavailable
        }
    }

    return (
        <div className="steal-section">
            <div className="steal-head">
                <span className="lab-kicker">( 03 ) STEAL MY STACK</span>
                <h3>Copy-Pasteable Production Patterns</h3>
            </div>
            <div className="steal-grid">
                {PATTERNS.map((item) => (
                    <article key={item.id} className="gc steal-card">
                        <div className="steal-top">
                            <span className="lab-kicker">{item.tag}</span>
                            <button
                                type="button"
                                className="lab-pill"
                                onClick={() => handleCopy(item)}
                            >
                                {copiedId === item.id ? 'Copied ✓' : 'Copy'}
                            </button>
                        </div>
                        <h4>{item.title}</h4>
                        <p>{item.summary}</p>
                        <pre className="figma-code">
                            <code>{item.code}</code>
                        </pre>
                    </article>
                ))}
            </div>
        </div>
    );
}
