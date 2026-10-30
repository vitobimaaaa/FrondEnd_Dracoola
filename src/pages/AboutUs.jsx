import { useEffect } from 'react';
import MainLayout from '@/layouts/MainLayout';
import AboutHero from '@/components/AboutUs/AboutHero';
import AboutJourney from '@/components/AboutUs/AboutJourney';
import AboutVisiMisi from '@/components/AboutUs/AboutVisiMisi';
import AboutCTA from '@/components/AboutUs/AboutCTA';
import '@/styles/AboutUs.css';

export default function About() {
    useEffect(() => {
        document.title = 'About Us - Dracoola Multimedia';
    }, []);

    return (
        <MainLayout>
            <div className="main-content-bg">
                <AboutHero />
                <AboutJourney />
                <AboutVisiMisi />
                <AboutCTA />
            </div>
        </MainLayout>
    );
}
