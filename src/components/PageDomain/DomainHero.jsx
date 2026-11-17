import { useState } from 'react';

export default function DomainHero() {
    const [domain, setDomain] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        
        const trimmed = domain.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '');
        if (!trimmed) {
            alert('Silakan masukkan nama domain yang ingin Anda cari.');
            return;
        }
        let sld = trimmed;
        let tld = 'com'; // default kalo client tidak ngetik ekstensi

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
            if (dotIdx !== -1) {
                sld = trimmed.slice(0, dotIdx);
                tld = trimmed.slice(dotIdx + 1);
            }
        }
        // ini kirim POST secara otomatis ke sistem pengecekan asli web Dracoolanya (spincheck.php).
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

    const handleExtClick = (ext) => {
        const cleanExt = ext.startsWith('.') ? ext : `.${ext}`;
        if (!domain.trim()) {
            setDomain(`namadomain${cleanExt}`);
            return;
        }
        const sld = domain.split('.')[0];
        setDomain(`${sld}${cleanExt}`);
    };

    return (
        <section className="domain-hero">
            <div className="container">
                <h1 className="domain-hero-title">DOMAIN MURAH</h1>
                <p className="section-subtitle domain-hero-subtitle">
                    Setup dan kelola domain murah hanya dari satu tempat
                </p>

                <div className="domain-search-wrapper domain-hero-card">
                    <h3 className="section-title domain-hero-card-title">
                        Periksa Ketersediaan Domain
                    </h3>

                    <form className="search-box domain-hero-form" onSubmit={handleSearch}>
                        <div className="search-input-group">
                            <input
                                type="text"
                                placeholder="Masukan Nama Domain Anda"
                                value={domain}
                                onChange={(e) => setDomain(e.target.value)}
                            />
                        </div>
                        <button type="submit" className="btn btn-primary domain-hero-btn">
                            Temukan Domain
                        </button>
                    </form>

                    <div className="popular-extensions-list">
                        <span className="popular-ext-label">Ekstensi Populer:</span>
                        {['.com', '.id', '.net', '.org', '.co.id', '.xyz', '.store', '.site'].map(
                            (ext) => (
                                <span
                                    key={ext}
                                    className="popular-ext-tag"
                                    onClick={() => handleExtClick(ext)}
                                    title={`Gunakan ekstensi ${ext}`}
                                >
                                    {ext}
                                </span>
                            )
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}