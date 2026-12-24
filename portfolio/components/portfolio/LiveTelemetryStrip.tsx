'use client';

import { useEffect, useState } from 'react';

export default function LiveTelemetryStrip() {
    const [ttfb, setTtfb] = useState<string>('—');
    const [domReady, setDomReady] = useState<string>('—');
    const [cls, setCls] = useState<string>('0.000');

    useEffect(() => {
        const nav = performance.getEntriesByType('navigation')[0] as
            | PerformanceNavigationTiming
            | undefined;
        if (nav) {
            const ttfbMs = Math.max(1, Math.round(nav.responseStart - nav.requestStart));
            const domMs = Math.max(1, Math.round(nav.domContentLoadedEventEnd - nav.fetchStart));
            setTtfb(`${ttfbMs}ms`);
            setDomReady(`${domMs}ms`);
        }

        let clsScore = 0;
        let observer: PerformanceObserver | undefined;
        if (typeof PerformanceObserver !== 'undefined') {
            try {
                observer = new PerformanceObserver((list) => {
                    for (const entry of list.getEntries() as Array<PerformanceEntry & { value?: number; hadRecentInput?: boolean }>) {
                        if (!entry.hadRecentInput && typeof entry.value === 'number') {
                            clsScore += entry.value;
                            setCls(clsScore.toFixed(3));
                        }
                    }
                });
                observer.observe({ type: 'layout-shift', buffered: true });
            } catch {
                // layout-shift observer not supported in all browsers
            }
        }

        return () => observer?.disconnect();
    }, []);

    return (
        <div className="telemetry-strip" aria-label="Live runtime telemetry">
            <span>
                <b>RUNTIME TELEMETRY</b>
            </span>
            <span>TTFB: <b>{ttfb}</b></span>
            <span>DOM Ready: <b>{domReady}</b></span>
            <span>Live CLS: <b>{cls}</b></span>
            <span>Edge: <b>Cloudflare Pages</b></span>
        </div>
    );
}
