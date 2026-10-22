import { useEffect } from 'react';
import MainLayout from '@/layouts/MainLayout';
import ContactHero from '@/components/ContactUs/ContactHero';
import ContactInfo from '@/components/ContactUs/ContactInfo';
import ContactMap from '@/components/ContactUs/ContactMap';
import '@/styles/ContactUs.css';

export default function ContactUs() {
    useEffect(() => {
        document.title = 'Contact Us - Dracoola Multimedia';
    }, []);

    return (
        <MainLayout>
            <div className="main-content-bg">
                <ContactHero />
                <ContactInfo />
                <ContactMap />
            </div>
        </MainLayout>
    );}