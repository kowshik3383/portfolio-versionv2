'use client';

import { useState } from 'react';
import { ArrowLeft, BatteryFull, Keyboard, Wifi } from 'lucide-react';
import { Glow } from '@/components/portfolio/Design';
import styles from './android-fixes.module.css';

const keyRows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

function PhonePreview({
    fixed = false,
    keyboardOpen,
}: {
    fixed?: boolean;
    keyboardOpen: boolean;
}) {
    return (
        <figure className={styles.comparison}>
            <div
                className={`${styles.phone} ${fixed ? styles.fixedPhone : ''}`}
                data-fixed={fixed}
                data-keyboard={keyboardOpen}
                aria-hidden="true"
            >
                <div className={styles.screen}>
                    <div className={styles.statusBar}>
                        <span>9:41</span>
                        <span>
                            <Wifi size={10} />
                            <BatteryFull size={12} />
                        </span>
                    </div>
                    <div className={styles.camera} />
                    <div className={styles.appHeader}>
                        <ArrowLeft size={13} /> Edit profile
                    </div>
                    <div className={styles.mockForm}>
                        <div className={styles.profile}>
                            <span className={styles.avatar}>AR</span>
                            <span>
                                <strong>Alex Rao</strong>
                                <small>Personal details</small>
                            </span>
                        </div>
                        <div>
                            <small>Display name</small>
                            <span className={styles.mockInput}>Alex Rao</span>
                        </div>
                        <div>
                            <small>About</small>
                            <span
                                className={`${styles.mockInput} ${keyboardOpen ? styles.activeInput : ''}`}
                            >
                                Mobile developer
                            </span>
                        </div>
                    </div>
                    <span className={styles.mockSave}>Save changes</span>
                    <div className={styles.keyboard}>
                        <div className={styles.suggestions}>
                            <span>I</span>
                            <span>have</span>
                            <span>the</span>
                        </div>
                        {keyRows.map((row) => (
                            <div className={styles.keys} key={row}>
                                {row.split('').map((key) => (
                                    <span key={key}>{key}</span>
                                ))}
                            </div>
                        ))}
                        <div className={styles.keys}>
                            <span>?123</span>
                            <span className={styles.spacebar}>English</span>
                            <span>✓</span>
                        </div>
                    </div>
                    <div className={styles.gestureBar} />
                </div>
            </div>
            <figcaption>
                <strong
                    className={fixed ? styles.afterLabel : styles.beforeLabel}
                >
                    {fixed ? 'After' : 'Before'}
                </strong>
                <span>
                    {fixed
                        ? 'Save stays reachable'
                        : keyboardOpen
                          ? 'Keyboard covers Save'
                          : 'Save is visible again'}
                </span>
            </figcaption>
        </figure>
    );
}

export default function KeyboardFixDemo() {
    const [keyboardOpen, setKeyboardOpen] = useState(true);

    return (
        <section
            className={`gc ${styles.demo}`}
            aria-labelledby="keyboard-demo-title"
        >
            <Glow />
            <header className={styles.demoHeader}>
                <div>
                    <p className={styles.demoKicker}>Interactive demo</p>
                    <h2 id="keyboard-demo-title">Keyboard safe area</h2>
                </div>
                <button
                    type="button"
                    className={styles.demoToggle}
                    aria-pressed={keyboardOpen}
                    onClick={() => setKeyboardOpen((open) => !open)}
                >
                    <Keyboard size={15} aria-hidden="true" />
                    {keyboardOpen ? 'Hide keyboard' : 'Show keyboard'}
                </button>
            </header>
            <div className={styles.phones}>
                <PhonePreview keyboardOpen={keyboardOpen} />
                <PhonePreview keyboardOpen={keyboardOpen} fixed />
            </div>
            <p className="sr-only" role="status">
                {keyboardOpen
                    ? 'Keyboard open. Only the fixed screen keeps Save visible.'
                    : 'Keyboard closed. Both screens show Save.'}
            </p>
        </section>
    );
}
