import {useState} from 'react' ;
import './FAQ.css';

export default function FAQSection() {
    const [openindex, setOpenIndex] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const toogleFaq = (index) => {
        setopenIndex(openindex === index ? null : index
);
    const faqlist = [
        {
            question:"Apa saja layanan Dracoola Multimedia?",
            answer:"Dracoola Multimedia menyediakan layanan Domain Registration, Web Hosting (cPanel & LiteSpeed), Reseller Hosting, Dedicated Server, SSL Certificate, hingga jasa Pembuatan Website (Web Design)."
        },
        {
            question:"Apakah Dracoola Multimedia menyediakan layanan customer support?",
            answer:"Ya, kami menyediakan layanan dukungan pelanggan 24/7 melalui sistem tiket/helpdesk, live chat, dan email untuk membantu kendala teknis maupun informasi tagihan."
        },
        {
            question:"Apa itu web hosting?",
            answer:"Web hosting adalah layanan penyimpanan data, berkas website, dan database agar website Anda dapat diakses secara online di internet."
        },
        {
            question:"bagaimana cara registrasi hosting di Dracoola Multimedia?",
            answer:"Pilih paket hosting yang Anda inginkan di website Dracoola, masukkan nama domain, lengkapi data profil akun, lalu selesaikan proses pembayaran sesuai instruksi",
        },
        {
            question:"apa yang harus dilakukan setelah membeli web hosting?",
            answer:"Setelah akun hosting aktif, Anda akan menerima detail login cPanel melalui email. Anda dapat mulai mengunggah file website atau menginstall CMS seperti WordPress melalui Softaculous."
        },
        {
            question:"jika sudah memiliki hosting, apakah saya bisa mentransfer hosting ke dracoola",
            anwer:"Bisa. Tim teknis kami siap membantu proses migrasi data website Anda dari penyedia hosting lama ke Dracoola tanpa downtime yang mengganggu."
        },
        {
            question:"apakah saya mendapatkan akses cpanel?",
            answer:"Ya, setiap pembelian paket hosting dan reseller hosting di Dracoola dilengakapi kontrol panel cPanel berliensi resmi"
        },
        {
            question:"Apa keunutungan yang saya dapatkan setelah menggunakan web hosting Dracoola?",
            answer:"Performa tinggi, berkat LiteSpeed Web Server & NVME SSD, proteksi keamanan andal, garansi uptime tinggi, serta dukungan teknis responsif dan berpengalaman."
        },
        {
            quetion:"Apa itu FFMPEG?, dan apakah paket-paket hosting Dracoola Multimedia telah mendukungnya?.",
            answer:"FFMPEG adalah pustaka perangkat lunak untuk konversi dan streaming audio/video. Fitur ini didukung pada paket-paket hosting tertentu yang membutuhkan pemrosesan multimedia."
        },
        {
            question:"apa itu Domain?",
            answer:"Domain adalah alamat unik seperti (bisnisku.com) yang diketikan pengunjung di peramban untuk membuka webaite amda"
        },
        {
            question:"Mengapa saya harus menggunakan Sertifikat SSL Berbayar?",
            answer:"Sertifikat SSL berbayar menawarkan jaminan validasi organisasi (OV/EV), garansi asuransi bernilai tinggi, serta kompatibilitas yang lebih luas untuk kebutuhan transaksi institusi dan e-commerce."
        },
        {
            question:"Apa keuntungan menggunakan Sertifikasi SSL Berbayar?",
            answer: "Meningkatkan kepercayaan pengunjung dan mesin pencari (SEO), memvalidasi legalitas entitas pemilik situs, dan menyediakan segel keamanan dinamis (Trust Seal)."
        },
        {
            question: "Bagaimana mendapatkan layanan teknis melalui helpdesk?",
            answer:"Masuk ke member area / Client Area Dracoola, buka menu Tiket Bantuan (Support Ticket), lalu buat tiket baru dengan melampirkan detail kendala yang dialami."
        },
        {
            question:"Bagaimana cara lihat dan reply tiket pada helpdesk?",
            answer:"Login ke Client Area, masuk ke menu 'My Tickets', klik judul tiket yang ingin Anda lihat riwayatnya, lalu ketik balasan pada kolom reply yang tersedia."
        },
        {
            question:"Apa itu Daily Backup dan Weekly Backup?",
            answer:"Daily Backup adalah pencadangan data otomatis yang dilakukan setiap hari, sedangkan Weekly Backup dilakukan sekali seminggu sebagai lapisan arsip tambahan."
        },
        {
            question:"Server Indonesia dan Server Non-Indonesia lebih bagus mana?",
            answer:"Tergantung lokasi target audiens Anda. Jika sebagian besar pengunjung berasal dari Indonesia, server Indonesia (IIX) memberikan latency paling rendah dan akses tercepat."
        }
    ]}
        const filteredFAQs = faqlist.filter((item) =>
            item.question.toLowerCase().includes(searchQuery.toLowerCase())
    );
        return (
            <section className="faq-page-section">
                <div className="container">
                    <div className="faq-hero-wrapper">
                        <div className="faq-hero-left">
                            <h1 className="faq-main-title"> Frequently Asked Questions</h1>
                            <p className="faq-main-subtitle"> Temukan jawaban untuk pertanyaan seputar produk, pengiriman, dan pembayaran dibawah ini.

                            </p>
                            <div className="faq-search-box">
                                <input
                                    type="text"
                                    className="faq-search-input"
                                    placaeholder="Cari pertanyaan..."
                                    value={searchQuery}
                                    onchange={(e) => setSearchQuery(e.target.value)}/>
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
                                Hubungi tim customer kami melalui live chat, atau informasi kontak tersebut
                            </p>
                            <div className="faq-support-actions">
                                <a href="#livechat" className="faq-btn-chat">
                                <span>Live Chat Sekarang</span>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                                </svg>
                                </a>
                                <span className="faq=status-online">
                                    <span className="faq-status-dot"></span> Support Online
                                    </span>
                            </div>
                        </div>
                    </div>

                    <div className="faq-accordion-list">
                        {filteredFAQs.map((faq, index) => {
                            const isOpen= openIndex === index;
                            return(
                                <div className={`faq-accordion-item ${isOpen? 'open' : ''}`} key={index}>
                                    <button className="faq-question-btn" onClick={() => toggleFaq(index)}>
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
                                    {isOpen &&(
                                        <div className="faq-answer-containet">
                                            <div className="faq-answer-inner">
                                                {faq.answer}
                                        </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        )
    }