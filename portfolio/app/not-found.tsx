import Link from 'next/link';
import { PageHero } from '@/components/portfolio/Design';

export default function NotFound() {
    return (
        <PageHero
            title={
                <>
                    Page <em>not found.</em>
                </>
            }
        >
            <p>The page may have moved.</p>
            <Link href="/" className="btn">
                Back to the portfolio ↗
            </Link>
        </PageHero>
    );
}
