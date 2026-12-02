'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { PageHero } from '@/components/portfolio/Design';
import { captureException } from '@/lib/logrocket';

export default function ErrorPage({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        captureException(error, {
            digest: error.digest,
            route: window.location.pathname,
        });
    }, [error]);

    return (
        <PageHero
            title={
                <>
                    Something <em>went wrong.</em>
                </>
            }
        >
            <div className="editorial-actions">
                <button type="button" onClick={reset} className="btn">
                    Try again
                </button>
                <Link href="/" className="editorial-link">
                    Back to the portfolio ↗
                </Link>
            </div>
        </PageHero>
    );
}
