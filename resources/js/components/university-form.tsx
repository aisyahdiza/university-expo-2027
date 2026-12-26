import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

interface UniversityData {
    name: string;
    type: string;
    address: string;
    description: string;
    website: string;
    registration_url: string;
    logo: File | null;
}

interface UniversityFormProps {
    university?: {
        id: number;
        name: string;
        type: string;
        address: string | null;
        description: string | null;
        website: string | null;
        registration_url: string | null;
        logo: string | null;
    };
}

export default function UniversityForm({ university }: UniversityFormProps) {
    const isEditing = Boolean(university);

    const form = useForm<UniversityData>({
        name: university?.name ?? '',
        type: university?.type ?? 'PTN',
        address: university?.address ?? '',
        description: university?.description ?? '',
        website: university?.website ?? '',
        registration_url: university?.registration_url ?? '',
        logo: null,
    });

    function submit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (isEditing && university) {
            form.transform((data) => ({
                ...data,
                _method: 'put',
            }));

            form.post(`/admin/universities/${university.id}`, {
                forceFormData: true,
            });
        } else {
            form.post('/admin/universities', {
                forceFormData: true,
            });
        }
    }

    return (
        <form onSubmit={submit} className="space-y-6">
            <div>
                <label className="mb-2 block text-sm font-medium">
                    Nama Universitas *
                </label>
                <input
                    type="text"
                    value={form.data.name}
                    onChange={(e) => form.setData('name', e.target.value)}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2"
                    placeholder="Contoh: Universitas Indonesia"
                />
                {form.errors.name && (
                    <p className="mt-1 text-sm text-red-500">
                        {form.errors.name}
                    </p>
                )}
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium">
                    Jenis Universitas *
                </label>
                <select
                    value={form.data.type}
                    onChange={(e) => form.setData('type', e.target.value)}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2"
                >
                    <option value="PTN">PTN</option>
                    <option value="PTS">PTS</option>
                    <option value="PTLN">PTLN</option>
                    <option value="Kedinasan">Kedinasan</option>
                </select>
                {form.errors.type && (
                    <p className="mt-1 text-sm text-red-500">
                        {form.errors.type}
                    </p>
                )}
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium">Alamat</label>
                <textarea
                    value={form.data.address}
                    onChange={(e) => form.setData('address', e.target.value)}
                    rows={3}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2"
                />
                {form.errors.address && (
                    <p className="mt-1 text-sm text-red-500">
                        {form.errors.address}
                    </p>
                )}
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium">
                    Deskripsi
                </label>
                <textarea
                    value={form.data.description}
                    onChange={(e) =>
                        form.setData('description', e.target.value)
                    }
                    rows={5}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2"
                />
                {form.errors.description && (
                    <p className="mt-1 text-sm text-red-500">
                        {form.errors.description}
                    </p>
                )}
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium">
                    Website Resmi
                </label>
                <input
                    type="url"
                    value={form.data.website}
                    onChange={(e) => form.setData('website', e.target.value)}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2"
                    placeholder="https://example.ac.id"
                />
                {form.errors.website && (
                    <p className="mt-1 text-sm text-red-500">
                        {form.errors.website}
                    </p>
                )}
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium">
                    Link Pendaftaran
                </label>
                <input
                    type="url"
                    value={form.data.registration_url}
                    onChange={(e) =>
                        form.setData('registration_url', e.target.value)
                    }
                    className="w-full rounded-lg border border-input bg-background px-3 py-2"
                    placeholder="https://example.ac.id/pendaftaran"
                />
                {form.errors.registration_url && (
                    <p className="mt-1 text-sm text-red-500">
                        {form.errors.registration_url}
                    </p>
                )}
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium">
                    Logo Universitas
                </label>

                {university?.logo && (
                    <div className="mb-3">
                        <p className="mb-2 text-sm text-muted-foreground">
                            Logo saat ini:
                        </p>
                        <img
                            src={`/storage/${university.logo}`}
                            alt="Logo universitas saat ini"
                            className="h-20 w-20 rounded-lg border object-contain p-2"
                        />
                    </div>
                )}

                <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) =>
                        form.setData('logo', e.target.files?.[0] ?? null)
                    }
                    className="w-full rounded-lg border border-input bg-background px-3 py-2"
                />
                <p className="mt-1 text-xs text-muted-foreground">
                    Format JPG, JPEG, PNG, atau WEBP. Maksimal 2 MB.
                </p>
                {form.errors.logo && (
                    <p className="mt-1 text-sm text-red-500">
                        {form.errors.logo}
                    </p>
                )}
            </div>

            <div className="flex gap-3">
                <button
                    type="submit"
                    disabled={form.processing}
                    className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50"
                >
                    {form.processing
                        ? 'Menyimpan...'
                        : isEditing
                          ? 'Simpan Perubahan'
                          : 'Tambah Universitas'}
                </button>

                <a
                    href="/admin/universities"
                    className="rounded-lg border px-5 py-2 text-sm font-medium hover:bg-muted"
                >
                    Batal
                </a>
            </div>
        </form>
    );
}
