const footerNavigation = [
    {
        title: 'Jelajahi',
        links: [
            { label: 'Tentang Expo', href: '#tentang' },
            { label: 'Universitas', href: '#universitas' },
            { label: 'Bank Soal', href: '#bank-soal' },
        ],
    },
    {
        title: 'Informasi',
        links: [
            { label: 'Seleksi', href: '#seleksi' },
            { label: 'Galeri', href: '#galeri' },
            { label: 'Kontak', href: '#kontak' },
        ],
    },
];

export default function FooterSection() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-top">
                    <a href="/" className="footer-logo">
                        <img
                            src="/images/hero/logo.svg"
                            alt="University Expo 2027"
                        />
                    </a>

                    <div className="footer-navigation">
                        {footerNavigation.map((group) => (
                            <div className="footer-nav-group" key={group.title}>
                                <h3>{group.title}</h3>

                                {group.links.map((link) => (
                                    <a href={link.href} key={link.label}>
                                        {link.label}
                                    </a>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="footer-divider" />

                <div className="footer-bottom">
                    <p>© University Expo 2027. All rights reserved.</p>

                    <div className="footer-socials">
                        <a
                            href="#"
                            aria-label="Instagram"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <rect
                                    x="3"
                                    y="3"
                                    width="18"
                                    height="18"
                                    rx="5"
                                />
                                <circle cx="12" cy="12" r="4" />
                                <circle
                                    className="social-dot"
                                    cx="17.5"
                                    cy="6.5"
                                    r="1"
                                />
                            </svg>
                        </a>

                        <a
                            href="#"
                            aria-label="TikTok"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M14 3v11.2a4.2 4.2 0 1 1-3.5-4.14" />
                                <path d="M14 3c.5 3 2.5 5 5 5.5" />
                            </svg>
                        </a>

                        <a
                            href="#"
                            aria-label="WhatsApp"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.3-4.7a8.5 8.5 0 1 1 16.2-4.1Z" />
                                <path d="M9 8.5c.4 2.5 2 4.1 4.5 5l1.2-1.2 2 1c-.2 1.3-1.1 2-2.4 2-3.5-.5-6.3-3.3-6.8-6.8 0-1.3.7-2.2 2-2.4l1 2L9 8.5Z" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
