import { useEffect } from 'react';
import MainLayout from '@/layouts/MainLayout';
import HeroSection from '@/components/PageHome/DeskripsiHome';
import DomainSearch from '@/components/PageHome/SearchDomain';
import HostingPlans from '@/components/PageHome/HostingPlans';
import TechFeatures from '@/components/PageHome/FiturTeknologi';
import ArticlesSection from '@/components/PageHome/Artikel';
import { hostingPlans, articlesData } from '@/data/homeData';
import '@/styles/HomePage.css';

export default function Home({ plans = hostingPlans, articles = articlesData }) {
    useEffect(() => {
        document.title = 'Home - Hosting & Domain Terpercaya | Dracoola';
    }, []);

    return (
        <MainLayout>
            <HeroSection />
            <div className="main-content-bg">
                <DomainSearch />
                <HostingPlans plans={plans} />
                <TechFeatures />
                <ArticlesSection articles={articles} />
            </div>
        </MainLayout>
    );
}
