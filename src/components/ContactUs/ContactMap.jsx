export default function ContactMap() {
    const googleMapsEmbedUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521874786989!2d106.82490007499706!3d-6.21819939378605!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e7e0a4dc3b%3A0x5c0d7a1f2b3c4d5e!2sDracoola%20Multimedia!5e0!3m2!1sid!2sid!4v1234567890';
    const googleMapsViewUrl = 'https://maps.google.com/?q=Dracoola+Multimedia+Duren+Tiga+Jakarta+Selatan';
    const googleMapsDirectUrl = 'https://www.google.com/maps/dir/?api=1&destination=Dracoola+Multimedia+Jakarta';

    return (
        <section className="contact-map-section">
            <div className="contact-map-wrapper">
                <iframe 
                    src={googleMapsEmbedUrl}
                    className="contact-map-iframe"
                    title="Lokasi Kantor Dracoola Multimedia"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                />

                <div className="contact-map-actions">
                    <a
                        href={googleMapsViewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-map btn-map-view"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                            <polyline points="15 3 21 3 21 9" />
                            <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                        Buka di Google Maps
                    </a>
                    <a 
                        href={googleMapsDirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-map btn-map-dir"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="3 11 22 2 13 21 11 13 3 11" />
                        </svg>
                        Dapatkan Arah
                    </a>
                </div>
            </div>
        </section>
    );
}