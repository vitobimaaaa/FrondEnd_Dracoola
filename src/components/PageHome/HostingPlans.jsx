import { Link } from 'react-router-dom';

export default function HostingPlans({ plans }) {
    const defaultPlans = [
        {
            name: 'Web Hosting',
            tagline: 'Untuk Memulai Website Pertama Anda',
            desc: 'Pilihan ideal bagi personal, blog, portofolio, maupun UMKM yang ingin memiliki website cepat, aman, dan mudah dikelola.',
            features: [
                '750 MB Web Space',
                'Unmetered Bandwidth',
                '1 - 25 Addon Domain',
                'Total 2 - 26 Domain',
                'Unlimited Email & FTP',
                'cPanel + LiteSpeed + SSL Gratis',
                'Backup Harian & Mingguan',
                '24/7 Emergency Support'],

        },
        {
            name: 'Reseller Hosting',
            tagline: 'Untuk Website Bisnis yang Berkembang',
            desc: 'Resource lebih besar untuk website dengan trafik yang mulai meningkat.',
            features: [
                '3 - 12 GB Web Space',
                'Unmetered Bandwidth',
                '20 - 80 Hosting Account',
                'Unlimited Addon + Park Domain',
                'WHM + cPanel',
                'LiteSpeed + Free SSL',
                'Backup Harian & Mingguan',
                '24/7 Emergency Support'
            ],
        }, ];

    const displayPlans = plans || defaultPlans;
    return (
        <section className="hosting-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Hosting Cepat, Stabil, & Siap Berkembang</h2>
                    <p className="section-subtitle gold-text">
                        Bangun website dengan performa tinggi menggunakan LiteSpeed Web Server, SSD
                        NVMe, dan infrastruktur modern. Nikmati kecepatan, keamanan, serta dukungan
                        teknis profesional yang siap membantu Anda kapan saja.
                    </p>
                </div>

                <div className="plans-grid">
                    {displayPlans.map((plan, index) => (
                        <div className={`plan-card ${plan.featured ? 'featured' : ''}`} key={index}>
                            <div className="plan-header-content">
                                <h3 className="plan-name">
                                    <em>{plan.name}</em>
                                </h3>
                                <div className="plan-tagline">{plan.tagline}</div>
                                <div className="plan-desc">{plan.desc}</div>
                            </div>

                            <div className="plan-divider"></div>

                            <ul className="plan-features">
                                {plan.features.map((feature, fIndex) => (
                                    <li key={fIndex}>
                                        <svg
                                            className="check-icon"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                            />
                                        </svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <div className="plan-footer">
                                <Link to="/web-hosting" className="btn btn-outline">
                                    Lihat Detail
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );}