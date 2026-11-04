import { useEffect } from 'react';
import MainLayout from '@/layouts/MainLayout';
import FAQSection from '@/components/FAQ/FAQSection';

export default function FAQ() {
    useEffect(() => {
        document.title = 'FAQ - Dracoola Multimedia';
    }, []);
    return (
        <MainLayout>
            <div className="main-content-bg">
                <FAQSection />
            </div>
        </MainLayout>
    );
}