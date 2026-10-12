import { useEffect } from 'react';
import MainLayout from '@/layouts/MainLayout';
import HostingHero from '@/components/PageWebHosting/HostingHero';
import HostingPlans from '@/components/PageWebHosting/HostingPlans';
import HostingFAQ from '@/components/PageWebHosting/HostingFAQ';
import '@/styles/WebHosting.css';

export default function WebHosting() {
    useEffect(() => {
        document.title = 'Web Hosting - Dracoola Multimedia';
    }, []);

    return (
        <MainLayout>
            <HostingHero />
            <div className="main-content-bg">
                <HostingPlans />
                <HostingFAQ />
            </div>
        </MainLayout>
    );
}
