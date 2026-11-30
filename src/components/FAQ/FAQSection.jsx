import { useState } from 'react';
import '@/styles/FAQ.css';

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const faqList = [
        {
            question: "Apa saja layanan Dracoola Multimedia?",
            answer: "Dracoola Multimedia menyediakan berbagai layanan untuk mendukung kebutuhan website dan bisnis online Anda. Layanan kami meliputi registrasi dan transfer domain, Web Hosting, Personal Hosting, Reseller Hosting, serta layanan pendukung pengelolaan website. Kami juga menyediakan berbagai fitur pendukung seperti cPanel, LiteSpeed Web Server, serta sertifikat SSL untuk membantu website berjalan dengan optimal.",
        },
        {
            question: "Apakah Dracoola Multimedia menyediakan layanan customer support?",
            answer: "Ya. Dracoola Multimedia menyediakan layanan Customer Support untuk membantu pelanggan terkait informasi layanan, kendala teknis, maupun administrasi. Anda dapat menghubungi tim kami melalui beberapa kanal berikut: 1.Helpdesk: Untuk pelanggan yang sudah memiliki akun Member, 2.Live Chat: Untuk mendapatkan bantuan secara langsung melalui website. Tim kami siap membantu Anda menemukan solusi yang sesuai dengan kebutuhan."
        },
        {
            question: "Apa itu Web Hosting?",
            answer: "Web Hosting adalah layanan yang menyimpan seluruh file website agar dapat diakses melalui internet. Tanpa hosting, website tidak dapat diakses oleh pengunjung."
        },
        {
            question: "Bagaimana cara registrasi hosting di Dracoola Multimedia?",
            answer: "Untuk melakukan registrasi Web Hosting di Dracoola Multimedia, ikuti langkah-langkah berikut: 1.Kunjungi website resmi Dracoola Multimedia, 2.Pilih menu Web Hosting atau Personal Hosting, 3.Pilih paket hosting dan lokasi server sesuai kebutuhan, 4.Klik tombol Order dan ikuti proses pemesanan, 5.Lengkapi informasi akun dan domain yang akan digunakan, 6.Periksa detail pesanan dan lakukan pembayaran sesuai invoice, 7.Setelah pembayaran terkonfirmasi, layanan hosting akan diproses dan informasi aktivasi dikirimkan melalui email terdaftar, 8.Pastikan informasi kontak dan alamat email yang Anda gunakan sudah benar agar proses aktivasi berjalan lancar."
        },
        {
            question: "Apa yang harus dilakukan setelah membeli Web Hosting?",
            answer: "Setelah pembelian hosting berhasil, Anda dapat mulai mengelola website melalui cPanel. Berikut beberapa langkah awal yang bisa dilakukan: 1.Periksa email aktivasi untuk mendapatkan informasi login cPanel, 2.Login ke cPanel menggunakan username dan password yang diberikan, 3.Arahkan domain ke nameserver hosting apabila domain berada di registrar lain, 4.Upload file website melalui File Manager atau FTP, 5.Jika menggunakan WordPress, Anda dapat melakukan instalasi melalui Softaculous, 6.Aktifkan dan periksa sertifikat SSL pada domain, 7.Lakukan pengaturan database dan email jika diperlukan. Setelah semua konfigurasi selesai, website Anda siap untuk diakses melalui internet."
        },
        {
            question: "Jika sudah memiliki hosting, apakah saya bisa mentransfer hosting ke Dracoola?",
            answer: "Tentu saja bisa! Dracoola Multimedia menyediakan bantuan migrasi hosting dari provider sebelumnya ke server kami. Proses migrasi dapat mencakup pemindahan file website, database, dan email melalui proses backup dan restore. Untuk mengajukan migrasi, Anda cukup melakukan pemesanan paket hosting di Dracoola, kemudian menghubungi tim Support melalui Helpdesk. Tim kami akan membantu proses pemindahan data tanpa biaya tambahan sesuai ketentuan layanan migrasi. Untuk hosting yang menggunakan cPanel, Anda dapat menyiapkan Full Backup dari provider sebelumnya agar proses migrasi lebih mudah dilakukan."
        },
        {
            question: "Apakah saya mendapatkan akses cPanel?",
            answer: "Ya. Setiap paket Personal Hosting Dracoola Multimedia dilengkapi dengan akses cPanel untuk memudahkan Anda mengelola layanan hosting."
        },
        {
            question: "Apa keuntungan yang saya dapatkan setelah menggunakan Web Hosting Dracoola?",
            answer: "Dengan menggunakan Web Hosting Dracoola Multimedia, Anda mendapatkan berbagai fitur dan fasilitas untuk mendukung kebutuhan website, antara lain: 1.LiteSpeed Web Server: Teknologi web server untuk membantu meningkatkan performa dan kecepatan akses website, 2.cPanel: Panel kontrol yang memudahkan pengelolaan hosting, 3.Softaculous: Memudahkan instalasi berbagai aplikasi website, termasuk WordPress, 4.Free SSL Certificate: Membantu mengamankan koneksi antara website dan pengunjung, 5.Daily & Weekly Backup: Fasilitas pencadangan data sesuai ketentuan paket, 6.Malware Scanner: Membantu mendeteksi potensi malware pada website, 7.Multi PHP Version: Memberikan pilihan versi PHP sesuai kebutuhan aplikasi, 8.Pilihan Lokasi Server: Tersedia server Indonesia dan Amerika Serikat. Semua fasilitas tersebut dirancang untuk memberikan kemudahan dalam mengelola website secara praktis dan efisien."
        },
        {
            question: "Apa itu Domain?",
            answer: "Nama domain adalah alamat unik yang digunakan untuk mengakses website di internet, seperti dracoola.com. Domain memudahkan pengunjung menemukan website Anda tanpa harus mengingat alamat IP."
        },
        {
            question: "Mengapa saya harus menggunakan Sertifikat SSL Berbayar?",
            answer: "Sertifikat SSL (Secure Sockets Layer) berfungsi untuk mengenkripsi komunikasi antara website dan pengunjung sehingga data yang dikirimkan lebih terlindungi. SSL berbayar dapat menjadi pilihan apabila website Anda membutuhkan tingkat validasi identitas yang lebih tinggi, dukungan penerbit sertifikat, atau fitur dan jaminan tambahan sesuai jenis sertifikat yang dipilih."
        },
        {
            question: "Apa keuntungan menggunakan sertifikat SSL berbayar?",
            answer:"1.Validasi Identitas: Beberapa jenis SSL memberikan proses verifikasi identitas pemilik atau organisasi, 2.Keamanan Data: Mengenkripsi pertukaran data antara pengunjung dan server, 3.Kepercayaan Pengunjung: Membantu meningkatkan kepercayaan pelanggan terhadap website bisnis, 4.Dukungan Penerbit: Mendapatkan dukungan teknis sesuai ketentuan penyedia sertifikat, 5.Garansi Sertifikat: Beberapa produk SSL menyediakan garansi dengan nominal dan ketentuan tertentu. Pemilihan sertifikat SSL sebaiknya disesuaikan dengan kebutuhan keamanan dan jenis website yang Anda kelola."
        },
        {
            question: "Server Indonesia dan Server Non-Indonesia lebih bagus mana?",
            answer: "Keduanya memiliki keunggulan masing-masing. Pemilihan lokasi server sebaiknya disesuaikan dengan target pengunjung dan kebutuhan website Anda. Server indonesia itu: 1.Cocok untuk website dengan mayoritas pengunjung dari Indonesia, 2.Jarak server yang lebih dekat dapat membantu mengurangi latensi akses, 3.Ideal untuk website bisnis lokal, perusahaan, toko online, dan portal informasi Indonesia, 4.Server Non-Indonesia (Amerika Serikat), 5.Cocok untuk website dengan target pengunjung internasional, 6.Dapat menjadi pilihan untuk bisnis atau layanan yang menyasar pasar luar negeri, 7.Memungkinkan Anda memilih lokasi infrastruktur yang sesuai dengan kebutuhan aplikasi. Kesimpulannya adalah Jika target pengunjung utama Anda berada di Indonesia, kami merekomendasikan Server Indonesia. Namun, jika website Anda menyasar pengunjung internasional, Server Amerika Serikat dapat menjadi alternatif."
        }
    ];

    const filteredFAQs = faqList.filter((item) =>
        item.question.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <section className="faq-page-section">
            <div className="container">
                <div className="faq-hero-wrapper">
                    <div className="faq-hero-left">
                        <h1 className="faq-main-title">Frequently Asked Questions</h1>
                        <p className="faq-main-subtitle">
                            Temukan jawaban cepat untuk pertanyaan seputar produk, pengiriman, dan pembayaran di bawah ini.
                        </p>
                        <div className="faq-search-box">
                            <input
                                type="text"
                                className="faq-search-input"
                                placeholder="Cari pertanyaan..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <svg className="faq-search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8"></circle>
                                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                            </svg>
                        </div>
                    </div>

                    <div className="faq-support-card">
                        <div className="faq-support-header">
                            <svg className="faq-headset-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M3 18v-6a9 9 0 0 1 18 0v6"></path>
                                <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path>
                            </svg>
                            <h3 className="faq-support-title">Butuh Bantuan Cepat</h3>
                        </div>
                        <p className="faq-support-desc">
                            Hubungi tim customer kami melalui live chat atau informasi kontak berikut.
                        </p>
                        <div className="faq-support-actions">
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
                            <span className="faq-online-badge">
                                <span className="faq-online-dot"></span> 
                                Support Online
                            </span>
                        </div>
                    </div>
                </div>

                <div className="faq-accordion-list">
                    {filteredFAQs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div className={`faq-accordion-item ${isOpen ? 'open' : ''}`} key={index}>
                                <button type="button" className="faq-question-btn" onClick={() => toggleFAQ(index)} aria-expanded={isOpen}>
                                    <svg
                                        className="faq-arrow-icon"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <polyline points="6 9 12 15 18 9"></polyline>
                                    </svg>
                                    <span className="faq-question-text">{faq.question}</span>
                                </button>
                                <div className="faq-answer-container">
                                    <div className="faq-answer-inner">
                                        <p>{faq.answer}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}