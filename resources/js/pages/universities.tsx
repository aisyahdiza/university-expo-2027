import { Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    ChevronDown,
    ListFilter,
    MapPin,
    Search,
} from 'lucide-react';
import { useState } from 'react';
import FooterSection from '@/components/footer';
import SiteNavbar from '@/components/site-navbar';
import { UNIVERSITIES } from '@/data/universities';
import type { UniversityType } from '@/data/universities';

const TYPES: UniversityType[] = [
    'PTN',
    'PTS',
    'PTLN',
    'PTKIN',
    'Politeknik',
    'Kedinasan',
];

const getCity = (location: string) => location.split(',')[0].trim();

const CITIES = [
    ...new Set(UNIVERSITIES.map((u) => getCity(u.location))),
].sort();

// klik sekali dipilih, klik lagi batal
const toggle = <T,>(list: T[], value: T) =>
    list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value];

const chipClass = (active: boolean) =>
    `rounded-full border px-4 py-1.5 text-sm ${
        active
            ? 'border-blue-600 bg-blue-600 font-bold text-white'
            : 'border-gray-300 text-[#0b1250] hover:bg-blue-50'
    }`;

export default function Universities() {
    const [query, setQuery] = useState('');
    const [open, setOpen] = useState(false);
    const [types, setTypes] = useState<UniversityType[]>([]);
    const [cities, setCities] = useState<string[]>([]);

    const keyword = query.trim().toLowerCase();
    const total = types.length + cities.length;

    const shown = UNIVERSITIES.filter(
        (u) =>
            (types.length === 0 || types.includes(u.type)) &&
            (cities.length === 0 || cities.includes(getCity(u.location))) &&
            `${u.name} ${u.location}`.toLowerCase().includes(keyword),
    );

    return (
        <div className="min-h-screen bg-[#11118a]">
            <Head title="Explore your University" />
            <div className="relative min-h-24">
                <SiteNavbar />
            </div>

            <main className="relative">
                <div className="mx-auto max-w-6xl px-6 pt-8">
                    <h1 className="text-center text-3xl font-black text-white md:text-5xl">
                        Explore your University
                    </h1>

                    <div className="mt-8">
                        <div className="flex items-center gap-3">
                            <Link
                                href="/#universitas"
                                aria-label="Back"
                                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                            >
                                <ArrowLeft className="size-4" />
                                <span className="hidden sm:inline">Back</span>
                            </Link>
                            <div className="relative flex-1">
                                <Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-gray-500" />
                                <input
                                    type="search"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Cari kampus atau kota..."
                                    aria-label="Cari kampus"
                                    className="w-full rounded-full bg-white py-2.5 pr-4 pl-11 text-sm text-[#0b1250] outline-none"
                                />
                            </div>

                            <button
                                type="button"
                                aria-expanded={open}
                                onClick={() => setOpen(!open)}
                                className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/30 px-5 py-2 text-sm text-white hover:bg-white/40"
                            >
                                Filter {total > 0 && `(${total})`}
                                <ListFilter className="size-4" />
                            </button>
                        </div>

                        {open && (
                            <div
                                className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
                                onClick={() => setOpen(false)}
                            >
                                <div
                                    role="dialog"
                                    aria-label="Filter kampus"
                                    className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <p className="mb-2 font-bold text-[#0b1250]">
                                        Jenis
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {TYPES.map((type) => (
                                            <button
                                                key={type}
                                                type="button"
                                                aria-pressed={types.includes(
                                                    type,
                                                )}
                                                onClick={() =>
                                                    setTypes(
                                                        toggle(types, type),
                                                    )
                                                }
                                                className={chipClass(
                                                    types.includes(type),
                                                )}
                                            >
                                                {type}
                                            </button>
                                        ))}
                                    </div>

                                    <p className="mt-4 mb-2 font-bold text-[#0b1250]">
                                        Kota
                                    </p>
                                    <div className="flex max-h-40 flex-wrap gap-2 overflow-y-auto">
                                        {CITIES.map((city) => (
                                            <button
                                                key={city}
                                                type="button"
                                                aria-pressed={cities.includes(
                                                    city,
                                                )}
                                                onClick={() =>
                                                    setCities(
                                                        toggle(cities, city),
                                                    )
                                                }
                                                className={chipClass(
                                                    cities.includes(city),
                                                )}
                                            >
                                                {city}
                                            </button>
                                        ))}
                                    </div>

                                    <div className="mt-5 flex justify-end gap-3">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setTypes([]);
                                                setCities([]);
                                            }}
                                            className="px-4 py-2 text-sm font-semibold text-blue-600"
                                        >
                                            Reset
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setOpen(false)}
                                            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
                                        >
                                            Tampilkan ({shown.length})
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div
                    className="mt-8 min-h-96 pb-24"
                    style={{
                        backgroundImage:
                            'linear-gradient(#11118a, transparent 200px, transparent calc(100% - 200px), #11118a), url(/images/universities/back-pattern.svg)',
                        backgroundSize: '100% 100%, 28.9vw auto',
                        backgroundRepeat: 'no-repeat, repeat',
                        backgroundPosition: 'top, top center',
                    }}
                >
                    <div className="mx-auto max-w-6xl px-6 pt-8">
                        {shown.length === 0 && (
                            <p className="text-center text-white">
                                Kampus nggak ditemukan.
                            </p>
                        )}

                        <div className="space-y-8">
                            {TYPES.map((type) => {
                                const items = shown.filter(
                                    (u) => u.type === type,
                                );

                                if (items.length === 0) {
                                    return null;
                                }

                                return (
                                    <details key={type} open className="group">
                                        <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl bg-white/0 px-5 py-3 text-lg font-extrabold text-white [&::-webkit-details-marker]:hidden">
                                            <span>
                                                {type} ({items.length})
                                            </span>
                                            <ChevronDown className="size-5 transition-transform group-open:rotate-180" />
                                        </summary>

                                        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-12 lg:grid-cols-4">
                                            {items.map((university) => (
                                                <article
                                                    key={university.name}
                                                    className="mx-auto flex w-full max-w-64 min-w-0 flex-col overflow-hidden rounded-2xl bg-gray-100 text-center shadow-2xl"
                                                >
                                                    {university.image ? (
                                                        <img
                                                            src={
                                                                university.image
                                                            }
                                                            alt={`Gedung ${university.name}`}
                                                            loading="lazy"
                                                            className="h-24 w-full object-cover sm:h-36"
                                                        />
                                                    ) : (
                                                        <div className="h-24 w-full bg-blue-200 sm:h-36" />
                                                    )}

                                                    {university.logo ? (
                                                        <img
                                                            src={
                                                                university.logo
                                                            }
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
                                                            {
                                                                university.location
                                                            }
                                                        </p>
                                                        <div className="mt-auto pt-3 sm:pt-4">
                                                            <a
                                                                href="#"
                                                                onClick={(e) =>
                                                                    e.preventDefault()
                                                                }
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
                                    </details>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </main>

            <FooterSection />
        </div>
    );
}
