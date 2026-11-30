import { useState } from 'react';

const KATEGORI = [
    'Semua Artikel', // <-- Kategori 1
    'Informasi',     // <-- Kategori 2
    'Tutorial',      // <-- Kategori 3
    'Hosting',       // <-- Kategori 4
    'Domain',        // <-- Kategori 5
    'Berita',        // <-- Kategori 6
    'Teknologi',     // <-- Kategori 7
    'Gratisol',      // <-- Kategori 8
    'Forum',         // <-- Kategori 9
    'Website',       // <-- Kategori 10
    'Lain-lain',     // <-- Kategori 11
];

export default function ArticleHero(){
    const [search, setSearchQuery] = useState('');
    const [aktif, setAktif] = useState('Semua Artikel');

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
                    onChange={e => setSearchQuery(e.target.value)}
                />
                <svg className="blog-search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
            </div>

            <div className="blog-filter-wrap">
                {KATEGORI.map(k =>(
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
