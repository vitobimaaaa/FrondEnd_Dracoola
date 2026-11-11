import { useEffect, useState } from "react";

const KATEGORI = [
    'Semua Artikel', 'Informasi', 'Tutorial', 'Hosting', 'Domain',
    'Berita', 'Teknologi', 'Gratisol', 'Forum', 'Website', 'Lain-lain', ];

export default function ArticleHero(){
    const [search, setSearch] = useState('');
    const [aktif, setAktif] = useState('Semua Artikel');

    return (
        <section className="blog-hero">
            <div className="blog-hero-inner">
                <h1 className="blog-hero-title">Artikel &amp; Tutoial</h1>
                <p className="blog-hero-desc">
                    Temukan informasi tips, dan tutorial terbaru seputar<br/>
                    domain,hosting, website dan teknologi
                </p>
            
            <div className="blog-search-wrap">
                <input 
                className="blog-search-input"
                type="text"
                placeholder="Cari Artikel..."
                value={search}
                onchange={e => setSearch(e.target.value)}/>
                <button className="blog-search-btn"aria-label="Cari">
                    <svg xmlns="http:www.w3.org/2000/svg" viewbox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8"/>
                        <line x1="21" y1="21" x2="16.05" y2="16.65"/>
                    </svg>
                </button>
            </div>

            <div className="blog-filter-wrap">
                {KATEGORI.map(k =>(
                    <button
                        key={k}
                        className={`blog-filter-btn${aktif === k ? ' aktif' : ''} ` }
                        onClick={() => setAktif(k)}
                    >
                        {k}
                    </button>
                ))}
            </div>
        </div>
    </section>
    );}