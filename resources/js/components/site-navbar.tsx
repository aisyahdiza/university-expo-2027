// Taruh di: resources/js/components/site-navbar.tsx
import { useState } from 'react';

const navigation = [
    { label: 'Beranda', href: '/' },
    { label: 'Tentang Expo', href: '/#tentang' },
    { label: 'Timeline Expo', href: '/#timeline' },
    { label: 'Universitas', href: '/universities' },
    { label: 'Bank Soal', href: '/#bank-soal' },
    { label: 'Seleksi', href: '/#seleksi' },
    { label: 'Galeri', href: '/#galeri' },
];

export default function SiteNavbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="hero-navbar">
            <a href="/" className="hero-logo">
                <img src="/images/hero/logo.svg" alt="University Expo" />
            </a>

            <button
                type="button"
                className="hero-menu-toggle"
                aria-label="Toggle navigation"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(!menuOpen)}
            >
                {menuOpen ? '✕' : '☰'}
            </button>

            <div className={`hero-nav-links ${menuOpen ? 'is-open' : ''}`}>
                {navigation.map((item) => (
                    <a
                        key={item.label}
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                    >
                        {item.label}
                    </a>
                ))}
            </div>
        </nav>
    );
}
