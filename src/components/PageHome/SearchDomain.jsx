import { useState } from 'react';

export default function DomainSearch() {
    const [domain, setDomain] = useState('');
    const [extension, setExtension] = useState('.com');
    const [error, setError] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        
        const trimmed = domain.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '');
        if (!trimmed) {
            setError('Silakan masukkan nama domain Anda.');
            return;
        }
        setError('');

        let sld = trimmed;
        let tld = extension.replace(/^\./, '');

        if (trimmed.includes('.')) {
            const multiPartTlds = ['co.id', 'web.id', 'my.id', 'ac.id', 'sch.id', 'or.id', 'biz.id', 'ai.id'];
            let matchedMulti = false;
            for (const m of multiPartTlds) {
                if (trimmed.endsWith('.' + m)) {
                    sld = trimmed.slice(0, -(m.length + 1));
                    tld = m;
                    matchedMulti = true;
                    break;
                }
            }
            if (!matchedMulti) {
                const dotIdx = trimmed.indexOf('.');
                sld = trimmed.slice(0, dotIdx);
                tld = trimmed.slice(dotIdx + 1);
            }
        }

        const form = document.createElement('form');
        form.method = 'POST';
        form.action = 'https://www.dracoola.com/spincheck.php';
        form.target = '_blank';

        const actionInput = document.createElement('input');
        actionInput.type = 'hidden';
        actionInput.name = 'action';
        actionInput.value = 'check';
        form.appendChild(actionInput);

        const sldInput = document.createElement('input');
        sldInput.type = 'hidden';
        sldInput.name = 'cSSld';
        sldInput.value = sld;
        form.appendChild(sldInput);

        const tldInput = document.createElement('input');
        tldInput.type = 'hidden';
        tldInput.name = 'ttld[]';
        tldInput.value = tld;
        form.appendChild(tldInput);

        document.body.appendChild(form);
        form.submit();
        document.body.removeChild(form);
    };

    const popularExtensions = [
        { ext: '.com', desc: 'Paling populer', price: 'Rp 150.000' },
        { ext: '.id', desc: 'Untuk Bisnis Indonesia', price: 'Rp 150.000' },
        { ext: '.co.id', desc: 'Perusahaan Resmi', price: 'Rp 150.000' },
        { ext: '.my.id', desc: 'Personal Branding', price: 'Rp 150.000' },
    ];

    return (
        <section className="domain-search-section">
            <div className="container">
                <div className="domain-search-wrapper">
                    <div className="section-header">
                        <h2 className="section-title">TEMUKAN NAMA DOMAIN PILIHAN ANDA</h2>
                        <p className="section-subtitle gold-text">
                            Jangan lewatkan kesempatan ini untuk mendapatkan harga terjangkau!
                        </p>
                    </div>

                    <form className="search-box" onSubmit={handleSearch}>
                        <div className="search-input-group">
                            <input
                                type="text"
                                placeholder="Masukan nama domain anda"
                                value={domain}
                                onChange={(e) => {
                                    setDomain(e.target.value);
                                    if (error) setError('');
                                }}
                            />
                            <div className="search-select-wrapper">
                                <select
                                    value={extension}
                                    onChange={(e) => setExtension(e.target.value)}
                                >
                                    <option value=".com">.com</option>
                                    <option value=".net">.net</option>
                                    <option value=".id">.id</option>
                                    <option value=".co.id">.co.id</option>
                                    <option value=".my.id">.my.id</option>
                                    <option value=".web.id">.web.id</option>
                                </select>
                                <svg
                                    className="select-arrow"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <polyline points="6 9 12 15 18 9"></polyline>
                                </svg>
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary search-btn">
                            Cari Domain
                        </button>
                    </form>
                    {error && (
                        <p className="search-error-msg" role="alert">
                            {error}
                        </p>
                    )}

                    <div className="extensions-grid">
                        {popularExtensions.map((item, index) => (
                            <div
                                className="extension-card"
                                key={index}
                                onClick={() => setExtension(item.ext)}
                                style={{ cursor: 'pointer' }}
                                title={`Pilih ${item.ext}`}
                            >
                                <div className="extension-name">
                                    <img
                                        src="/images/bat-icon.png"
                                        alt="Bat Icon"
                                        className="bat-icon"
                                    />
                                    {item.ext}
                                </div>
                                <div className="extension-desc">{item.desc}</div>
                                <div className="extension-price">{item.price}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}