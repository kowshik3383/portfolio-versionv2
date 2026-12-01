'use client';

import { useEffect } from 'react';

function clamp(value: number) {
    return Math.min(1, Math.max(0, value));
}

export default function HomeMotion() {
    useEffect(() => {
        const home = document.querySelector<HTMLElement>('.home-reference');
        const pin = home?.querySelector<HTMLElement>('.pin');
        const stick = pin?.querySelector<HTMLElement>('.stick');
        const blob = pin?.querySelector<HTMLElement>('.blob');
        const message = pin?.querySelector<HTMLElement>('.bt');
        if (!home || !pin || !stick || !blob || !message) return;

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        );
        const mobile = window.matchMedia('(max-width: 760px)');
        const paragraphs = Array.from(
            home.querySelectorAll<HTMLElement>('.rv'),
        );
        const marquees = home.querySelectorAll<HTMLElement>('.mq');
        const cards = home.querySelectorAll<HTMLElement>('[data-px]');
        const facts = pin.querySelectorAll<HTMLElement>('.gl');
        const counters = home.querySelectorAll<HTMLElement>('[data-n]');
        const animations = new Set<number>();
        let frame = 0;

        function draw() {
            frame = 0;
            const height = window.innerHeight;

            paragraphs.forEach((paragraph) => {
                const progress = reducedMotion.matches
                    ? 1
                    : clamp(
                          (height * 0.85 -
                              paragraph.getBoundingClientRect().top) /
                              (height * 0.5),
                      );

                Array.from(paragraph.children).forEach((word, index) => {
                    (word as HTMLElement).style.opacity = String(
                        0.25 +
                            0.75 *
                                clamp(
                                    progress *
                                        paragraph.children.length *
                                        1.25 -
                                        index,
                                ),
                    );
                });
            });

            marquees.forEach((marquee) => {
                const offset =
                    (marquee.getBoundingClientRect().top - height * 0.6) * 0.5;
                marquee.style.transform = reducedMotion.matches
                    ? ''
                    : `translateX(${offset * Number(marquee.dataset.d)}px)`;
            });

            cards.forEach((card) => {
                const rect = card.getBoundingClientRect();
                const center = rect.top + rect.height / 2;
                const previousOffset =
                    Number.parseFloat(card.style.translate.split(' ')[1]) || 0;
                const offset =
                    (center - previousOffset - height / 2) *
                    -Number(card.dataset.px);
                card.style.translate =
                    mobile.matches || reducedMotion.matches
                        ? ''
                        : `0 ${offset}px`;
            });

            if (!pin || !stick || !blob || !message) return;
            const progress = reducedMotion.matches
                ? 1
                : clamp(
                      -pin.getBoundingClientRect().top /
                          (pin.offsetHeight - stick.offsetHeight),
                  );

            blob.style.transform = `translate(-50%, -50%) scale(${0.12 + progress * 9}) rotate(${progress * 50}deg)`;
            stick.style.background = progress > 0.42 ? 'var(--pur)' : '';
            message.style.opacity = String(clamp((progress - 0.3) / 0.15));
            message.style.transform = `translateY(${(1 - clamp((progress - 0.3) / 0.2)) * 40}px)`;
            facts.forEach((fact, index) => {
                const reveal = reducedMotion.matches
                    ? 1
                    : clamp((progress - 0.38 - index * 0.14) / 0.38);
                const angle = (index === 0 ? -7 : 7) * (1 - reveal * 0.6);
                fact.style.transform = `translateY(${(1 - reveal) * 90}vh) rotate(${angle}deg)`;
                fact.style.opacity = reveal > 0 ? '1' : '0';
            });
        }

        const requestDraw = () => {
            if (!frame) frame = window.requestAnimationFrame(draw);
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(({ isIntersecting, target }) => {
                if (!isIntersecting) return;
                observer.unobserve(target);
                const counter = target as HTMLElement;
                const number = counter.querySelector('span');
                if (!number || reducedMotion.matches) return;

                const value = Number(counter.dataset.n);
                const digits = Number(counter.dataset.d ?? 0);
                const started = performance.now();
                let animation = 0;
                const animate = (now: number) => {
                    animations.delete(animation);
                    const progress = reducedMotion.matches
                        ? 1
                        : clamp((now - started) / 1600);
                    number.textContent = (
                        value *
                        (1 - (1 - progress) ** 4)
                    ).toFixed(digits);
                    if (progress < 1) {
                        animation = window.requestAnimationFrame(animate);
                        animations.add(animation);
                    }
                };
                animate(started);
            });
        });

        counters.forEach((counter) => observer.observe(counter));
        window.addEventListener('scroll', requestDraw, { passive: true });
        window.addEventListener('resize', requestDraw);
        reducedMotion.addEventListener('change', requestDraw);
        draw();

        return () => {
            observer.disconnect();
            window.cancelAnimationFrame(frame);
            animations.forEach((animation) =>
                window.cancelAnimationFrame(animation),
            );
            window.removeEventListener('scroll', requestDraw);
            window.removeEventListener('resize', requestDraw);
            reducedMotion.removeEventListener('change', requestDraw);
        };
    }, []);

    return null;
}
