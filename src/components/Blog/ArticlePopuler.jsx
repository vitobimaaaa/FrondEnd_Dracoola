const ARTIKEL_POPULER = [
    {
        id: 1,
        thumbnail: '/images/article-hosting.webp',
        tag: 'TUTORIAL',
        judul: 'Cara memilih hosting terbaik untuk website anda',
        deskripsi: 'Panduan lengkap memilih layanan hosting yang tepat, cepat, dan terjangkau sesuai kebutuhan website anda.',
        views: '12k views',
        tanggal: '12 Maret 2026',
        baca: '5 menit baca',
    },
    {
        id: 2,
        thumbnail: '/images/article-hosting.webp',
        tag: 'TUTORIAL',
        judul: 'Cara memilih hosting terbaik untuk website anda',
        deskripsi: 'Panduan lengkap memilih layanan hosting yang tepat, aman, tejangkau dengan fitur-fitur unggulan terbaik',
        views: '11k views',
        tanggal: '10 Maret 2026',
        baca: '6 mnt baca',
    },
];

export default function ArticlePopuler({ search = '', aktif = 'Semua Artikel', onViewAll }) {
    const q = search.trim().toLowerCase();
    const k = aktif.toLowerCase();
    const filtered = ARTIKEL_POPULER.filter((a) => {
        const text = `${a.tag} ${a.judul} ${a.deskripsi}`.toLowerCase();
        const matchSearch = !q || text.includes(q);
        const matchKategori = aktif === 'Semua Artikel' || a.tag.toLowerCase() === k || text.includes(k);
        return matchSearch && matchKategori;
    });

    if (filtered.length === 0) return null;

    return (
        <section className="blog-populer-section">
            <div className="blog-container">
                <div className="blog-populer-header">
                    <div>
                        <h2 className="blog-populer-title">Artikel Populer</h2>
                        <p className="blog-populer-sub">Artikel yang paling sering dibaca dan dikunjungi</p>
                    </div>

                    <a
                        href="#artikel-terbaru"
                        className="blog-lihat-semua"
                        onClick={(e) => {
                            e.preventDefault();
                            if (onViewAll) onViewAll();
                            document.getElementById('artikel-terbaru')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                    >
                        Lihat Semua Artikel →
                    </a>
                </div>
            
            <div className="blog-populer-grid">
                {filtered.map(a => (
                    <article key={a.id} className="blog-card-populer">
                        <div className="blog-card-thumb-wrap">
                            <img src={a.thumbnail} alt={a.judul} className="blog-card-thumb" loading="lazy" decoding="async" />
                            <span className="blog-tag">{a.tag}</span>
                        </div>
                        <div className="blog-card-body">
                            <h3 className="blog-card-judul">{a.judul}</h3>
                            <p className="blog-card-desc">{a.deskripsi}</p>
                            <div className="blog-card-meta">
                                <span>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                                        <circle cx="12" cy="12" r="3"/>
                                    </svg>
                                    {a.views}
                                </span>
                                <span>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                                        <line x1="16" y1="2" x2="16" y2="6" />
                                        <line x1="8" y1="2" x2="8" y2="6" />
                                        <line x1="3" y1="10" x2="21" y2="10" />
                                    </svg>
                                    {a.tanggal}
                                </span>
                                <span>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10"/>
                                        <polyline points="12 6 12 12 16 14"/>
                                    </svg>
                                    {a.baca}
                                </span>
                            </div>
                        </div>
                    </article>
                ))}
                </div>
            </div>
        </section>
    );
}
