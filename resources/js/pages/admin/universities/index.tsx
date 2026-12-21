import { Head, Link, router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { dashboard } from '@/routes';

interface University {
    id: number;
    name: string;
    type: string;
    address: string | null;
    logo: string | null;
}

interface Props {
    universities: University[];
}

export default function Index({ universities }: Props) {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('Semua');

    const filteredUniversities = useMemo(() => {
        return universities.filter((university) => {
            const matchesSearch = university.name
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchesFilter =
                filter === 'Semua' || university.type === filter;

            return matchesSearch && matchesFilter;
        });
    }, [universities, search, filter]);

    function deleteUniversity(id: number, name: string) {
        if (confirm(`Yakin ingin menghapus ${name}?`)) {
            router.delete(`/admin/universities/${id}`);
        }
    }

    return (
        <>
            <Head title="Universitas" />

            <div className="flex flex-1 flex-col gap-6 p-4">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold">Universitas</h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Kelola data universitas untuk katalog Expo.
                        </p>
                    </div>

                    <Link
                        href="/admin/universities/create"
                        className="rounded-lg bg-primary px-4 py-2 text-center text-sm font-medium text-primary-foreground hover:opacity-90"
                    >
                        + Tambah Universitas
                    </Link>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                    <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Cari universitas..."
                        className="w-full rounded-lg border border-input bg-background px-3 py-2 sm:max-w-sm"
                    />

                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="rounded-lg border border-input bg-background px-3 py-2"
                    >
                        <option value="Semua">Semua Jenis</option>
                        <option value="PTN">PTN</option>
                        <option value="PTS">PTS</option>
                        <option value="PTLN">PTLN</option>
                        <option value="Kedinasan">Kedinasan</option>
                    </select>
                </div>

                <div className="overflow-hidden rounded-xl border border-sidebar-border/70">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-muted/50">
                                <tr>
                                    <th className="px-4 py-3 font-semibold">
                                        Logo
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Nama Universitas
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Jenis
                                    </th>
                                    <th className="px-4 py-3 text-right font-semibold">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-border">
                                {filteredUniversities.map((university) => (
                                    <tr key={university.id}>
                                        <td className="px-4 py-3">
                                            {university.logo ? (
                                                <img
                                                    src={`/storage/${university.logo}`}
                                                    alt={university.name}
                                                    className="h-12 w-12 rounded-lg border object-contain p-1"
                                                />
                                            ) : (
                                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted text-xs text-muted-foreground">
                                                    -
                                                </div>
                                            )}
                                        </td>

                                        <td className="px-4 py-3 font-medium">
                                            {university.name}
                                        </td>

                                        <td className="px-4 py-3">
                                            <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
                                                {university.type}
                                            </span>
                                        </td>

                                        <td className="px-4 py-3">
                                            <div className="flex justify-end gap-2">
                                                <Link
                                                    href={`/admin/universities/${university.id}/edit`}
                                                    className="rounded-lg border px-3 py-1.5 text-xs hover:bg-muted"
                                                >
                                                    Edit
                                                </Link>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        deleteUniversity(
                                                            university.id,
                                                            university.name,
                                                        )
                                                    }
                                                    className="rounded-lg border border-red-300 px-3 py-1.5 text-xs text-red-600 hover:bg-red-50"
                                                >
                                                    Hapus
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {filteredUniversities.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="px-4 py-10 text-center text-muted-foreground"
                                        >
                                            Tidak ada universitas yang
                                            ditemukan.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <p className="text-sm text-muted-foreground">
                    Menampilkan {filteredUniversities.length} dari{' '}
                    {universities.length} universitas.
                </p>
            </div>
        </>
    );
}

Index.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Universitas', href: '/admin/universities' },
    ],
};
