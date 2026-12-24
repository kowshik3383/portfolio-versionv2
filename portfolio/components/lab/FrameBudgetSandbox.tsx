'use client';

import { useEffect, useRef, useState } from 'react';

type RenderMode = 'optimized' | 'janky';

export default function FrameBudgetSandbox() {
    const [mode, setMode] = useState<RenderMode>('optimized');
    const [running, setRunning] = useState(true);
    const [fps, setFps] = useState(60);
    const [frameMs, setFrameMs] = useState(16.6);
    const [droppedFrames, setDroppedFrames] = useState(0);
    const [bars, setBars] = useState<number[]>(() => Array(24).fill(16));

    const boxRef = useRef<HTMLDivElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!running) return;
        let rafId = 0;
        let lastTime = performance.now();
        let frameCount = 0;
        let windowStart = lastTime;
        let angle = 0;

        const tick = (now: number) => {
            const dt = now - lastTime;
            lastTime = now;
            frameCount += 1;

            // Simulate janky main-thread layout thrash + heavy synchronous loop when in janky mode
            if (mode === 'janky') {
                const startBusy = performance.now();
                while (performance.now() - startBusy < 26) {
                    // Intentional busy-wait to demonstrate main-thread frame budget exhaustion
                }
            }

            angle += 0.05;
            const box = boxRef.current;
            const stage = stageRef.current;
            if (box && stage) {
                const maxX = Math.max(40, stage.clientWidth - 92);
                const x = ((Math.sin(angle) + 1) / 2) * maxX;
                const y = Math.cos(angle * 2) * 18;
                if (mode === 'optimized') {
                    box.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
                    box.style.left = '0px';
                    box.style.top = '0px';
                } else {
                    // Force layout invalidation via top/left instead of GPU transform
                    box.style.transform = 'none';
                    box.style.left = `${x.toFixed(1)}px`;
                    box.style.top = `${y.toFixed(1)}px`;
                    void stage.offsetHeight;
                }
            }

            if (dt > 24) {
                setDroppedFrames((prev) => prev + 1);
            }

            if (now - windowStart >= 350) {
                const currentFps = Math.min(120, Math.round((frameCount * 1000) / (now - windowStart)));
                const avgMs = Number(((now - windowStart) / frameCount).toFixed(1));
                setFps(currentFps);
                setFrameMs(avgMs);
                setBars((prev) => [...prev.slice(1), Math.min(55, Math.round(avgMs))]);
                frameCount = 0;
                windowStart = now;
            }

            rafId = requestAnimationFrame(tick);
        };

        rafId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafId);
    }, [mode, running]);

    const healthy = fps >= 50;

    return (
        <div className="gc lab-card">
            <div className="lab-card-head">
                <div>
                    <span className="lab-kicker">( 01 ) FRAME BUDGET SANDBOX</span>
                    <h3>60fps GPU Transform vs. Main-Thread Jank</h3>
                </div>
                <div className="lab-controls">
                    <button
                        type="button"
                        className={`lab-pill ${mode === 'optimized' ? 'active' : ''}`}
                        onClick={() => {
                            setMode('optimized');
                            setDroppedFrames(0);
                        }}
                    >
                        GPU Transform
                    </button>
                    <button
                        type="button"
                        className={`lab-pill ${mode === 'janky' ? 'active warn' : ''}`}
                        onClick={() => {
                            setMode('janky');
                            setDroppedFrames(0);
                        }}
                    >
                        Layout Thrash
                    </button>
                    <button
                        type="button"
                        className="lab-pill"
                        onClick={() => setRunning((r) => !r)}
                    >
                        {running ? 'Pause' : 'Resume'}
                    </button>
                </div>
            </div>

            <div className="lab-metrics">
                <div className="lab-metric">
                    <small>Live FPS</small>
                    <strong className={healthy ? 'ok' : 'bad'}>{fps} fps</strong>
                </div>
                <div className="lab-metric">
                    <small>Frame Time</small>
                    <strong className={frameMs <= 18 ? 'ok' : 'bad'}>{frameMs} ms</strong>
                </div>
                <div className="lab-metric">
                    <small>Dropped (&gt;24ms)</small>
                    <strong>{droppedFrames}</strong>
                </div>
            </div>

            <div ref={stageRef} className="lab-stage" aria-label="Animation stage">
                <div ref={boxRef} className={`lab-orb ${mode}`}>
                    <span>{mode === 'optimized' ? 'GPU' : 'CPU'}</span>
                </div>
            </div>

            <div className="lab-bars" aria-hidden="true">
                {bars.map((ms, idx) => (
                    <span
                        key={idx}
                        className={`lab-bar ${ms > 20 ? 'bad' : 'ok'}`}
                        style={{ height: `${Math.max(18, Math.min(100, ms * 1.8))}%` }}
                    />
                ))}
            </div>
            <p className="lab-note">
                {mode === 'optimized'
                    ? 'Using translate3d() keeps animation on the compositor thread — zero layout recalculations.'
                    : 'Mutating left/top + reading offsetHeight inside rAF blocks the main thread and blows the 16.6ms budget.'}
            </p>
        </div>
    );
}
