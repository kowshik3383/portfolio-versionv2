import type { Metadata } from 'next';
import FrameBudgetSandbox from '@/components/lab/FrameBudgetSandbox';
import FigmaCodePlayground from '@/components/lab/FigmaCodePlayground';
import StealMyStack from '@/components/lab/StealMyStack';
import AppTriageWidget from '@/components/lab/AppTriageWidget';
import './lab.css';

export const metadata: Metadata = {
    title: 'Interactive Engineering Lab | 60fps Sandbox, Figma AST & Stack Patterns',
    description:
        'Playable engineering lab by Kowshik Valipireddy: live 60fps GPU vs. layout-thrash frame meter, mini offline Figma-to-Tailwind JSX playground, app bug triage, and copy-pasteable patterns.',
};

export default function LabPage() {
    return (
        <section className="lab-shell">
            <header className="lab-hero">
                <span className="lab-kicker">( INTERACTIVE LAB )</span>
                <h1>Proof of craft, playable in the browser.</h1>
                <p>
                    Instead of just listing performance numbers, test them live:
                    inspect GPU vs. layout-thrashing frame budgets, generate
                    Tailwind JSX from Auto Layout controls, triage broken mobile
                    logs, or copy production patterns.
                </p>
            </header>

            <div className="lab-stack">
                <FrameBudgetSandbox />
                <FigmaCodePlayground />
                <AppTriageWidget />
                <StealMyStack />
            </div>
        </section>
    );
}
