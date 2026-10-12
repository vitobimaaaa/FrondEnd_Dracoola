import { useEffect } from 'react';
import MainLayout from '@/layouts/MainLayout';
import ResellerHero from '@/components/PageResellerHosting/ResellerHero';
import ResellerFeatures from '@/components/PageResellerHosting/ResellerFeatures';
import ResellerPlans from '@/components/PageResellerHosting/ResellerCards';
import ResellerComparisonTable from '@/components/PageResellerHosting/ResellerComparisonTable';
import ResellerTech from '@/components/PageResellerHosting/ResellerTech';
import ResellerFAQ from '@/components/PageResellerHosting/ResellerFAQ';
import '@/styles/ResellerHosting.css';

export default function ResellerHosting() {
    useEffect(() => {
        document.title = 'Reseller Hosting - Dracoola Multimedia';
    }, []);

    return (
        <MainLayout>
            <ResellerHero />
            <div className="main-content-bg">
                <ResellerFeatures />
                <ResellerPlans />
                <ResellerComparisonTable />
                <ResellerTech />
                <ResellerFAQ />
            </div>
        </MainLayout>
    );
}
