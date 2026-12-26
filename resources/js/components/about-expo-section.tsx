export default function AboutExpoSection() {
    const timeline = [
        {
            phase: 'PRE-EVENT',
            date: '26 Desember 2026 — 6 Januari 2027',
            activities: ['Sosialisasi Jurusan', 'Webinar'],
            className: 'pre-event',
        },
        {
            phase: 'MAIN EVENT',
            date: '17–19 Januari 2027',
            activities: [],
            className: 'main-event',
        },
        {
            phase: 'POST-EVENT',
            date: '13–14 Mei 2027',
            activities: [],
            className: 'post-event',
        },
    ];

    return (
        <section id="tentang" className="about-section">
            <div className="about-container">
                {/* Perkenalan Expo */}
                <div className="about-intro">
                    <div className="about-copy">
                        <span className="about-eyebrow">
                            GET TO KNOW
                        </span>

                        <h2 className="section-title about-title">
                            APA ITU UNIVERSITY EXPO?
                        </h2>

                        <p className="about-description">
                            University Expo 2027 merupakan wadah eksplorasi
                            pendidikan tinggi bagi siswa SMA/SMK sederajat
                            untuk mengenal berbagai pilihan perguruan tinggi,
                            memperoleh informasi seputar dunia perkuliahan,
                            serta mempersiapkan langkah menuju pendidikan
                            tinggi.
                        </p>

                        <a href="#timeline" className="about-link">
                            Kenali rangkaian kegiatan kami
                            <span aria-hidden="true">↓</span>
                        </a>
                    </div>

                    {/* Visual Expo */}
                    <div
                        className="about-visual"
                        aria-label="University Expo 2027"
                    >
                        <div className="about-visual-orbit orbit-one" />
                        <div className="about-visual-orbit orbit-two" />

                        <span className="about-visual-small">
                            YOUR FUTURE STARTS HERE
                        </span>

                        <div className="about-visual-year">
                            <span>EXPO</span>
                            <strong>2027</strong>
                        </div>

                        <div className="about-visual-sticker sticker-top">
                            DREAM BIG!
                        </div>

                        <div className="about-visual-sticker sticker-bottom">
                            EXPLORE YOUR FUTURE ✦
                        </div>
                    </div>
                </div>

                {/* Timeline Expo */}
                <div id="timeline" className="about-timeline">
                    <div className="about-heading">
                        <span className="about-eyebrow">
                            SAVE THE DATE
                        </span>

                        <h2 className="section-title about-title">
                            OUR JOURNEY STARTS HERE
                        </h2>
                    </div>

                    <div className="timeline-list">
                        {timeline.map((item, index) => (
                            <article
                                key={item.phase}
                                className={`timeline-item ${item.className}`}
                            >
                                <div className="timeline-marker">
                                    <span>{String(index + 1).padStart(2, '0')}</span>
                                </div>

                                <div className="timeline-content">
                                    <div className="timeline-phase">
                                        {item.phase}
                                    </div>

                                    <h3>{item.date}</h3>

                                    {item.activities.length > 0 && (
                                        <div className="timeline-activities">
                                            <span className="timeline-activities-label">
                                                RANGKAIAN KEGIATAN
                                            </span>

                                            <div className="timeline-activity-list">
                                                {item.activities.map(
                                                    (activity) => (
                                                        <span
                                                            key={activity}
                                                            className="timeline-activity"
                                                        >
                                                            {activity}
                                                        </span>
                                                    ),
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
