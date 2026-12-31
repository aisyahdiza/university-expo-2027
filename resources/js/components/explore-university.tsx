import { useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { Link } from '@inertiajs/react';
import { UNIVERSITIES } from '@/data/universities';
import UniversityMascot from '@/components/university-mascot';

const TOTAL = UNIVERSITIES.length;
const STEP = 200;

const wrap = (n: number) => ((n % TOTAL) + TOTAL) % TOTAL;

export default function ExploreUniversity() {
    const [active, setActive] = useState(0);
    const [drag, setDrag] = useState(0);

    const startX = useRef<number | null>(null);
    const dragged = useRef(false);

    const move = (n: number) => {
        setActive((a) => wrap(a + n));
    };

    const onDown = (e: PointerEvent<HTMLDivElement>) => {
        startX.current = e.clientX;
        dragged.current = false;
    };

    const onMove = (e: PointerEvent<HTMLDivElement>) => {
        if (startX.current === null) return;

        const distance = e.clientX - startX.current;

        if (!dragged.current && Math.abs(distance) > 5) {
            dragged.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
        }

        if (dragged.current) {
            setDrag(distance);
        }
    };

    const onUp = () => {
        if (Math.abs(drag) > 50) {
            move(Math.round(-drag / STEP) || -Math.sign(drag));
        }

        startX.current = null;
        setDrag(0);
    };

    return (
        <section
            id="universitas"
            className="overflow-hidden bg-[#11118a] px-6 py-24"
        >
            <div className="mx-auto max-w-6xl text-center">
                <h2 className="text-4xl font-black text-white md:text-5xl">
                    Explore your University!!!
                </h2>
                <div className="relative isolate ...">
                    {' '}
                    {/* div carousel kamu: tambah "relative isolate" */}
                    <div
                        className="relative mt-14 h-[430px] cursor-grab touch-pan-y select-none active:cursor-grabbing"
                        onPointerDown={onDown}
                        onPointerMove={onMove}
                        onPointerUp={onUp}
                        onPointerCancel={onUp}
                    >
                        {UNIVERSITIES.map((university, i) => {
                            const offset = wrap(i - active + 7) - 7;
                            const pos = offset + drag / STEP;
                            const far = Math.abs(pos);

                            const scale =
                                far <= 1
                                    ? 1.15 - 0.25 * far
                                    : 0.9 - 0.15 * (far - 1);

                            const blur = Math.min(Math.max(far - 1, 0), 1) * 3;

                            const opacity = Math.min(Math.max(3 - far, 0), 1);

                            return (
                                <article
                                    key={i}
                                    onClick={() => {
                                        if (!dragged.current) move(offset);
                                    }}
                                    className={`absolute top-6 left-1/2 w-64 overflow-hidden rounded-2xl bg-gray-100 shadow-2xl ${
                                        drag
                                            ? ''
                                            : 'transition-all duration-500'
                                    } ${far > 2.5 ? 'pointer-events-none' : ''}`}
                                    style={{
                                        transform: `translateX(calc(-50% + ${pos} * clamp(80px, 17vw, 215px))) scale(${Math.max(scale, 0.6)})`,
                                        filter: `blur(${blur}px)`,
                                        opacity,
                                        zIndex: 100 - Math.round(far * 10),
                                    }}
                                >
                                    {/* FOTO GEDUNG */}
                                    <img
                                        src={university.image}
                                        alt={`Gedung ${university.name}`}
                                        draggable={false}
                                        className="h-44 w-full bg-blue-200 object-cover"
                                    />

                                    {/* LOGO UNIVERSITAS */}
                                    <img
                                        src={university.logo}
                                        alt={`Logo ${university.name}`}
                                        draggable={false}
                                        className="relative mx-auto -mt-10 size-20 rounded-full bg-white object-contain p-1"
                                    />

                                    {/* INFORMASI UNIVERSITAS */}
                                    <div className="px-3 pt-2 pb-5">
                                        <h3 className="text-lg font-extrabold text-[#0b1250]">
                                            {university.name}
                                        </h3>

                                        <p className="mt-2 text-sm text-[#0b1250]">
                                            {university.location}
                                        </p>

                                        <a
                                            href="#"
                                            draggable={false}
                                            onClick={(e) => e.preventDefault()}
                                            className="mt-4 inline-block rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                                        >
                                            Detail →
                                        </a>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
                {/* TOMBOL NAVIGASI */}
                <div className="mt-6 flex justify-center gap-4">
                    <button
                        type="button"
                        aria-label="Sebelumnya"
                        onClick={() => move(-1)}
                        className="size-11 rounded-full border border-white/50 bg-white/20 text-2xl text-[#11118a] text-white backdrop-blur-sm hover:bg-white/35"
                    >
                        ‹
                    </button>

                    <button
                        type="button"
                        aria-label="Berikutnya"
                        onClick={() => move(1)}
                        className="size-11 rounded-full border border-white/50 bg-white/20 text-2xl text-[#11118a] text-white backdrop-blur-sm hover:bg-white/35"
                    >
                        ›
                    </button>
                </div>

                {/* TOMBOL LIHAT SEMUA */}
                <UniversityMascot />
                <Link
                    href="/universities"
                    className="mt-10 inline-block rounded-lg bg-[#ffe34d] px-12 py-3 font-semibold text-[#0b1250] shadow-lg hover:bg-yellow-300"
                >
                    See all University →
                </Link>
            </div>
        </section>
    );
}

<div className="[zoom:0.75] sm:[zoom:1]">
    {/* carousel yang sekarang, biarin aja */}
</div>;
