import { useState } from 'react';

const KATEGORI = [
    'Semua Artikel',
    'Informasi',
    'Tutorial',
    'Hosting',
    'Domain',
    'Berita',
    'Teknologi',
    'Gratisol',
    'Forum',
    'Website',
    'Lain-lain',
];

export default function ArticleHero({ search: controlledSearch, onSearchChange, aktif: controlledAktif, onKategoriChange }) {
    const [localSearch, setLocalSearch] = useState('');
    const [localAktif, setLocalAktif] = useState('Semua Artikel');

    const search = controlledSearch !== undefined ? controlledSearch : localSearch;
    const setSearch = onSearchChange || setLocalSearch;
    const aktif = controlledAktif !== undefined ? controlledAktif : localAktif;
    const setAktif = onKategoriChange || setLocalAktif;

    return (
        <section className="blog-hero">
            <div className="blog-hero-inner">
                <h1 className="blog-hero-title">Artikel &amp; Tutorial</h1>
                <p className="blog-hero-desc">
                    Temukan informasi tips, dan tutorial terbaru seputar<br/>
                    domain,hosting, website dan teknologi
                </p>

                <div className="blog-search-box">
                    <input
                        className="blog-search-input"
                        type="text"
                        placeholder="Cari artikel..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <svg className="blog-search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                </div>

                <div className="blog-filter-wrap">
                    {KATEGORI.map((k) => (
                        <button
                            type="button"
                            key={k}
                            className={`blog-filter-btn${aktif === k ? ' aktif' : ''}`}
                            onClick={() => setAktif(k)}
                        >
                            {k}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
