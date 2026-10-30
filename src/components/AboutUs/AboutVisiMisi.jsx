export default function AboutVisiMisi() {
    const misiList = [
        "Menyediakan layanan domain dan hosting yang cepat, stabil, dan andal.",
        "Menghadirkan solusi digital yang mudah digunakan oleh individu maupun bisnis.",
        "Memberikan dukungan teknis yang profesional, responsif, dan solutif.",
        "Terus berinovasi mengikuti perkembangan teknologi untuk meningkatkan kualitas layanan.",
        "Membangun hubungan jangka panjang dengan pelanggan melalui pelayanan yang terpercaya.",
    ];

    return (
        <section className="about-visimisi-section">
            <div className="container">
                <div className="about-visimisi-wrapper">
                    <div className="about-visi-card">
                        <div className="about-visimisi-icon-wrap">
                            <img
                                src="/images/visi-icon.png?v=2"
                                alt="Visi Kami"
                                className="about-visimisi-img"
                                width="72"
                                height="72"
                            />
                        </div>
                        <div className="about-visimisi-text">
                            <h3 className="about-visimisi-label">Visi Kami</h3>
                            <p className="about-visimisi-desc">
                                Menjadi penyedia layanan digital terpercaya yang menghadirkan
                                solusi domain, hosting, dan pengembangan website dengan teknologi
                                modern, performa tinggi, serta layanan yang berorientasi pada
                                kepuasan pelanggan.
                            </p>
                        </div>
                    </div>

                    <div className="about-misi-card">
                        <div className="about-visimisi-icon-wrap">
                            <img
                                src="/images/misi-icon.png?v=2"
                                alt="Misi Kami"
                                className="about-visimisi-img"
                                width="72"
                                height="72"
                            />
                        </div>
                        <div className="about-visimisi-text">
                            <h3 className="about-visimisi-label">Misi Kami</h3>
                            <ul className="about-misi-list">
                                {misiList.map((item, index) => (
                                    <li className="about-misi-item" key={index}>
                                        <span className="about-misi-check">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                        </span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
