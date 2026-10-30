import { Link } from 'react-router-dom';

export default function AboutCTA() {
    return (
        <section className="about-cta-section">
            <div className="container">
                <div className="about-cta-wrapper">
                    <div className="about-cta-left">
                        <h2 className="about-cta-title">
                            Bersama Dracoola, Wujudkan Website <br /> yang Siap Berkembang
                        </h2>
                        <p className="about-cta-desc">
                            Bangun identitas digital Anda dengan layanan Domain, Hosting, Reseller Hosting,
                            dan Web Design yang didukung teknologi modern serta tim profesional yang siap
                            membantu setiap langkah perjalanan online Anda.
                        </p>
                    </div>

                    <div className="about-cta-box">
                        <h3 className="about-cta-box-title">Mulai Sekarang!</h3>
                        <p className="about-cta-box-desc">
                            Pilih produk terbaik untuk kebutuhan online Anda.
                        </p>
                        <Link to="/web-hosting" className="about-cta-btn">
                            Lihat Produk Kami
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="5" y1="12" x2="19" y2="12" />
                                <polyline points="12 5 19 12 12 19" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
