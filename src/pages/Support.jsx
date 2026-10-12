import { useEffect } from 'react';
import MainLayout from '@/layouts/MainLayout';
import SupportHero from '@/components/PageSupport/SupportHero';
import SupportArticles from '@/components/PageSupport/SupportArticles';
import SupportVideos from '@/components/PageSupport/SupportVideos';
import SupportTech from '@/components/PageSupport/SupportTech';
import SupportFAQ from '@/components/PageSupport/SupportFAQ';
import '@/styles/SupportPage.css';

export default function Support() {
    useEffect(() => {
        document.title = 'Pusat Bantuan & Tutorial - Dracoola Multimedia';
    }, []);

    return (
        <MainLayout>
            <div className="main-content-bg">
                <SupportHero />
                <SupportArticles />
                <SupportVideos />
                <SupportTech />
                <SupportFAQ />
            </div>
        </MainLayout>
    );
}
