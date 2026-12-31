import { useEffect, useRef, useState } from 'react';
import './timeline-mascot.css';

const clamp = (n: number) => Math.min(1, Math.max(0, n));

export default function UniversityMascot() {
    const anchorRef = useRef<HTMLDivElement>(null);
    const ref = useRef<HTMLDivElement>(null);
    const [jumping, setJumping] = useState(false);

    useEffect(() => {
        const anchor = anchorRef.current;
        const el = ref.current;
        if (!anchor || !el) return;

        const reduced = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;
        let current = 0;
        let frame = 0;

        const tick = () => {
            frame = requestAnimationFrame(tick);

            const rect = anchor.getBoundingClientRect();
            const vh = window.innerHeight;
            const size = el.offsetWidth;
            const target = reduced
                ? 1
                : clamp((vh * 1.1 - rect.top) / (vh * 0.45));

            const prev = current;
            current += (target - current) * (reduced ? 1 : 0.08);
            const t = current;

            const startX = -rect.left - size; // di luar layar sebelah kiri
            const endX = Math.max(0, rect.width * 0.08 - size / 2);
            const x = startX + (endX - startX) * t;
            const y = -50 - Math.sin(t * Math.PI) * 80; // melompat melengkung
            const tilt = Math.min(22, Math.max(-22, (current - prev) * 900));

            el.style.transform = `translate3d(${x}px, ${y - el.offsetHeight / 2}px, 0) rotate(${tilt}deg)`;
            el.style.visibility = t < 0.01 ? 'hidden' : 'visible';
            el.classList.toggle('is-landed', t > 0.97);
        };

        tick();
        return () => cancelAnimationFrame(frame);
    }, []);

    return (
        <div
            ref={anchorRef}
            style={{
                position: 'relative',
                zIndex: 50,
                width: '100%',
                height: 0,
                alignSelf: 'stretch',
            }}
        >
            <div
                ref={ref}
                className="tl-mascot"
                style={{ width: 'clamp(120px, 28vw, 170px)' }}
            >
                <span className="tl-mascot-bubble" aria-hidden="true">
                    {jumping ? 'Ayo jelajahi!' : 'Cari kampusmu!'}
                </span>

                <button
                    type="button"
                    aria-label="Sapa maskot"
                    className={`tl-mascot-button ${jumping ? 'is-jumping' : ''}`}
                    onClick={() => setJumping(true)}
                    onAnimationEnd={() => setJumping(false)}
                >
                    <img
                        src="/images/ornaments/mascot.png"
                        alt=""
                        draggable={false}
                    />
                </button>
            </div>
        </div>
    );
}
