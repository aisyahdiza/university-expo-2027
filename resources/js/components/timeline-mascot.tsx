import { useEffect, useRef, useState } from 'react';
import './timeline-mascot.css';

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));

// Kurva bezier 4 titik, supaya jalur terbangnya melengkung
const bezier = (t: number, a: number, b: number, c: number, d: number) => {
    const u = 1 - t;
    return (
        u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d
    );
};

export default function TimelineMascot() {
    const ref = useRef<HTMLDivElement>(null);
    const [jumping, setJumping] = useState(false);

    useEffect(() => {
        const el = ref.current;
        const list = el?.parentElement;
        const section = el?.closest('section');
        if (!el || !list || !section) return;

        const reduced = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;
        let current = 0;
        let frame = 0;

        const tick = () => {
            frame = requestAnimationFrame(tick);

            const items = list.querySelectorAll<HTMLElement>('.timeline-item');
            if (items.length < 2) return;

            const rect = list.getBoundingClientRect();
            const size = el.offsetWidth;

            // Titik akhir: celah antara poin 1 & 2, di tepi kanan card
            const endY = items[1].offsetTop - 12;
            const room = section.getBoundingClientRect().right - rect.right;
            const endX = Math.min(rect.width, rect.width + room - size / 2 - 4);

            const vh = window.innerHeight;
            const target = reduced
                ? 1
                : clamp((vh * 1.25 - (rect.top + endY)) / (vh * 0.65));

            const prev = current;
            current += (target - current) * (reduced ? 1 : 0.08); // gerak halus
            const t = current;

            const x = bezier(
                t,
                rect.width / 2,
                rect.width * 0.4,
                rect.width * 1.12,
                endX,
            );
            const y = bezier(t, -260, endY * 0.1, -60, endY);
            const tilt = clamp((current - prev) * 900, -22, 22); // miring saat melaju
            const scale = 0.35 + 0.65 * t;

            el.style.transform = `translate3d(${x - size / 2}px, ${y - el.offsetHeight / 2}px, 0) rotate(${tilt}deg) scale(${scale})`;
            el.style.opacity = String(clamp(t * 6));
            el.style.visibility = t < 0.01 ? 'hidden' : 'visible';
            el.classList.toggle('is-landed', t > 0.97);
        };

        tick();
        return () => cancelAnimationFrame(frame);
    }, []);

    return (
        <div ref={ref} className="tl-mascot">
            <span className="tl-mascot-bubble" aria-hidden="true">
                {jumping ? 'Sampai ketemu!' : 'Hello!'}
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
    );
}
