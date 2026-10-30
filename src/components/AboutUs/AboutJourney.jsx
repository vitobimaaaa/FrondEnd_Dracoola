export default function AboutJourney() {
    const milestones = [
        {
            year: "2003",
            title: "The Beginning",
            desc: "Dracoola Multimedia resmi berdiri dan mulai menyediakan layanan Domain Registration serta Web Hosting."
        },
        {
            year: "2019",
            title: "Infrastruktur Growth",
            desc: "Meningkatkan kualitas infrastruktur server untuk menghadirkan layanan yang lebih cepat, stabil, dan aman."
        },
        {
            year: "2021",
            title: "Service Expansion",
            desc: "Memperluas layanan dengan menghadirkan Reseller Hosting dan berbagai solusi digital untuk memenuhi kebutuhan pelanggan."
        },
        {
            year: "2026",
            title: "Technology Innovation",
            desc: "Mengadopsi teknologi hosting modern dan terus meningkatkan performa serta keamanan layanan."
        },
        {
            year: "2026",
            title: "Customer Experience",
            desc: "Berfokus pada peningkatan pengalaman pelanggan melalui pengembangan layanan, dokumentasi, dan dukungan teknis."
        },
        {
            year: "2026",
            title: "20+ Years of Innovation",
            desc: "Terus menjadi mitra terpercaya dalam menyediakan solusi Domain, Web Hosting, Reseller Hosting, dan Web Design bagi individu maupun bisnis."
        }
    ];

    return (
        <section className="about-journey-section">
            <div className="container">
                <div className="about-journey-wrapper">
                    <div className="about-journey-left">
                        <h2 className="about-journey-title">Perjalanan Kami</h2>
                        <p className="about-journey-subtitle">Berdirinya Dracoola Multimedia</p>
                        <p className="about-journey-desc">
                            Dracoola Multimedia didirikan dengan tujuan menghadirkan layanan digital yang berkualitas,
                            mudah diakses, dan dapat diandalkan oleh semua kalangan. Kami percaya bahwa setiap bisnis,
                            sekecil apapun, berhak memiliki infrastruktur digital yang cepat, aman, dan profesional.
                        </p>
                        <p className="about-journey-desc">
                            Seiring berkembangnya teknologi, Dracoola terus berinovasi dalam menyediakan layanan Domain Registration, 
                            Web Hosting, Reseller Hosting, hingga Web Design untuk membantu pelanggan membangun 
                            dan mengembangkan identitas digital mereka.
                        </p>
                        <p className="about-journey-desc">
                            Dengan mengutamakan kualitas layanan, stabilitas server, dan dukungan teknis yang responsif,
                            kami berkomitmen menjadi mitra terpercaya dalam perjalanan digital setiap pelanggan.
                        </p>
                    </div>

                    <div className="about-journey-right">
                        <div className="about-timeline">
                            {milestones.map((item, index) => (
                                <div className="about-timeline-item" key={index}>
                                    <div className="about-timeline-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <circle cx="12" cy="12" r="10" />
                                            <polyline points="12 6 12 12 16 14" />
                                        </svg>
                                    </div>
                                    <div className="about-timeline-content">
                                        <span className="about-timeline-year">{item.year}</span>
                                        <p className="about-timeline-text">
                                            <strong>{item.title}</strong> – {item.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
