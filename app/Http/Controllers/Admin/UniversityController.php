<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\University;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class UniversityController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/universities/index', [
            'universities' => University::latest()->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/universities/create');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'type' => ['required', 'in:PTN,PTS,PTLN,Kedinasan'],
            'address' => ['nullable', 'string'],
            'description' => ['nullable', 'string'],
            'website' => ['nullable', 'url', 'max:255'],
            'registration_url' => ['nullable', 'url', 'max:255'],
            'logo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ]);

        if ($request->hasFile('logo')) {
            $validated['logo'] = $request->file('logo')
                ->store('universities', 'public');
        }

        University::create($validated);

        return to_route('admin.universities.index')
            ->with('success', 'Universitas berhasil ditambahkan.');
    }

    public function edit(University $university): Response
    {
        return Inertia::render('admin/universities/edit', [
            'university' => $university,
        ]);
    }

    public function update(
        Request $request,
        University $university
    ): RedirectResponse {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'type' => ['required', 'in:PTN,PTS,PTLN,Kedinasan'],
            'address' => ['nullable', 'string'],
            'description' => ['nullable', 'string'],
            'website' => ['nullable', 'url', 'max:255'],
            'registration_url' => ['nullable', 'url', 'max:255'],
            'logo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ]);

        if ($request->hasFile('logo')) {
            if ($university->logo) {
                Storage::disk('public')->delete($university->logo);
            }

            $validated['logo'] = $request->file('logo')
                ->store('universities', 'public');
        } else {
            unset($validated['logo']);
        }

        $university->update($validated);

        return to_route('admin.universities.index')
            ->with('success', 'Universitas berhasil diperbarui.');
    }

    public function destroy(University $university): RedirectResponse
    {
        if ($university->logo) {
            Storage::disk('public')->delete($university->logo);
        }

        $university->delete();

        return to_route('admin.universities.index')
            ->with('success', 'Universitas berhasil dihapus.');
    }
}
