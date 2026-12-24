import type { Metadata } from 'next';
import V1DarkPatternPortfolio from './V1DarkPatternPortfolio';

export const metadata: Metadata = {
    title: 'v1 — Dark Pattern Portfolio Edition',
    description:
        'Satirical UX showcase of Kowshik Valipireddy’s engineering portfolio demonstrating 12 dark patterns transparently (excluding rogue malware).',
};

export default function V1Page() {
    return <V1DarkPatternPortfolio />;
}
