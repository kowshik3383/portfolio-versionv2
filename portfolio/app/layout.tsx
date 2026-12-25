import type { Metadata, Viewport } from 'next';
import { Hanken_Grotesk, JetBrains_Mono } from 'next/font/google';
import SiteShell from '@/components/portfolio/SiteShell';
import LogRocketProvider from '@/components/LogRocketProvider';
import './globals.css';
import './editorial.css';

const hanken = Hanken_Grotesk({
    subsets: ['latin'],
    variable: '--font-hanken',
    display: 'swap',
});

const jetbrains = JetBrains_Mono({
    weight: '400',
    subsets: ['latin'],
    variable: '--font-jetbrains',
    display: 'swap',
});

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    viewportFit: 'cover',
};

export const metadata: Metadata = {
    title: {
        default:
            'Kowshik Valipireddy | Full Stack & React Native Mobile Engineer',
        template: '%s | Kowshik Valipireddy',
    },
    description:
        'Official portfolio & engineering blog of Kowshik Valipireddy. Full Stack Developer, React Native Mobile Engineer, and AI Solutions Specialist specializing in Next.js, React, React Native (iOS & Android), TypeScript, Node.js, and high-performance cross-platform apps.',
    authors: [
        {
            name: 'Kowshik Valipireddy',
            url: 'https://kowshikvalipireddy.site',
        },
        { name: 'Kowshik' },
        { name: 'Valipireddy' },
    ],
    creator: 'Kowshik Valipireddy',
    publisher: 'Kowshik Valipireddy',
    metadataBase: new URL('https://kowshikvalipireddy.site'),
    alternates: {
        canonical: 'https://kowshikvalipireddy.site',
    },
    openGraph: {
        title: 'Kowshik Valipireddy | Full Stack & React Native Mobile Engineer',
        description:
            'Official portfolio and engineering blog of Kowshik Valipireddy. Explore featured web & mobile projects, technical articles, and AI workflows.',
        url: 'https://kowshikvalipireddy.site',
        siteName: 'Kowshik Valipireddy Portfolio',
        type: 'website',
        locale: 'en_US',
        images: [
            {
                url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80',
                width: 1200,
                height: 630,
                alt: 'Kowshik Valipireddy Portfolio',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Kowshik Valipireddy | Full Stack & React Native Engineer Portfolio',
        description:
            'Portfolio & technical engineering blog of Kowshik Valipireddy. Full Stack Development, React Native Mobile, React, Next.js, and AI.',
        images: [
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80',
        ],
        creator: '@kowshik3383',
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    verification: {
        google: 'WMm0NPpO5LZS9y6vHnHhJyk4nAXR69_ZRqS4svbD6Q8',
    },
    icons: {
        icon: [
            { url: '/favicon.ico', sizes: '48x48' },
            { url: '/icon-48.png', sizes: '48x48', type: 'image/png' },
            { url: '/icon-96.png', sizes: '96x96', type: 'image/png' },
            { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        ],
        apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const personSchema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Person',
                '@id': 'https://kowshikvalipireddy.site/#person',
                name: 'Kowshik Valipireddy',
                alternateName: [
                    'Kowshik',
                    'Valipireddy',
                    'kowshik3383',
                    'Kowshik V',
                    'kowshik valipireddy',
                    'Kowshik Developer',
                    'Kowshik React Native Developer',
                ],
                givenName: 'Kowshik',
                familyName: 'Valipireddy',
                url: 'https://kowshikvalipireddy.site',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3iU7_eaFHg4VstsVmXTGALCaWwVpFs7ewYduzp1K4n94mvB1MeDC4wkA&s=10',
                jobTitle: 'Full Stack Developer & React Native Mobile Engineer',
                description:
                    'Full Stack Developer, React Native Mobile Engineer, and AI Solutions Specialist building high-performance cross-platform mobile and web systems.',
                sameAs: [
                    'https://github.com/kowshik3383',
                    'https://www.linkedin.com/in/kowshikvalipireddy',
                ],
                knowsAbout: [
                    'Kowshik Valipireddy',
                    'React Native',
                    'Mobile App Development',
                    'Cross-Platform iOS & Android',
                    'Expo',
                    'Full Stack Development',
                    'Frontend Engineering',
                    'Backend Engineering',
                    'Next.js',
                    'React',
                    'TypeScript',
                    'Node.js',
                    'AI Agents',
                    'PostgreSQL',
                    'Prisma',
                ],
            },
            {
                '@type': 'WebSite',
                '@id': 'https://kowshikvalipireddy.site/#website',
                url: 'https://kowshikvalipireddy.site',
                name: 'Kowshik Valipireddy - Official Portfolio & Blog',
                alternateName: [
                    'Kowshik Portfolio',
                    'Valipireddy Portfolio',
                    'Kowshik Valipireddy Website',
                ],
                publisher: {
                    '@id': 'https://kowshikvalipireddy.site/#person',
                },
            },
        ],
    };

    return (
        <html lang="en" className={`${hanken.variable} ${jetbrains.variable}`}>
            <body>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(personSchema),
                    }}
                />
                <SiteShell>{children}</SiteShell>
                <LogRocketProvider />
            </body>
        </html>
    );
}
