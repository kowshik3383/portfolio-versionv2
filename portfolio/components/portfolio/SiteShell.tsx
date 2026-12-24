'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { GENERAL_INFO, SOCIAL_LINKS } from '@/lib/data';
import { Glow, RoundLink } from './Design';

const toolLogos = [
    'react-native.svg',
    'next.png',
    'react.png',
    'ts.png',
    'postgreSQL.png',
    'node.png',
    'figma.svg',
    'docker.svg',
    'aws.png',
    'tailwind.png',
    'prisma.png',
    'expo.svg',
];

function LocalTime() {
    const [time, setTime] = useState('Loading IST…');

    useEffect(() => {
        const formatter = new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true,
        });
        const update = () => setTime(`${formatter.format(new Date())} IST`);

        update();
        const timer = window.setInterval(update, 1000);
        return () => window.clearInterval(timer);
    }, []);

    return <span className="big">{time}</span>;
}

function ContactForm() {
    const [status, setStatus] = useState<string | null>(null);

    async function sendRequest(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const name = String(form.get('n') || '');
        const email = String(form.get('e') || '');
        const message = String(form.get('m') || '');
        const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

        if (endpoint) {
            try {
                setStatus('Sending…');
                const res = await fetch(endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, message }),
                });
                if (res.ok) {
                    setStatus('Message sent. I will reply soon.');
                    event.currentTarget.reset();
                    return;
                }
            } catch {
                // Fall back to mailto below
            }
        }

        const subject = encodeURIComponent(`Project inquiry from ${name}`);
        const body = encodeURIComponent(`${message}\n\n${name} (${email})`);
        window.location.href = `mailto:${GENERAL_INFO.email}?subject=${subject}&body=${body}`;
        setStatus('Opened your email client with the message pre-filled.');
    }

    return (
        <form className="gc form" onSubmit={sendRequest}>
            <Glow />
            <h2>
                Let’s work together.{' '}
                <span>
                    Tell me about your web or React Native project and I’ll get
                    back to you soon.
                </span>
            </h2>
            <div className="fg">
                <label>
                    Name *
                    <input
                        name="n"
                        placeholder="Enter your name"
                        autoComplete="name"
                        required
                    />
                </label>
                <label>
                    Email *
                    <input
                        name="e"
                        type="email"
                        placeholder="Enter your email"
                        autoComplete="email"
                        required
                    />
                </label>
                <label className="w">
                    Message
                    <textarea
                        name="m"
                        rows={2}
                        placeholder="What are you building?"
                    />
                </label>
            </div>
            <div className="send">
                <button className="ghost" type="submit">
                    Get in touch ↗
                </button>
                {status && <p className="scope-status">{status}</p>}
            </div>
        </form>
    );
}

export default function SiteShell({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const isHome = pathname === '/';
    const navRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const nav = navRef.current;
        if (!nav) return;
        let previousY = window.scrollY;
        const onScroll = () => {
            const y = window.scrollY;
            nav.classList.toggle('hide', y > previousY && y > 140);
            previousY = y;
        };

        nav.classList.remove('hide');
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [pathname]);

    return (
        <>
            <svg
                className="badge-definition"
                width="0"
                height="0"
                aria-hidden="true"
            >
                <defs>
                    <path
                        id="badge-circle"
                        d="M59,59 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
                    />
                </defs>
            </svg>
            <nav className="site-nav" ref={navRef} aria-label="Main navigation">
                <Link className="logo" href={isHome ? '#top' : '/'}>
                    <b aria-hidden="true">K</b>Kowshik
                </Link>
                <div className="nav-links">
                    <Link href={isHome ? '#work' : '/#work'}>Work</Link>
                    <Link href="/lab">Lab</Link>
                    <Link href="/blog">Articles</Link>
                    <Link href="/resume">Resume</Link>
                    <Link className="btn" href={isHome ? '#contact' : '/#contact'}>
                        Get in touch
                    </Link>
                </div>
            </nav>
            <main id="top">{children}</main>
            <section
                className={isHome ? 'dk' : 'dk dk-compact'}
                id="contact"
                aria-label="Contact"
            >
                {isHome && (
                    <>
                        <p className="tr">Tools I ship with</p>
                        <div className="lgw" aria-hidden="true">
                            <div className="lg">
                                {[0, 1].map((index) => (
                                    <div className="lg-group" key={index}>
                                        {toolLogos.map((logo) => (
                                            <Image
                                                key={logo}
                                                src={`/logo/${logo}`}
                                                width={30}
                                                height={30}
                                                alt=""
                                                loading="lazy"
                                            />
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <ContactForm />
                    </>
                )}
                <footer className="site-footer">
                    <div>
                        <Link className="logo" href={isHome ? '#top' : '/'}>
                            <b aria-hidden="true">K</b>Kowshik
                        </Link>
                        <h4>
                            Building <em>apps</em>
                            <br />
                            that feel instant
                        </h4>
                        <RoundLink href="#top" label="Back to top" up />
                    </div>
                    <div>
                        <small>Email me</small>
                        <a
                            className="big"
                            href={`mailto:${GENERAL_INFO.email}`}
                        >
                            {GENERAL_INFO.email}
                        </a>
                        <small>Local time</small>
                        <LocalTime />
                        <div className="soc">
                            <a href={SOCIAL_LINKS[0].url}>GitHub</a>
                            <a href={SOCIAL_LINKS[1].url}>LinkedIn</a>
                            <Link href="/resume">Resume</Link>
                            {!isHome && <Link href="/blog">Articles</Link>}
                        </div>
                    </div>
                    <div className="cp">
                        <span>
                            © 2026 Kowshik Valipireddy. All rights reserved.
                        </span>
                        <span>
                            Available for new contracts &amp; engineering roles
                        </span>
                    </div>
                </footer>
            </section>
        </>
    );
}
