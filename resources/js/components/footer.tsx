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
                            <img
                                src="/images/social/instagram.svg"
                                alt="Instagram"
                            />
                        </a>

                        <a
                            href="#"
                            aria-label="TikTok"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <img src="/images/social/tiktok.svg" alt="TikTok" />
                        </a>

                        <a
                            href="#"
                            aria-label="WhatsApp"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <img
                                src="/images/social/whatsapp.svg"
                                alt="WhatsApp"
                            />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
