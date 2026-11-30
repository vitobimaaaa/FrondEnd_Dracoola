const ARTIKEL_POPULER = [
    {
        id: 1, 
        thumbnail: '/images/article-hosting.webp', // <-- [UBAH GAMBAR 1] Taruh file gambar di folder public/images/
        tag: 'TUTORIAL',                         // <-- [UBAH KATEGORI/TAG 1] Contoh: 'TUTORIAL', 'HOSTING', 'BERITA'
        judul: 'Cara memilih hosting terbaik untuk website anda', // <-- [UBAH JUDUL ARTIKEL 1]
        deskripsi: 'Panduan lengkap memilih layanan hosting yang tepat, cepat, dan terjangkau sesuai kebutuhan website anda.', // <-- [UBAH RINGKASAN/DESKRIPSI 1]
        views: '12k views',                       // <-- [UBAH JUMLAH VIEW 1]
        tanggal: '12 Maret 2026',                 // <-- [UBAH TANGGAL 1]
        baca: '5 menit baca',                     // <-- [UBAH ESTIMASI WAKTU BACA 1]
    },
    {
        id: 2,
        thumbnail: '/images/article-hosting.webp', // <-- [UBAH GAMBAR 2] Taruh file gambar di folder public/images/
        tag: 'TUTORIAL',                         // <-- [UBAH KATEGORI/TAG 2]
        judul: 'Cara memilih hosting terbaik untuk website anda', // <-- [UBAH JUDUL ARTIKEL 2]
        deskripsi: 'Panduan lengkap memilih layanan hosting yang tepat, aman, tejangkau dengan fitur-fitur unggulan terbaik', // <-- [UBAH RINGKASAN/DESKRIPSI 2]
        views: '11k views',                       // <-- [UBAH JUMLAH VIEW 2]
        tanggal: '10 Maret 2026',                 // <-- [UBAH TANGGAL 2]
        baca: '6 mnt baca',                       // <-- [UBAH ESTIMASI WAKTU BACA 2]
    },
    // CATATAN UNTUK NON-IT:
    // Kalau mau tambah artikel ke-3, cukup copy dari { id: 2 ... } sampai tanda koma penutupnya, 
    // lalu paste di bawah sini dan ganti id-nya jadi 3.
];

export default function ArticlePopuler(){
    return (
        <section className="blog-populer-section">
            <div className="blog-container">
                <div className="blog-populer-header">
                    <div>
                        {/* <-- [UBAH JUDUL SECTION] */}
                        <h2 className="blog-populer-title">Artikel Populer</h2>
                        
                        {/* <-- [UBAH SUBJUDUL SECTION] */}
                        <p className="blog-populer-sub">Artikel yang paling sering dibaca dan dikunjungi</p>
                    </div>

                    {/* <-- [UBAH LINK & TEKS TOMBOL LIHAT SEMUA] */}
                    <a href="#" className="blog-lihat-semua">Lihat Semua Artikel →</a>
                </div>
            
            <div className="blog-populer-grid">
                {ARTIKEL_POPULER.map(a => (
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
