// Taruh di: resources/js/pages/universities.tsx
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, ListFilter, MapPin } from 'lucide-react';
import { useState } from 'react';
import FooterSection from '@/components/footer';
import SiteNavbar from '@/components/site-navbar';
import { UNIVERSITIES } from '@/data/universities';
import type { UniversityType } from '@/data/universities';

const FILTERS: ('Semua' | UniversityType)[] = [
    'Semua',
    'PTN',
    'PTS',
    'PTLN',
    'PTKIN',
    'Politeknik',
    'Kedinasan',
];

export default function Universities() {
    const [filter, setFilter] = useState<(typeof FILTERS)[number]>('Semua');
    const [open, setOpen] = useState(false);

    const shown = UNIVERSITIES.filter(
        (u) => filter === 'Semua' || u.type === filter,
    );

    return (
        <div className="min-h-screen bg-[#11118a]">
            <Head title="Explore your University" />

            <div className="relative min-h-24">
                <SiteNavbar />
            </div>

            <main className="mx-auto max-w-6xl px-6 pt-8 pb-24">
                <header className="grid grid-cols-2 items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
                    <Link
                        href="/#universitas"
                        className="inline-flex items-center gap-2 justify-self-start rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                    >
                        <ArrowLeft className="size-4" /> Back
                    </Link>

                    <h1 className="order-first col-span-2 text-center text-3xl font-black text-white md:order-none md:col-span-1 md:text-5xl">
                        Explore your University
                    </h1>

                    <div
                        className="relative justify-self-end"
                        onBlur={(e) => {
                            if (!e.currentTarget.contains(e.relatedTarget)) {
                                setOpen(false);
                            }
                        }}
                        onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
                    >
                        <button
                            type="button"
                            aria-expanded={open}
                            onClick={() => setOpen(!open)}
                            className="inline-flex min-w-28 items-center justify-center gap-2 rounded-full border border-white/60 bg-white/30 px-5 py-2 text-sm text-white hover:bg-white/40"
                        >
                            {filter === 'Semua' ? 'Filter' : filter}
                            <ListFilter className="size-4" />
                        </button>

                        {open && (
                            <ul className="absolute right-0 z-20 mt-2 w-48 overflow-hidden rounded-xl bg-white py-1 shadow-2xl">
                                {FILTERS.map((item) => (
                                    <li key={item}>
                                        <button
                                            type="button"
                                            aria-pressed={filter === item}
                                            onClick={(e) => {
                                                e.currentTarget.focus();
                                                setFilter(item);
                                                setOpen(false);
                                            }}
                                            className={`flex w-full justify-between px-4 py-2 text-sm text-[#0b1250] hover:bg-blue-50 ${
                                                filter === item
                                                    ? 'bg-blue-100 font-bold'
                                                    : ''
                                            }`}
                                        >
                                            <span>{item}</span>
                                            <span>
                                                {item === 'Semua'
                                                    ? UNIVERSITIES.length
                                                    : UNIVERSITIES.filter(
                                                          (u) =>
                                                              u.type === item,
                                                      ).length}
                                            </span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </header>

                <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-12 lg:grid-cols-4">
                    {shown.map((university) => (
                        <article
                            key={university.name}
                            className="mx-auto flex w-full max-w-64 min-w-0 flex-col overflow-hidden rounded-2xl bg-gray-100 text-center shadow-2xl"
                        >
                            {university.image ? (
                                <img
                                    src={university.image}
                                    alt={`Gedung ${university.name}`}
                                    loading="lazy"
                                    className="h-24 w-full object-cover sm:h-36"
                                />
                            ) : (
                                <div className="h-24 w-full bg-blue-200 sm:h-36" />
                            )}

                            {university.logo ? (
                                <img
                                    src={university.logo}
                                    alt={`Logo ${university.name}`}
                                    loading="lazy"
                                    className="relative mx-auto -mt-6 size-12 rounded-full bg-white object-contain p-1 sm:-mt-8 sm:size-16"
                                />
                            ) : (
                                <div className="relative mx-auto -mt-6 size-12 rounded-full border-4 border-white bg-blue-100 sm:-mt-8 sm:size-16" />
                            )}

                            <div className="flex flex-1 flex-col items-center px-2 pt-2 pb-3 sm:px-3 sm:pt-3 sm:pb-4">
                                <h2 className="text-sm leading-tight font-extrabold break-words text-[#0b1250] sm:text-base">
                                    {university.name}
                                </h2>
                                <p className="mt-1 flex items-center gap-1 text-xs text-[#0b1250] sm:text-sm">
                                    <MapPin className="size-3 shrink-0 sm:size-4" />
                                    {university.location}
                                </p>
                                <div className="mt-auto pt-3 sm:pt-4">
                                    <a
                                        href="#"
                                        onClick={(e) => e.preventDefault()}
                                        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 sm:px-4 sm:text-sm"
                                    >
                                        Detail{' '}
                                        <ArrowRight className="size-3 sm:size-4" />
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </main>

            <FooterSection />
        </div>
    );
}