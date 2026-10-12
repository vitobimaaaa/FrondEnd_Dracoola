import { useLocation } from 'react-router-dom';
import Navbar from '@/components/komponenLayout/Navigasi';
import Footer from '@/components/komponenLayout/Footer';
import PageTransition from '@/components/komponenLayout/PageTransition';

export default function MainLayout({ children }) {
    const location = useLocation();

    return (
        <div className="app-wrapper">
            <Navbar />
            <main>
                <PageTransition pageKey={location.pathname}>{children}</PageTransition>
            </main>
            <Footer />
        </div>
    );
}
