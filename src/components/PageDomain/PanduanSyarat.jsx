import { useState, useRef, useEffect } from 'react';
export default function DomainGuide() {
    const [hoveredCard, setHoveredCard] = useState(null);
    const closeTimerRef = useRef(null);
    const cardBoxRef = useRef(null);

    useEffect(() => {
        if (!hoveredCard) return;
        const handleWindowScroll = () => setHoveredCard(null);
        const handleOutsideTouch = (e) => {
            if (
                cardBoxRef.current &&
                !cardBoxRef.current.contains(e.target) &&
                !e.target.closest('.terms-ext-btn')
            ) {
                setHoveredCard(null);
            }
        };
        window.addEventListener('scroll', handleWindowScroll, { passive: true });
        document.addEventListener('touchstart', handleOutsideTouch, { passive: true });
        document.addEventListener('mousedown', handleOutsideTouch);
        return () => {
            window.removeEventListener('scroll', handleWindowScroll);
            document.removeEventListener('touchstart', handleOutsideTouch);
            document.removeEventListener('mousedown', handleOutsideTouch);
        };
    }, [hoveredCard]);

    const steps = [
        'Nama domain harus sesuai dengan kriteria penamaan',
        'Nama Domain harus menghormati & tidak bertentangan dengan HaKI, IPR, Hak Paten/Merk',
        'Scan dokumen persyaratan ke dalam format .JPG',
        'Kirimkan scan dokumen ke alamat email sales1 @ dracoola.com',
        'Proses registrasi Domain .id berkisar antara 1-3 hari & jam kerja kantor pemerintahan',
        'Point nomor 5 di atas tidak termasuk hari libur dan hari besar Nasional',
    ];
    const extensions = [
        {
            name: '.co.id',
            desc: 'NIB/e-KTP/Passport/e-.id/identitas lain yang sah/Sertifikat Merk/Surat kuasa dari pemegang merk (bila pendaftaran terkait merk)'
        },
        {
            name: '.id',
            desc: 'Diperuntukan bagi orang, perseorang, baik warga negara indonesia, warga negara asing, maupun badan hukum. Apabila pendaftar adalah instansi penyelengara negara, maka pendaftaran nama domain mengikuti ketetapan menteri yang menbidangi komunikasi dan informatika.'
        },
        {
            name: '.my.id',
            desc: 'Diperuntukan bagi orang, perseorang, baik warga negara indonesia, warga negara asing, maupun badan hukum. Apabila pendaftar adalah instansi penyelengara negara, maka pendaftaran nama domain mengikuti ketetapan menteri yang menbidangi komunikasi dan informatika.'
        },
        {
            name: '.ac.id',
            desc: 'SK Pendirian lembaga dari kementerian/lembaga yang berwenang sesuai dengan peraturan perundangan. Surat keterangan rektor atau pimpinan lembaga, yang ditandatangani secara sah dan dijelaskan maksud untuk secara resmi mendaftarkan nama domain .ac.id tertentu.'
        },
        {
            name: '.sch.id',
            desc: 'Untuk sekolah resmi: surat keterangan kepala sekolah atau kepala lembaga, KTP/Passport. Untuk pendidikan non-formal yang diakui oleh SKPD: SK pendirian lembaga dari kementerian atau SKPD terkait, KTP/Passport.'
        },
        {
            name: '.web.id',
            desc: '-'
        },
        {
            name: '.net.id',
            desc: 'Dokumen persyaratan mengikuti ketentuan yang ditetapkan oleh registrasi khusus terkait.'
        },
        {
            name: '.or.id',
            desc: 'Akta notaris atau surat keterangan dari organisasi yang bersangkutan. KTP/Passport'
        },
        {
            name: '.biz.id',
            desc: 'Diperuntukan bagi orang, perseorang, baik warga negara indonesia, warga negara asing, maupun badan hukum. Apabila pendaftar adalah instansi penyelengara negara, maka pendaftaran nama domain mengikuti ketetapan menteri yang menbidangi komunikasi dan informatika.'
        },
        {
            name: '.go.id',
            desc: 'Diatur dalam peraturan menteri yang membidangi komunikasi dan informatika.'
        },
        {
            name: '.ponpes.id',
            desc: 'Surat keterangan pimpinan Pondok Pesantren atau Pimpinan Lembaga. KTP/Passport.'
        },
        {
            name: '.desa.id',
            desc: 'Diatur dalam peraturan menteri yang membidangi komunikasi dan informatika.'
        },
        {
            name: '.mil.id',
            desc: 'Diatur dalam peraturan panglima TNI.'
        },
        {
            name: '.ai.id',
            desc: 'Diperuntukkan untuk umum dan AI Entusiast.'
        },
        {
            name: '.kop.id',
            desc: 'Diperuntukkan khusus bagi entitas koperasi di indonesia.'
        },
    ];

    const buildCardPosition = (targetEl, item) => {
        const rect = targetEl.getBoundingClientRect();
        const vw = document.documentElement.clientWidth;
        const cardWidth = Math.min(360, vw - 24);
        const rawRight = vw - rect.right;
        const maxRight = Math.max(12, vw - cardWidth - 12);
        const right = Math.min(Math.max(12, rawRight), maxRight);
        const dropDown = rect.top < 260;

        return {
            item,
            dropDown,
            style: dropDown
                ? { top: `${rect.bottom + 12}px`, right: `${right}px` }
                : { bottom: `${window.innerHeight - rect.top + 12}px`, right: `${right}px` },
        };
    };

    const handleBtnMouseEnter = (e, item) => {
        if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
        setHoveredCard(buildCardPosition(e.currentTarget, item));
    };

    const handleBtnClick = (e, item) => {
        if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
        if (hoveredCard?.item.name === item.name) {
            setHoveredCard(null);
        } else {
            setHoveredCard(buildCardPosition(e.currentTarget, item));
        }
    };

    const scheduleClose = () => {
        closeTimerRef.current = setTimeout(() => {
            setHoveredCard(null);
        }, 80);
    };

    const cancelClose = () => {
        if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };

    return (
        <section className="guide-section">
            <div className="container">
                <div className="guide-grid">
                    <div className="guide-box">
                        <h3>Panduan Registrasi Domain</h3>
                        <ul className="guide-list-check">
                            {steps.map((step, index) => (
                                <li key={index}>
                                    <svg
                                        className="guide-check-icon"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                        />
                                    </svg>
                                    <span>{step}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="guide-box">
                        <h3>Syarat &amp; Ketentuan Tiap Ekstensi</h3>
                        <ul className="terms-ext-list" onScroll={() => setHoveredCard(null)}>
                            {extensions.map((item, index) => (
                                <li key={index} className="terms-ext-item">
                                    <span className="terms-ext-name">{item.name}</span>

                                    <div className="terms-card-wrapper">
                                        <button
                                            className={`terms-ext-btn${hoveredCard?.item.name === item.name ? ' active' : ''}`}
                                            type="button"
                                            onMouseEnter={(e) => handleBtnMouseEnter(e, item)}
                                            onMouseLeave={scheduleClose}
                                            onClick={(e) => handleBtnClick(e, item)}
                                        >
                                            Lihat Syarat
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>

                        {hoveredCard && (
                            <div
                                ref={cardBoxRef}
                                className={`terms-expandable-card is-visible ${hoveredCard.dropDown ? 'card-drop-down' : 'card-drop-up'}`}
                                style={{ position: 'fixed', ...hoveredCard.style }}
                                onMouseEnter={cancelClose}
                                onMouseLeave={scheduleClose}
                            >
                                <div className="terms-card-header">
                                    <span className="terms-card-tag">Persyaratan Dokumen</span>
                                    <h4 className="terms-card-title">{hoveredCard.item.name}</h4>
                                </div>
                                <p className="terms-card-desc">
                                    {hoveredCard.item.desc}
                                </p>
                                <div className="terms-card-extra"></div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
