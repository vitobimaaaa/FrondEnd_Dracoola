const ARTIKEL_TERBARU = [
    {
        id: 1,
        thumbnail: '/images/article-hosting.webp', // <-- [UBAH GAMBAR 1] Taruh file gambar di folder public/images/
        tag: 'KEAMANAN',                         // <-- [UBAH KATEGORI/TAG 1]
        judul: '10 Cara meningkatkan keamanan website dari serangan hacker', // <-- [UBAH JUDUL 1]
        ringkasan: 'Pelajari langkah-langkah ampuh untuk melindungi website Anda dari ancaman siber dan berbagai serangan hacker yang kian canggih dan terus berkembang.', // <-- [UBAH RINGKASAN 1]
        views: '1.2 ribu',                       // <-- [UBAH JUMLAH VIEW 1]
        tanggal: '20 Maret 2026',                 // <-- [UBAH TANGGAL 1]
        baca: '7 mnt baca',                       // <-- [UBAH ESTIMASI WAKTU BACA 1]
    },
    {
        id: 2,
        thumbnail: '/images/article-hosting.webp', // <-- [UBAH GAMBAR 2]
        tag: 'KEAMANAN',                         // <-- [UBAH KATEGORI/TAG 2]
        judul: '10 Cara meningkatkan keamanan website dari serangan hacker', // <-- [UBAH JUDUL 2]
        ringkasan: 'Pelajari langkah-langkah ampuh untuk melindungi website Anda dari ancaman siber dan berbagai serangan hacker yang kian canggih dan terus berkembang.', // <-- [UBAH RINGKASAN 2]
        views: '1.2 ribu',                       // <-- [UBAH JUMLAH VIEW 2]
        tanggal: '20 Maret 2026',                 // <-- [UBAH TANGGAL 2]
        baca: '7 mnt baca',                       // <-- [UBAH ESTIMASI WAKTU BACA 2]
    },
    {
        id: 3,
        thumbnail: '/images/article-hosting.webp', // <-- [UBAH GAMBAR 3]
        tag: 'KEAMANAN',                         // <-- [UBAH KATEGORI/TAG 3]
        judul: '10 Cara meningkatkan keamanan website dari serangan hacker', // <-- [UBAH JUDUL 3]
        ringkasan: 'Pelajari langkah-langkah ampuh untuk melindungi website Anda dari ancaman siber dan berbagai serangan hacker yang kian canggih dan terus berkembang.', // <-- [UBAH RINGKASAN 3]
        views: '1.2 ribu',                       // <-- [UBAH JUMLAH VIEW 3]
        tanggal: '20 Maret 2026',                 // <-- [UBAH TANGGAL 3]
        baca: '7 mnt baca',                       // <-- [UBAH ESTIMASI WAKTU BACA 3]
    },
    {
        id: 4,
        thumbnail: '/images/article-hosting.webp', 
        tag: 'KEAMANAN',                         
        judul: '10 Cara meningkatkan keamanan website dari serangan hacker', 
        ringkasan: 'Pelajari langkah-langkah ampuh untuk melindungi website Anda dari ancaman siber dan berbagai serangan hacker yang kian canggih dan terus berkembang.', // <-- [UBAH RINGKASAN 4]
        views: '1.2 ribu',                       
        tanggal: '20 Maret 2026',                
        baca: '7 mnt baca',                       
    },
    {
        id: 5,
        thumbnail: '/images/article-hosting.webp', 
        tag: 'KEAMANAN',                         
        judul: '10 Cara meningkatkan keamanan website dari serangan hacker', 
        ringkasan: 'Pelajari langkah-langkah ampuh untuk melindungi website Anda dari ancaman siber dan berbagai serangan hacker yang kian canggih dan terus berkembang.', // <-- [UBAH RINGKASAN 5]
        views: '1.2 ribu',                       
        tanggal: '20 Maret 2026',                 
        baca: '7 mnt baca',                       
    },
    {
        id: 6,
        thumbnail: '/images/article-hosting.webp',
        tag: 'KEAMANAN',                         
        judul: '10 Cara meningkatkan keamanan website dari serangan hacker', 
        ringkasan: 'Pelajari langkah-langkah ampuh untuk melindungi website Anda dari ancaman siber dan berbagai serangan hacker yang kian canggih dan terus berkembang.', // <-- [UBAH RINGKASAN 6]
        views: '1.2 ribu',                       
        tanggal: '20 Maret 2026',                
        baca: '7 mnt baca',                       
    },
    {
        id: 7,
        thumbnail: '/images/article-hosting.webp', 
        tag: 'KEAMANAN',                         
        judul: '10 Cara meningkatkan keamanan website dari serangan hacker', 
        ringkasan: 'Pelajari langkah-langkah ampuh untuk melindungi website Anda dari ancaman siber dan berbagai serangan hacker yang kian canggih dan terus berkembang.', // <-- [UBAH RINGKASAN 7]
        views: '1.2 ribu',                       
        tanggal: '20 Maret 2026',                 
        baca: '7 mnt baca',                       
    },
    // Kalau mau tambah artikel ke-8, copy 1 blok { id: 7 ... }, paste di bawah sini,
    // lalu ganti id jadi 8 dan isi tulisan artikel barunya.
];

export default function ArticleTerbaru(){
    return(
        <section className="blog-terbaru-section">
            <div className="blog-container">
                <div className="blog-terbaru-layout">

                    <div className="blog-terbaru-col">
                        <h2 className="blog-terbaru-title">
                             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                <polyline points="14 2 14 8 20 8" />
                                <line x1="16" y1="13" x2="8" y2="13" />
                                <line x1="16" y1="17" x2="8" y2="17" />
                                <polyline points="10 9 9 9 8 9" />
                             </svg>
                             ARTIKEL TERBARU
                        </h2>

                        <div className="blog-terbaru-list">
                            {ARTIKEL_TERBARU.map(a => (
                                <article key={a.id} className="blog-item">
                                    <div className="blog-item-thumb-wrap">
                                        <img src={a.thumbnail} alt={a.judul} className="blog-item-thumb" loading="lazy" decoding="async" />
                                    </div>
                                    <div className="blog-item-body">
                                        <span className="blog-tag blog-tag-keamanan">{a.tag}</span>
                                        <h3 className="blog-item-judul">{a.judul}</h3>
                                        <p className="blog-item-ringkasan">{a.ringkasan}</p>
                                        <div className="blog-card-meta">
                                            <span>
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                                    <circle cx="12" cy="12" r="3" />
                                                </svg>
                                                {a.views}
                                            </span>
                                            <span>
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                                    <line x1="16" y1="2" x2="16" y2="6" />
                                                    <line x1="8" y1="2" x2="8" y2="6" />
                                                    <line x1="3" y1="10" x2="21" y2="10" />
                                                </svg>
                                                {a.tanggal}
                                            </span>
                                            <span>
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <circle cx="12" cy="12" r="10" />
                                                    <polyline points="12 6 12 12 16 14" />
                                                </svg>
                                                {a.baca}
                                            </span>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>

                    <aside className="blog-sidebar">
                        <div className="blog-sidebar-card">
                            <div className="blog-sidebar-header">
                                <span className="blog-sidebar-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.39 2 2 0 0 1 3.6 1.2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.9a16 16 0 0 0 6 6l.9-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.6 16z" />
                                    </svg>
                                </span>
                                <h3 className="blog-sidebar-title">Butuh Bantuan Cepat</h3>
                            </div>

                            <p className="blog-sidebar-desc">
                                Hubungi tim customer kami melalui live chat atau informasi kontak berikut.
                            </p>

                            <div className="blog-sidebar-actions">
                                <a
                                    href="https://wa.me/6281234567890" 
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-live-chat"
                                >
                                    Live Chat Sekarang
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                    </svg>
                                </a>

                                <span className="contact-online-badge">
                                    <span className="online-dot"></span>
                                    Support Online
                                </span>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    );
}
