import { Head } from '@inertiajs/react';
import { dashboard } from '@/routes';
import UniversityForm from '@/components/university-form';

export default function Create() {
    return (
        <>
            <Head title="Tambah Universitas" />

            <div className="flex flex-1 flex-col gap-6 p-4">
                <div>
                    <h1 className="text-2xl font-bold">Tambah Universitas</h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Masukkan informasi universitas baru.
                    </p>
                </div>

                <div className="max-w-3xl rounded-xl border border-sidebar-border/70 p-6">
                    <UniversityForm />
                </div>
            </div>
        </>
    );
}

Create.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Universitas', href: '/admin/universities' },
        { title: 'Tambah', href: '/admin/universities/create' },
    ],
};
