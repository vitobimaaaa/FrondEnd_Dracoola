import { useState } from 'react';
const domainPopuler = [
    { ext: '.com',    status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.id',     status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.co.id',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.net',    status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.org',    status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.store',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.online', status: 'Tersedia', price: 'Rp 165.000' },
];
const domainSemua = [
    { ext: '.com',    status: 'Tersedia', price: 'Rp 165.000' }, 
    { ext: '.id',     status: 'Tersedia', price: 'Rp 165.000' }, 
    { ext: '.co.id',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.co',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.club',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.sch.id',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.taxi',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.tips',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.town',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.company',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.ltd',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.global',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.community',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.academy',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.science',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.sale',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.cash',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.me',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.online',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.ac.id',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.tech',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.tires',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.toys',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.business',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.management',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.international',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.degree',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.institute',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.expert',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.deals',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.cards',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.org',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.name',  status: 'Tersedia', price: 'Rp 165.000' },
    { ext: '.web.id',  status: 'Tersedia', price: 'Rp 165.000' },
];

export default function DomainPricing() {
    const [filter, setFilter] = useState('populer');

    const displayDomains = filter === 'populer' ? domainPopuler : domainSemua;

    return (
        <section className="pricing-table-section">
            <div className="container">
                <div className="pricing-header">
                    <h2 className="pricing-title">Domain Tersedia</h2>
                    <div className="pricing-filter">
                        <span>Pilih dari</span>
                        <select
                            className="pricing-select"
                            value={filter}
                            onChange={e => setFilter(e.target.value)}
                        >
                            <option value="populer">Populer</option>
                            <option value="semua">Semua</option>
                        </select>
                    </div>
                </div>

                <div className="pricing-table-wrapper">
                    <div className={`pricing-table-scroll ${filter === 'semua' ? 'scroll-active' : ''}`}>
                        <table className="pricing-table new-style">
                            <thead>
                                <tr>
                                    <th>DOMAIN</th>
                                    <th>STATUS</th>
                                    <th>HARGA/TAHUN</th>
                                </tr>
                            </thead>
                            <tbody>
                                {displayDomains.map((domain, index) => (
                                    <tr key={index}>
                                        <td className="domain-ext">{domain.ext}</td>
                                        <td className="domain-status-cell">
                                            <div className="domain-status">
                                                <svg
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                                                </svg>
                                                {domain.status || 'Tersedia'}
                                            </div>
                                        </td>
                                        <td className="domain-price">{domain.price || domain.renew}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="pricing-footer">
                        <a
                            href="https://www.dracoola.com/check.php"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="checkout-btn"
                        >
                            Check Out
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="cart-icon"
                            >
                                <circle cx="9" cy="21" r="1"></circle>
                                <circle cx="20" cy="21" r="1"></circle>
                                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
