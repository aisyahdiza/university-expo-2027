import AboutExpoSection from '@/components/about-expo-section';
import SiteNavbar from '@/components/site-navbar';

export default function HeroSection() {
    return (
        <>
            <section className="hero">
                <SiteNavbar />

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
            </section>
            <div className="pattern-divider">
                <img src="/images/hero/Union.svg" alt="" aria-hidden="true" />
            </div>
            <AboutExpoSection />
        </>
    );
}
