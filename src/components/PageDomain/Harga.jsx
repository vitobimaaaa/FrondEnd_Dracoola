import { useState } from 'react';
const domainPopuler = [
    { ext: '.com',    price: 'Rp 258.000', register: 'Rp 258.000', transfer: 'Rp 258.000' },
    { ext: '.id',     price: 'Rp 250.000', register: 'Rp 250.000', transfer: 'Rp 250.000' },
    { ext: '.co.id',  price: 'Rp 315.000', register: 'Rp 315.000', transfer: 'Rp 315.000' },
    { ext: '.net',    price: 'Rp 289.000', register: 'Rp 289.000', transfer: 'Rp 289.000' },
    { ext: '.org',    price: 'Rp 249.000', register: 'Rp 249.000', transfer: 'Rp 249.000' },
    { ext: '.co',     price: 'Rp 651.000', register: 'Rp 651.000', transfer: 'Rp 651.000' },
    { ext: '.online', price: 'Rp 735.000', register: 'Rp 735.000', transfer: 'Rp 735.000' },
];
const domainSemua = [
    { ext: '.com',           price: 'Rp 258.000',   register: 'Rp 258.000',   transfer: 'Rp 258.000' },
    { ext: '.id',            price: 'Rp 250.000',   register: 'Rp 250.000',   transfer: 'Rp 250.000' },
    { ext: '.co.id',         price: 'Rp 315.000',   register: 'Rp 315.000',   transfer: 'Rp 315.000' },
    { ext: '.co',            price: 'Rp 651.000',   register: 'Rp 651.000',   transfer: 'Rp 651.000' },
    { ext: '.biz',           price: 'Rp 508.000',   register: 'Rp 508.000',   transfer: 'Rp 508.000' },
    { ext: '.club',          price: 'Rp 424.000',   register: 'Rp 424.000',   transfer: 'Rp 424.000' },
    { ext: '.us',            price: 'Rp 171.000',   register: 'Rp 171.000',   transfer: 'Rp 171.000' },
    { ext: '.sch.id',        price: 'Rp 60.000',    register: 'Rp 60.000',    transfer: 'Rp 60.000' },
    { ext: '.taxi',          price: 'Rp 1.430.000', register: 'Rp 1.430.000', transfer: 'Rp 1.430.000' },
    { ext: '.tips',          price: 'Rp 689.000',   register: 'Rp 689.000',   transfer: 'Rp 689.000' },
    { ext: '.go.id',         price: 'Rp 70.000',    register: 'Rp 70.000',    transfer: 'Rp 70.000' },
    { ext: '.town',          price: 'Rp 812.000',   register: 'Rp 812.000',   transfer: 'Rp 812.000' },
    { ext: '.company',       price: 'Rp 475.000',   register: 'Rp 475.000',   transfer: 'Rp 475.000' },
    { ext: '.ltd',           price: 'Rp 850.000',   register: 'Rp 850.000',   transfer: 'Rp 850.000' },
    { ext: '.global',        price: 'Rp 1.741.000', register: 'Rp 1.741.000', transfer: 'Rp 1.741.000' },
    { ext: '.community',     price: 'Rp 1.129.000', register: 'Rp 1.129.000', transfer: 'Rp 1.129.000' },
    { ext: '.academy',       price: 'Rp 876.000',   register: 'Rp 876.000',   transfer: 'Rp 876.000' },
    { ext: '.science',       price: 'Rp 474.000',   register: 'Rp 474.000',   transfer: 'Rp 474.000' },
    { ext: '.sale',          price: 'Rp 905.000',   register: 'Rp 905.000',   transfer: 'Rp 905.000' },
    { ext: '.cash',          price: 'Rp 858.000',   register: 'Rp 858.000',   transfer: 'Rp 858.000' },
    { ext: '.me',            price: 'Rp 420.000',   register: 'Rp 420.000',   transfer: 'Rp 420.000' },
    { ext: '.online',        price: 'Rp 735.000',   register: 'Rp 735.000',   transfer: 'Rp 735.000' },
    { ext: '.ac.id',         price: 'Rp 60.000',    register: 'Rp 60.000',    transfer: 'Rp 60.000' },
    { ext: '.tech',          price: 'Rp 1.020.000', register: 'Rp 1.020.000', transfer: 'Rp 1.020.000' },
    { ext: '.tires',         price: 'Rp 1.981.000', register: 'Rp 1.981.000', transfer: 'Rp 1.981.000' },
    { ext: '.toys',          price: 'Rp 1.478.000', register: 'Rp 1.478.000', transfer: 'Rp 1.478.000' },
    { ext: '.business',      price: 'Rp 469.000',   register: 'Rp 469.000',   transfer: 'Rp 469.000' },
    { ext: '.management',    price: 'Rp 592.000',   register: 'Rp 592.000',   transfer: 'Rp 592.000' },
    { ext: '.international', price: 'Rp 723.000',   register: 'Rp 723.000',   transfer: 'Rp 723.000' },
    { ext: '.degree',        price: 'Rp 991.000',   register: 'Rp 991.000',   transfer: 'Rp 991.000' },
    { ext: '.institute',     price: 'Rp 646.000',   register: 'Rp 646.000',   transfer: 'Rp 646.000' },
    { ext: '.expert',        price: 'Rp 1.123.000', register: 'Rp 1.123.000', transfer: 'Rp 1.123.000' },
    { ext: '.deals',         price: 'Rp 772.000',   register: 'Rp 772.000',   transfer: 'Rp 772.000' },
    { ext: '.cards',         price: 'Rp 883.000',   register: 'Rp 883.000',   transfer: 'Rp 883.000' },
    { ext: '.org',           price: 'Rp 249.000',   register: 'Rp 249.000',   transfer: 'Rp 249.000' },
    { ext: '.name',          price: 'Rp 189.000',   register: 'Rp 189.000',   transfer: 'Rp 189.000' },
    { ext: '.web.id',        price: 'Rp 60.000',    register: 'Rp 60.000',    transfer: 'Rp 60.000' },
    { ext: '.my.id',         price: 'Rp 60.000',    register: 'Rp 60.000',    transfer: 'Rp 60.000' },
    { ext: '.technology',    price: 'Rp 640.000',   register: 'Rp 640.000',   transfer: 'Rp 640.000' },
    { ext: '.today',         price: 'Rp 526.000',   register: 'Rp 526.000',   transfer: 'Rp 526.000' },
    { ext: '.trade',         price: 'Rp 474.000',   register: 'Rp 474.000',   transfer: 'Rp 474.000' },
    { ext: '.services',      price: 'Rp 883.000',   register: 'Rp 883.000',   transfer: 'Rp 883.000' },
    { ext: '.agency',        price: 'Rp 693.000',   register: 'Rp 693.000',   transfer: 'Rp 693.000' },
    { ext: '.properties',    price: 'Rp 883.000',   register: 'Rp 883.000',   transfer: 'Rp 883.000' },
    { ext: '.school',        price: 'Rp 835.000',   register: 'Rp 835.000',   transfer: 'Rp 835.000' },
    { ext: '.study',         price: 'Rp 801.000',   register: 'Rp 801.000',   transfer: 'Rp 801.000' },
    { ext: '.forsale',       price: 'Rp 790.000',   register: 'Rp 790.000',   transfer: 'Rp 790.000' },
    { ext: '.discount',      price: 'Rp 587.000',   register: 'Rp 587.000',   transfer: 'Rp 587.000' },
    { ext: '.coupons',       price: 'Rp 1.164.000', register: 'Rp 1.164.000', transfer: 'Rp 1.164.000' },
    { ext: '.info',          price: 'Rp 465.000',   register: 'Rp 465.000',   transfer: 'Rp 465.000' },
    { ext: '.tv',            price: 'Rp 714.000',   register: 'Rp 714.000',   transfer: 'Rp 714.000' },
    { ext: '.or.id',         price: 'Rp 60.000',    register: 'Rp 60.000',    transfer: 'Rp 60.000' },
    { ext: '.biz.id',        price: 'Rp 120.000',   register: 'Rp 120.000',   transfer: 'Rp 120.000' },
    { ext: '.theater',       price: 'Rp 1.271.000', register: 'Rp 1.271.000', transfer: 'Rp 1.271.000' },
    { ext: '.tools',         price: 'Rp 812.000',   register: 'Rp 812.000',   transfer: 'Rp 812.000' },
    { ext: '.marketing',     price: 'Rp 847.000',   register: 'Rp 847.000',   transfer: 'Rp 847.000' },
    { ext: '.enterprises',   price: 'Rp 814.000',   register: 'Rp 814.000',   transfer: 'Rp 814.000' },
    { ext: '.group',         price: 'Rp 584.000',   register: 'Rp 584.000',   transfer: 'Rp 584.000' },
    { ext: '.education',     price: 'Rp 799.000',   register: 'Rp 799.000',   transfer: 'Rp 799.000' },
    { ext: '.nba',           price: 'Rp 883.000',   register: 'Rp 883.000',   transfer: 'Rp 883.000' },
    { ext: '.training',      price: 'Rp 732.000',   register: 'Rp 732.000',   transfer: 'Rp 732.000' },
    { ext: '.cheap',         price: 'Rp 720.000',   register: 'Rp 720.000',   transfer: 'Rp 720.000' },
    { ext: '.money',         price: 'Rp 814.000',   register: 'Rp 814.000',   transfer: 'Rp 814.000' },
    { ext: '.ai.id',         price: 'Rp 98.000',    register: 'Rp 98.000',    transfer: 'Rp 98.000' },
    { ext: '.asia',          price: 'Rp 294.000',   register: 'Rp 294.000',   transfer: 'Rp 294.000' },
    { ext: '.tax',           price: 'Rp 1.546.000', register: 'Rp 1.546.000', transfer: 'Rp 1.546.000' },
    { ext: '.tienda',        price: 'Rp 1.114.000', register: 'Rp 1.114.000', transfer: 'Rp 1.114.000' },
    { ext: '.tours',         price: 'Rp 1.432.000', register: 'Rp 1.432.000', transfer: 'Rp 1.432.000' },
    { ext: '.solustions',    price: 'Rp 789.000',   register: 'Rp 789.000',   transfer: 'Rp 789.000' },
    { ext: '.consulting',    price: 'Rp 1.054.000', register: 'Rp 1.054.000', transfer: 'Rp 1.054.000' },
    { ext: '.industries',    price: 'Rp 1.034.000', register: 'Rp 1.034.000', transfer: 'Rp 1.034.000' },
    { ext: '.university',    price: 'Rp 1.428.000', register: 'Rp 1.428.000', transfer: 'Rp 1.428.000' },
    { ext: '.college',       price: 'Rp 1.196.000', register: 'Rp 1.196.000', transfer: 'Rp 1.196.000' },
    { ext: '.bargains',      price: 'Rp 575.000',   register: 'Rp 575.000',   transfer: 'Rp 575.000' },
    { ext: '.promo',         price: 'Rp 443.000',   register: 'Rp 443.000',   transfer: 'Rp 443.000' },
];
export default function DomainPricing() {
    const [filter, setFilter] = useState('populer');
    const displayDomains = filter === 'populer' ? domainPopuler : domainSemua;
    return (
        <section className="pricing-table-section" id="pricing">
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
                                    <th>1 TAHUN</th>
                                    <th>Register</th>
                                    <th>Transfer</th>
                                </tr>
                            </thead>
                            <tbody>
                                {displayDomains.map((domain, index) => (
                                    <tr key={index}>
                                        <td className="domain-ext">{domain.ext}</td>
                                        <td className="domain-price">{domain.price || domain.renew}</td>
                                        <td className="domain-price">{domain.register || domain.price}</td>
                                        <td className="domain-price">{domain.transfer || domain.price}</td>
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
