import { useEffect } from 'react';
import MainLayout from '@/layouts/MainLayout';
import DomainHero from '@/components/PageDomain/DomainHero';
import DomainPromo from '@/components/PageDomain/Promo';
import DomainPricing from '@/components/PageDomain/Harga';
import WhyDracoola from '@/components/PageDomain/RegistrasiDomain';
import PremiumFeatures from '@/components/PageDomain/FiturPremium';
import DomainProtection from '@/components/PageDomain/PageProtection';
import DomainGuide from '@/components/PageDomain/PanduanSyarat';
import DomainFAQ from '@/components/PageDomain/DomainFAQ';
import '@/styles/DomainPage.css';

export default function Domain() {
    useEffect(() => {
        document.title = 'Domain Murah - Registrasi Domain Terpercaya | Dracoola';
    }, []);

    return (
        <MainLayout>
            <DomainHero />
            <div className="main-content-bg">
                <DomainPromo />
                <PremiumFeatures />
                <DomainPricing />
                <WhyDracoola />
                <DomainProtection />
                <DomainGuide />
                <DomainFAQ />
            </div>
        </MainLayout>
    );
}
