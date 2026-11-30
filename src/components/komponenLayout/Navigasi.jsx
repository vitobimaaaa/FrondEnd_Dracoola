import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        let ticking = false;
        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const isScrolled = window.scrollY > 30;
                    setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
                    ticking = false;
                });
                ticking = true;
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);

    const menuItems = [
        { label: 'Home', href: '/' },
        { label: 'Domain', href: '/domain' },
        { label: 'Web Hosting', href: '/web-hosting' },
        { label: 'Reseller Hosting', href: '/reseller-hosting' },
        { label: 'Support', href: '/support' },
    ];

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container navbar-inner">
                <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
                    <img src="/images/logo.png" alt="Dracoola Logo" className="navbar-logo-img" />
                </Link>

                <ul className={`navbar-menu ${menuOpen ? 'open' : ''}`}>
                    {menuItems.map((item, index) => (
                        <li key={index}>
                            <Link
                                to={item.href}
                                className={location.pathname === item.href ? 'active' : ''}
                                onClick={() => setMenuOpen(false)}
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="navbar-actions">
                    <Link to="/login" className="btn btn-outline btn-sm" onClick={() => setMenuOpen(false)}>
                        Login
                    </Link>
                    <button
                        className="mobile-toggle"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>
        </nav>
    );
}