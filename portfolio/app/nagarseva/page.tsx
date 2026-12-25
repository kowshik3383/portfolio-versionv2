import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
    ArrowLeft,
    ArrowUpRight,
    CheckCircle2,
    Layers,
    MapPin,
    ShieldCheck,
    Smartphone,
} from 'lucide-react';

export const metadata: Metadata = {
    title: 'NagarSeva — Civic Grievance & Municipal Operations Suite | Kowshik Valipireddy',
    description:
        'Full-stack multi-tenant civic platform serving Ashta and Urun-Ishwarpur Municipal Councils across four live Google Play apps (NagarSeva Citizen & Official), a Next.js 16 admin portal, and an Express + PostgreSQL API.',
    alternates: {
        canonical: 'https://kowshikvalipireddy.site/nagarseva',
    },
    openGraph: {
        title: 'NagarSeva — Multi-Tenant Civic Operations Platform',
        description:
            'Explore the four live NagarSeva Android apps on Google Play for Ashta and Urun-Ishwarpur, real app mockups, and multi-tenant architecture.',
        url: 'https://kowshikvalipireddy.site/nagarseva',
        siteName: 'Kowshik Valipireddy Portfolio',
        type: 'website',
        images: [
            {
                url: '/projects/nagarseva/store/citizen-ashta/screen-1.png',
                width: 1052,
                height: 1870,
                alt: 'NagarSeva Play Store Showcase',
            },
        ],
    },
};

interface AppRow {
    index: string;
    name: string;
    subtitle: string;
    council: string;
    audience: 'Citizen App' | 'Official Field App';
    packageId: string;
    playStoreUrl: string;
    icon: string;
    screens: [string, string, string];
    surface: string;
    pillClass: string;
    summary: string;
    highlights: string[];
    stack: string[];
}

const APP_ROWS: AppRow[] = [
    {
        index: '01',
        name: 'NagarSeva Citizen Ashta',
        subtitle: 'Public Grievance & Civic Services',
        council: 'Ashta Municipal Council',
        audience: 'Citizen App',
        packageId: 'org.nagaraseva.citizen.ashta',
        playStoreUrl:
            'https://play.google.com/store/apps/details?id=org.nagaraseva.citizen.ashta&hl=en_IN',
        icon: '/projects/nagarseva/store/citizen-ashta/icon.png',
        screens: [
            '/projects/nagarseva/store/citizen-ashta/screen-1.png',
            '/projects/nagarseva/store/citizen-ashta/screen-2.png',
            '/projects/nagarseva/store/citizen-ashta/screen-3.png',
        ],
        surface: 'bg-[#F4F7FB]',
        pillClass: 'bg-[#0064E0]/10 text-[#0064E0]',
        summary:
            'Enables Ashta residents to capture geotagged photos of civic issues—roads, water supply, streetlights, sanitation, and drainage—and track resolution progress in real time.',
        highlights: [
            'Geotagged photo & ward-pinpoint reporting in under 2 minutes',
            '16 structured civic categories with automatic department routing',
            'Live ticket timeline, SLA status updates, and resolution proof',
            'Bilingual Marathi & English interface with mobile OTP sign-in',
        ],
        stack: ['React Native', 'Expo SDK 58', 'TypeScript', 'GPS & Maps'],
    },
    {
        index: '02',
        name: 'NagarSeva Official Ashta',
        subtitle: 'Field Officer Dispatch & SLA Console',
        council: 'Ashta Field Operations',
        audience: 'Official Field App',
        packageId: 'org.nagaraseva.official.ashta',
        playStoreUrl:
            'https://play.google.com/store/apps/details?id=org.nagaraseva.official.ashta&hl=en_IN',
        icon: '/projects/nagarseva/store/official-ashta/icon.png',
        screens: [
            '/projects/nagarseva/store/official-ashta/screen-1.png',
            '/projects/nagarseva/store/official-ashta/screen-2.png',
            '/projects/nagarseva/store/official-ashta/screen-3.png',
        ],
        surface: 'bg-[#FAF6F2]',
        pillClass: 'bg-amber-600/10 text-amber-800',
        summary:
            'Built for Ashta municipal engineers and sanitation supervisors to receive ward-assigned tickets, navigate to complaint coordinates, and upload geo-verified closure photos.',
        highlights: [
            'Role-based officer queue filtered by ward and department',
            'Mandatory before/after photo verification for ticket closure',
            'SLA countdown indicators and priority escalation alerts',
            'Instant sync with the Next.js municipal admin portal',
        ],
        stack: ['React Native', 'RBAC Auth', 'Camera & Geo-Proof', 'REST API'],
    },
    {
        index: '03',
        name: 'NagarSeva Official Urun',
        subtitle: 'Field Officer Dispatch & SLA Console',
        council: 'Urun-Ishwarpur Field Operations',
        audience: 'Official Field App',
        packageId: 'org.nagaraseva.official',
        playStoreUrl:
            'https://play.google.com/store/apps/details?id=org.nagaraseva.official&hl=en_IN',
        icon: '/projects/nagarseva/store/official-urun/icon.png',
        screens: [
            '/projects/nagarseva/store/official-urun/screen-1.png',
            '/projects/nagarseva/store/official-urun/screen-2.png',
            '/projects/nagarseva/store/official-urun/screen-3.png',
        ],
        surface: 'bg-[#F5F4FA]',
        pillClass: 'bg-violet-600/10 text-violet-800',
        summary:
            'Powers Urun-Ishwarpur’s municipal field staff with real-time grievance assignment, field inspection logs, and transparent closure workflows synced to city leadership.',
        highlights: [
            'Dedicated Urun-Ishwarpur tenant build live on Google Play',
            'Automated CI/CD Android AAB & APK release workflows',
            'Audit-logged status transitions backed by PostgreSQL & Prisma',
            'Real-time supervisor visibility into ward turnaround times',
        ],
        stack: ['React Native', 'PostgreSQL', 'Prisma ORM', 'CI/CD AAB'],
    },
    {
        index: '04',
        name: 'NagarSeva Citizen Urun',
        subtitle: 'Public Grievance & Civic Services',
        council: 'Urun-Ishwarpur Municipal Council',
        audience: 'Citizen App',
        packageId: 'org.nagaraseva.citizen.urun',
        playStoreUrl:
            'https://play.google.com/store/apps/details?id=org.nagaraseva.citizen.urun&hl=en_IN',
        icon: '/projects/nagarseva/store/citizen-urun/icon.png',
        screens: [
            '/projects/nagarseva/store/citizen-urun/screen-1.png',
            '/projects/nagarseva/store/citizen-urun/screen-2.png',
            '/projects/nagarseva/store/citizen-urun/screen-3.png',
        ],
        surface: 'bg-[#F2F8F6]',
        pillClass: 'bg-emerald-600/10 text-emerald-800',
        summary:
            'Dedicated tenant build for Urun-Ishwarpur citizens, sharing one multi-tenant codebase while isolating branding, ward boundaries, municipal crests, and department SLAs.',
        highlights: [
            'Tenant-isolated branding, municipal crest, and ward directory',
            'Push notifications for assignment, field inspection, and closure',
            'Offline-tolerant draft capture for low-connectivity wards',
            'Unified REST & OpenAPI integration with tenant header routing',
        ],
        stack: ['React Native', 'Expo EAS', 'Multi-Tenant Config', 'Push Alerts'],
    },
];

const ARCHITECTURE_PILLARS = [
    {
        icon: Layers,
        title: 'Multi-Tenant Monorepo',
        detail:
            'Single pnpm workspace powering 4 tenant Android apps, a Next.js 16 Admin Portal, and a shared Express + TypeScript backend.',
    },
    {
        icon: Smartphone,
        title: '4 Live Google Play Apps',
        detail:
            'Automated EAS & GitHub Actions pipelines producing signed `.aab` bundles for Citizen and Official apps across Ashta and Urun-Ishwarpur.',
    },
    {
        icon: ShieldCheck,
        title: 'Production API & Redis',
        detail:
            'Express + Prisma + PostgreSQL + Redis backend with Swagger/OpenAPI docs, RBAC permissions, and tenant-scoped data isolation.',
    },
];

export default function NagarSevaPage() {
    return (
        <div className="min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)]">
            {/* Top Navigation Bar */}
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-6 flex flex-wrap items-center justify-between gap-4">
                <Link
                    href="/#work"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-ink-muted)] hover:text-[#0064E0] transition-colors"
                >
                    <ArrowLeft className="size-4" />
                    <span>Back to portfolio</span>
                </Link>
                <Link
                    href="/projects/nagarseva"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0064E0] hover:underline underline-offset-4"
                >
                    <span>Technical case study</span>
                    <ArrowUpRight className="size-4" />
                </Link>
            </div>

            {/* Hero Section */}
            <header className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-16">
                <div className="rounded-[2rem] bg-white p-6 sm:p-10 lg:p-12 shadow-[0_20px_60px_-24px_rgba(10,19,23,0.1)]">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0064E0]/8 text-xs font-mono font-medium text-[#0064E0] mb-6">
                        <MapPin className="size-3.5" />
                        <span>Ashta &amp; Urun-Ishwarpur · Live on Google Play</span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                        <div className="lg:col-span-7">
                            <h1 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.08] mb-5">
                                NagarSeva — Civic Grievance &amp; Municipal Operations Suite
                            </h1>
                            <p className="text-base sm:text-lg text-[var(--color-ink-muted)] leading-relaxed mb-8">
                                A multi-tenant civic platform bridging citizens and municipal field
                                teams across two cities. Built with four live React Native Android
                                apps on Google Play, a Next.js 16 command portal, and a PostgreSQL +
                                Express backend.
                            </p>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                <div className="rounded-2xl bg-[var(--color-paper)] p-4">
                                    <div className="font-outfit text-2xl font-bold text-[#0064E0]">
                                        4
                                    </div>
                                    <div className="text-xs text-[var(--color-ink-muted)]">
                                        Play Store Apps
                                    </div>
                                </div>
                                <div className="rounded-2xl bg-[var(--color-paper)] p-4">
                                    <div className="font-outfit text-2xl font-bold text-[#0064E0]">
                                        2
                                    </div>
                                    <div className="text-xs text-[var(--color-ink-muted)]">
                                        Municipalities
                                    </div>
                                </div>
                                <div className="rounded-2xl bg-[var(--color-paper)] p-4">
                                    <div className="font-outfit text-2xl font-bold text-[#0064E0]">
                                        16
                                    </div>
                                    <div className="text-xs text-[var(--color-ink-muted)]">
                                        Civic Categories
                                    </div>
                                </div>
                                <div className="rounded-2xl bg-[var(--color-paper)] p-4">
                                    <div className="font-outfit text-2xl font-bold text-[#0064E0]">
                                        1
                                    </div>
                                    <div className="text-xs text-[var(--color-ink-muted)]">
                                        Shared API Core
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="grid grid-cols-2 gap-3">
                                <div className="overflow-hidden rounded-2xl shadow-md">
                                    <Image
                                        src="/projects/nagarseva/store/citizen-ashta/screen-1.png"
                                        alt="NagarSeva Citizen Ashta Play Store mockup"
                                        width={526}
                                        height={935}
                                        className="w-full h-auto object-cover"
                                        priority
                                    />
                                </div>
                                <div className="overflow-hidden rounded-2xl shadow-md translate-y-4">
                                    <Image
                                        src="/projects/nagarseva/store/official-ashta/screen-1.png"
                                        alt="NagarSeva Official Ashta Play Store mockup"
                                        width={526}
                                        height={935}
                                        className="w-full h-auto object-cover"
                                        priority
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Four Distinct Dribbble-Style App Rows */}
            <section
                className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-16"
                aria-label="NagarSeva Google Play Applications"
            >
                <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                        <p className="text-xs font-mono uppercase tracking-widest text-[#0064E0] mb-2">
                            Live on Google Play
                        </p>
                        <h2 className="font-outfit text-2xl sm:text-3xl font-bold tracking-tight">
                            Four Dedicated Civic Apps
                        </h2>
                    </div>
                    <p className="text-sm text-[var(--color-ink-muted)] max-w-md">
                        Citizen and Official field-staff apps tailored per municipality from a
                        single multi-tenant Expo &amp; React Native architecture.
                    </p>
                </div>

                <div className="space-y-10">
                    {APP_ROWS.map((app, idx) => {
                        const isReversed = idx % 2 === 1;
                        return (
                            <article
                                key={app.packageId}
                                className={`rounded-[2rem] ${app.surface} p-6 sm:p-8 lg:p-10 shadow-[0_16px_50px_-24px_rgba(10,19,23,0.12)]`}
                            >
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                                    {/* Play Store Mockups Column (3 real store screenshots) */}
                                    <div
                                        className={`lg:col-span-6 ${
                                            isReversed ? 'lg:order-2' : 'lg:order-1'
                                        }`}
                                    >
                                        <div className="grid grid-cols-3 gap-3">
                                            {app.screens.map((screenSrc, sIdx) => (
                                                <a
                                                    key={screenSrc}
                                                    href={app.playStoreUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={`group overflow-hidden rounded-2xl shadow-md transition-transform duration-300 hover:-translate-y-1 ${
                                                        sIdx === 1 ? 'translate-y-2' : ''
                                                    }`}
                                                >
                                                    <Image
                                                        src={screenSrc}
                                                        alt={`${app.name} Play Store screenshot ${sIdx + 1}`}
                                                        width={526}
                                                        height={935}
                                                        className="w-full h-auto object-cover"
                                                    />
                                                </a>
                                            ))}
                                        </div>
                                    </div>

                                    {/* App Details Column */}
                                    <div
                                        className={`lg:col-span-6 ${
                                            isReversed ? 'lg:order-1' : 'lg:order-2'
                                        }`}
                                    >
                                        <div className="flex items-center gap-4 mb-5">
                                            <div className="size-14 shrink-0 overflow-hidden rounded-2xl bg-white shadow-sm">
                                                <Image
                                                    src={app.icon}
                                                    alt={`${app.name} icon`}
                                                    width={112}
                                                    height={112}
                                                    className="size-full object-cover"
                                                />
                                            </div>
                                            <div className="min-w-0">
                                                <div className="flex flex-wrap items-center gap-2 mb-1">
                                                    <span className="text-xs font-mono text-[var(--color-ink-muted)]">
                                                        ( {app.index} )
                                                    </span>
                                                    <span
                                                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${app.pillClass}`}
                                                    >
                                                        {app.audience}
                                                    </span>
                                                </div>
                                                <p className="text-xs font-medium text-[var(--color-ink-muted)]">
                                                    {app.council}
                                                </p>
                                            </div>
                                        </div>

                                        <h3 className="font-outfit text-2xl sm:text-3xl font-bold tracking-tight mb-1">
                                            {app.name}
                                        </h3>
                                        <p className="text-xs font-mono text-[var(--color-ink-muted)] mb-4">
                                            {app.packageId}
                                        </p>

                                        <p className="text-sm sm:text-base text-[var(--color-ink-muted)] leading-relaxed mb-5">
                                            {app.summary}
                                        </p>

                                        <ul className="space-y-2 mb-6">
                                            {app.highlights.map((item) => (
                                                <li
                                                    key={item}
                                                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--color-ink)]"
                                                >
                                                    <CheckCircle2 className="size-4 shrink-0 text-[#0064E0] mt-0.5" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                                            <div className="flex flex-wrap gap-2">
                                                {app.stack.map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="px-3 py-1 rounded-full bg-white/90 text-xs font-mono text-[var(--color-ink-muted)] shadow-2xs"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>

                                            <a
                                                href={app.playStoreUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 rounded-full bg-[#0A1317] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0064E0] transition-colors shadow-sm"
                                            >
                                                <span>View on Google Play</span>
                                                <ArrowUpRight className="size-3.5" />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>

            {/* Architecture Strip */}
            <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-20">
                <div className="rounded-[2rem] bg-white p-6 sm:p-10 shadow-[0_20px_60px_-24px_rgba(10,19,23,0.1)]">
                    <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div>
                            <p className="text-xs font-mono uppercase tracking-widest text-[#0064E0] mb-2">
                                System Architecture
                            </p>
                            <h2 className="font-outfit text-2xl sm:text-3xl font-bold tracking-tight">
                                Built for Multi-City Municipal Scale
                            </h2>
                        </div>
                        <Link
                            href="/projects/nagarseva"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-paper)] px-4 py-2 text-xs font-semibold hover:bg-[#0064E0] hover:text-white transition-colors"
                        >
                            <span>Full Engineering Case Study</span>
                            <ArrowUpRight className="size-3.5" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {ARCHITECTURE_PILLARS.map((pillar) => {
                            const Icon = pillar.icon;
                            return (
                                <div
                                    key={pillar.title}
                                    className="rounded-2xl bg-[var(--color-paper)] p-6"
                                >
                                    <div className="size-10 rounded-xl bg-[#0064E0]/10 text-[#0064E0] flex items-center justify-center mb-4">
                                        <Icon className="size-5" />
                                    </div>
                                    <h3 className="font-outfit text-lg font-bold mb-2">
                                        {pillar.title}
                                    </h3>
                                    <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
                                        {pillar.detail}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div>
    );
}
