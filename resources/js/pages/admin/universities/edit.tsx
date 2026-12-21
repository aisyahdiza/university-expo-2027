import { Head } from '@inertiajs/react';
import { dashboard } from '@/routes';
import UniversityForm from '@/components/university-form';

interface University {
    id: number;
    name: string;
    type: string;
    address: string | null;
    description: string | null;
    website: string | null;
    registration_url: string | null;
    logo: string | null;
}

interface Props {
    university: University;
}

export default function Edit({ university }: Props) {
    return (
        <>
            <Head title={`Edit ${university.name}`} />

            <div className="flex flex-1 flex-col gap-6 p-4">
                <div>
                    <h1 className="text-2xl font-bold">Edit Universitas</h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Perbarui informasi {university.name}.
                    </p>
                </div>

                <div className="max-w-3xl rounded-xl border border-sidebar-border/70 p-6">
                    <UniversityForm university={university} />
                </div>
            </div>
        </>
    );
}

Edit.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Universitas', href: '/admin/universities' },
        { title: 'Edit', href: `/admin/universities` },
    ],
};
