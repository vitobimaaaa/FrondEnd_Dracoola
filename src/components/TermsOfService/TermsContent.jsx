import { useEffect } from "react";
import MainLayout from '@/layouts/MainLayout';
import '@/styles/TermOfService.css';

export default function TermsContent() {
    useEffect(() => {
        document.title = 'Terms of Service - Dracoola Multimedia';
        window.scrollTo(0, 0);
    }, []);

    return (
        <MainLayout>
            <div className="main-content-bg">
                <section className="terms-section">
                    <div className="terms-container">
                        <div className="terms-header">
                            <h1 className="terms-title">Term Of Service </h1>
                            <p className="terms-subtitle">Dracoola Multimedia</p>
                    <div className="terms-card">
                        <h2 className="terms-card-heading">DRACOOLA TOS</h2>
                        <div className="terms-intro"></div>
                        <p>Kebijakan yang berikan Dracoola berlaku sebagai penyedia jasa layanan. 
                            Calon dan pelanggan Dracoola diwajibkan memahami dan menyetujui kebijakan ini?
                        </p>  
                        <p>Kebijakan ini kami buat sedikian rupa demi kepentingan bersama, 
                            juga demi kepentingan keamanandan keleluasaan pelanggan dalammenggunakan layanan Dracoola.
                        </p>
                        <p>Dracoola setuju untuk memberikan layanan kepada pelanggan yang telah menyetujui kebijakan ini.
                            Pengguna layanan pelanggan setuju dan menerima ketentuan layanan Dracoola.
                        </p>

                    <div className="terms-point">
                        <h3 className="terms-point-heading">1. Pengungkapan (Disclosure)</h3>
                        <p>Kebijakan penggunakan yang diterima (AUP) dibuat khusus agar layanan kami
                        tidak digunakan untuk kegiatan ilegal. Oleh karena itu, Pelanggan setuju bahwa
                        Dracoola dapat mengungkapkan setiap nama dan informasi Pelanggan, histori, penggunaan
                        akun dan lainnya kepada penegak hukum yang membuat permintaan tertulis tanpa
                        persetujuan lebih lanjut atau pemberitahuan kepada Pelanggan. Selain itu Dracoola
                        berhak menghentikan semua layanan Pelanggan. 
                        </p>
                    </div>

                    <div className="terms-point">
                        <h3 className="terms-point-title">2.Tarif Layanan / Pricing Services</h3>
                        <p>Pelanggan mengerti bahwa sifat dan tarif layanan telah diinformasikan kepada pelanggan.
                            Pelanggan mengerti bahwa Dracoola dapat mengubah biaya dari waktu ke waktu
                        </p>
                    </div>

                    <div className="terms-point">
                        <h3 className="terms-point-title">3. Pembayaran dan biaya / Fees policy</h3>
                        <p>Layanan kami aktifkan setelah hari menerima pembayaran dari pelanggan dan jumlah sesuai dengan biaya yang ditagihkan.
                            Layanan akan di nonaktifkan jika melewati 7 hari dari masa tenggat waktu. Jika pelanggan ingin membatalkan layanan,
                            silakan mengikuti prosedur pembatalan layanan yang tertulis pada halaman ini
                        </p>
                    </div>

                    <div className="terms-point">
                        <h3 className="terms-point-title">4. Pengembalian Dana / Refund Policy</h3>
                        <p>Kami memberikan jaminan uang kembali dengan 7 hari masa garansi untuk layanan dengan
                            masa waktu kontrak minimal 3 bulan dan jaminan uang kembali berlaku hanya untuk
                            layanan web hosting paket enterprise. Tidak ada jaminan uang kembali apabila
                            Pelanggan melanggar kebijakan penggunaan layanan (AUP).
                        </p>
                    </div>

                    <div className="terms-point">
                        <h3 className="terms-point-title">5. Kegagalan Pembayaran / Failed Payment</h3>
                        <p>Dracoola akan menonaktifkan akun atau menghapus layanan Pelanggan atas kegagalan
                        Pelanggan membayar biaya layanan yang melewati masa tenggat. Kami tidak membebankan
                        biaya untuk pengaktifan kembali hosting yang telah terminate namun untuk restore data
                        karena akun telah di terminate maka akan dikenakan biaya Rp.100.000.
                        </p>
                    </div>

                    <div className="terms-point">
                        <h3 className="terms-point-title">6. Pembatalan Layanan / Cancellation</h3>
                        <p>Semua permintaan pembatalan akun harus dibuat oleh Pelanggan melalui sistem billing
                         Dracoola yang telah tersedia.
                        </p>
                    </div>

                    <div className="terms-point">
                        <h3 className="terms-point-title">7. Pelanggaran / Violates</h3>
                        <p>Dracoola tidak wajib untuk melihat kegiatan setiap Pelanggan atau aktivitas pengguna
                        untuk menentukan apakah pelanggaran terhadap Kebijakan penggunaan yang diterima (AUP)
                        telah terjadi atau tidak.
                        </p>
                        <ul className="terms-point-list">
                            <li>
                                <strong>Pemberitahuan Pelanggan Pertama:</strong>
                                <span> Setiap pelanggan yang telah melanggar AUP akan diberikan peringatan melalui email. Hal ini Dracoola berhak melakukan penonaktifan layanan.</span>
                            </li>
                            <li>
                                <strong>Pemberitahuan Pelanggan Kedua:</strong>
                                <span> Pelanggan yang telah melanggar AUP kedua kalinya maka Dracoola akan melakukan penonaktifan Layanan tanpa pemberitahuan.</span>
                            </li>
                            <li>
                                <strong>Pemberitahuan Pelanggan Ketiga:</strong>
                                <span> Dracoola berhak untuk melakukan penonaktifan Layanan tanpa pemberitahuan apabila terdapat aktivitas yang mengganggu keseluruhan sistem dan memberikan notifikasi kepada Pelanggan setelahnya.</span>
                            </li>
                        </ul>
                    </div>

                    <div className="terms-point">
                        <h3 className="terms-point-title">8. Backup dan Data</h3>
                        <p>Kami memiliki sistem backup data untuk Layanan shared dan reseller hosting. Sistem
                        backup kami berjalan setiap hari dan setiap minggu dan menimpa backup data yang
                        sebelumnya dibuat. Layanan ini kami berikan sebagai rasa hormat kami terhadap
                        Pelanggan kami. Pelanggan setuju untuk bertanggung jawab penuh terhadap data yang telah
                        disimpan di server Dracoola. Dracoola tidak bertanggung jawab atas hilangnya data dan
                        backup Pelanggan dan Dracoola lepas dari semua tuntutan hukum. Kami sangat menyarankan
                        Pelanggan untuk selalu membuat cadangan data di komputer Pelanggan.
                        </p>
                    </div>

                    <div className="terms-point">
                        <h3 className="terms-point-title">9. Gangguan Layanan</h3>
                        <p>Pelanggan menyadari bahwa layanan yang disediakan bisa saja terganggu karena berbagai
                        alasan baik faktor internal ataupun eksternal. Oleh karena itu Pelanggan setuju bahwa
                        Dracoola tidak bertanggung jawab atas segala kerusakan ataupun kerugian yang timbul
                        akibat layanan apapun.
                        </p>
                    </div>

                    <div className="terms-point">
                        <h3 className="terms-point-title">10. Ganti Rugi dan Pelepasan Tuntutan</h3>
                        <p>Dracoola ingin menekankan bahwa dalam menyetujui kebijakan penggunaan layanan yang
                        diterima (AUP) dan Kebijakan layanan (TOS), Pelanggan membebaskan Dracoola untuk setiap
                        tindakan pelanggaran (AUP) dan (TOS) yang dilakukan Pelanggan dan mengakibatkan
                        kerugian Dracoola atau membawa klaim atas Dracoola oleh pihak ketiga. Ini berarti bahwa
                        jika Dracoola digugat karena Pelanggan atau aktifitas Pelanggan, Pelanggan akan membayar
                        biaya segala kerusakan dan kerugian yang didapatkan oleh Dracoola termasuk biaya pengacara.
                        </p>
                    </div>

                    <div className="terms-point">
                        <h3 className="terms-point-title">11. Layanan Managed</h3>
                        <p> Ruang lingkup dari layanan managed adalah troubleshoot jaringan, hardware dan software.
                         Kami dapat membantu menganalisa permasalahan teknis namun bukan berarti harus
                        bertanggung jawab penuh atau mengharuskan untuk membetulkan kesalahan atau
                        membuat/melakukan pemrograman dan sebagainya.
                        </p>
                    </div>

                    <div className="terms-point">
                        <h3 className="terms-point-title">12. Tanggung Jawab isi / Materi Data</h3>
                        <p>Pelanggan bertanggung jawab penuh atas isi/materi data yang tersimpan pada server
                         Dracoola, Dracoola tidak bertanggung jawab atas isi/materi data milik Pelanggan yang
                         tersimpan pada server Dracoola.
                        </p>
                    </div>
                    
                    <div className="terms-point">
                        <h3 className="terms-point-title">13. Perubahan Kebijakan</h3>
                        <p> Dracoola berhak mengubah kebijakan setiap saat tanpa memberitahu pelanggan
                        </p>
                    </div>
                </div>
                </div>
                </div>
                </section>
            </div>
        </MainLayout>
    );
}