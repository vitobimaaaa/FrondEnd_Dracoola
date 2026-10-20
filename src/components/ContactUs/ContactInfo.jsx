export default function ContactInfo() {
    return (
        <section className="contact-info-section">
            <div className="container">
                <div className="contact-info-grid">

                    <div className="contact-left-col">

                        <div className="contact-card">
                            <div className="contact-card-header">
                                <span className="contact-card-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.39 2 2 0 0 1 3.6 1.2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.9a16 16 0 0 0 6 6l.9-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.6 16z" />
                                    </svg>
                                </span>
                                <h2 className="contact-card-title">Butuh Bantuan Cepat</h2>
                            </div>
                            <p className="contact-card-desc">
                                Hubungi tim customer kami melalui live chat
                                atau informasi kontak berikut.
                            </p>
                            <div className="contact-card-actions">
                                <a
                                    href="https://wa.me/6281234567890"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-live-chat"
                                >
                                    Live Chat Sekarang
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                    </svg>
                                </a>
                                <span className="contact-online-badge">
                                    <span className="online-dot"></span>
                                    Support Online
                                </span>
                            </div>
                        </div>

                        <div className="contact-card">
                            <div className="contact-card-header">
                                <span className="contact-card-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                        <circle cx="12" cy="10" r="3" />
                                    </svg>
                                </span>
                                <h2 className="contact-card-title">Lokasi &amp; Alamat Kantor</h2>
                            </div>
                            <p className="contact-card-desc">
                                Kunjungi kantor kami atau temukan lokasi kami di peta untuk
                                informasi lebih lanjut.
                            </p>
                            <p className="contact-address-label">Alamat Kantor</p>
                            <address className="contact-address">
                                <strong>Dracoola Multimedia</strong><br />
                                7, Jl. Batang Agam No.4A, RT.10/RW.1, Duren Tiga, Kec.
                                Pancoran, Kota Jakarta Selatan, Daerah Khusus Ibukota
                                Jakarta 12870
                            </address>
                        </div>

                    </div>

                    <div className="contact-right-col">
                        <div className="contact-card contact-info-card">
                            <div className="contact-card-header">
                                <span className="contact-card-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="2" y="4" width="20" height="16" rx="2" />
                                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                    </svg>
                                </span>
                                <h2 className="contact-card-title">Informasi Kontak</h2>
                            </div>

                            <ul className="contact-detail-list">

                                {/* Email */}
                                <li className="contact-detail-item">
                                    <span className="contact-detail-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <rect x="2" y="4" width="20" height="16" rx="2" />
                                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                        </svg>
                                    </span>
                                    <div className="contact-detail-text">
                                        <span className="contact-detail-label">Email</span>
                                        <a href="mailto:support@dracoola.com" className="contact-detail-value">
                                            support@dracoola.com
                                        </a>
                                    </div>
                                </li>

                                <li className="contact-detail-item">
                                    <span className="contact-detail-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.39 2 2 0 0 1 3.6 1.2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.9a16 16 0 0 0 6 6l.9-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.6 16z" />
                                        </svg>
                                    </span>
                                    <div className="contact-detail-text">
                                        <span className="contact-detail-label">Telfon Kantor</span>
                                        <a href="tel:02150998888" className="contact-detail-value">
                                            (021) 5099 8888
                                        </a>
                                    </div>
                                </li>

                                <li className="contact-detail-item">
                                    <span className="contact-detail-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                                            <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                                        </svg>
                                    </span>
                                    <div className="contact-detail-text">
                                        <span className="contact-detail-label">Customer Service (24/7)</span>
                                        <a href="tel:+6281234567890" className="contact-detail-value">
                                            +62 812-3456-7890
                                        </a>
                                    </div>
                                </li>

                                <li className="contact-detail-item">
                                    <span className="contact-detail-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <circle cx="12" cy="12" r="10" />
                                            <polyline points="12 6 12 12 16 14" />
                                        </svg>
                                    </span>
                                    <div className="contact-detail-text">
                                        <span className="contact-detail-label">Jam Buka Kantor</span>
                                        <span className="contact-detail-value">
                                            Senin – Jumat (09.00 - 18.00 WIB)
                                        </span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section> )}