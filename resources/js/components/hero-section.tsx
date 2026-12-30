import { useState } from 'react';
import AboutExpoSection from '@/components/about-expo-section';
import FooterSection from '@/components/footer';

const navigation = [
    { label: 'Beranda', href: '/' },
    { label: 'Tentang Expo', href: '#tentang' },
    { label: 'Timeline Expo', href: '#timeline' },
    { label: 'Bank Soal', href: '#bank-soal' },
    { label: 'Seleksi', href: '#seleksi' },
    { label: 'Galeri', href: '#galeri' },
];

export default function HeroSection() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <>
            <section className="hero">
                <nav className="hero-navbar">
                    <a href="/" className="hero-logo">
                        <img
                            src="/images/hero/logo.svg"
                            alt="University Expo"
                        />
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

                    <div
                        className={`hero-nav-links ${menuOpen ? 'is-open' : ''}`}
                    >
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

                <main className="hero-content">
                    <div className="hero-title-wrapper">
                        <img
                            src="/images/hero/mascot.png"
                            alt=""
                            aria-hidden="true"
                            className="hero-mascot"
                        />

                        <h1 className="hero-title">
                            <span className="hero-title-university">
                                UNIVERSITY
                            </span>

                            <span className="hero-title-bottom">
                                <span className="hero-title-expo">EXPO</span>
                                <span className="hero-title-year">2027</span>
                            </span>
                        </h1>
                    </div>

                    <p className="hero-description">
                        Menjelajah Ruang Mimpi, Menemukan Langkah Pasti
                    </p>
                </main>

                <img
                    src="/images/hero/decoration-1.png"
                    alt=""
                    aria-hidden="true"
                    className="hero-decoration"
                />

                <img
                    src="/images/hero/bottom-pattern.svg"
                    alt=""
                    aria-hidden="true"
                    className="hero-bottom-pattern"
                />
            </section>

            <AboutExpoSection />
            <FooterSection />
        </>
    );
}
