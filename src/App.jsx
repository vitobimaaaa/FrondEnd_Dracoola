import { Routes, Route, Navigate } from 'react-router-dom';
import ScrollToTop from '@/components/UI/ScrollToTop';
import Home from '@/pages/Home';
import Domain from '@/pages/Domain';
import WebHosting from '@/pages/WebHosting';
import ResellerHosting from '@/pages/ResellerHosting';
import Support from '@/pages/Support';
import Login from '@/pages/Auth/Login';
import Register from '@/pages/Auth/Register';
import TermsOfService from '@/components/TermsOfService/TermsContent';
import ContactUs from '@/pages/ContactUs';
import About from '@/pages/AboutUs';
import FAQ from '@/pages/FAQ';
import Blog from '@/pages/Blog';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/domain" element={<Domain />} />
      <Route path="/web-hosting" element={<WebHosting />} />
      <Route path="/reseller-hosting" element={<ResellerHosting />} />
      <Route path="/support" element={<Support />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/terms" element={<TermsOfService />} />
      <Route path="/terms-of-service" element={<TermsOfService />} />
      <Route path="/contact" element={<ContactUs />} />
      <Route path="/about" element={<About/>}/>
      <Route path="/about-us" element={<About/>}/>
      <Route path="/faq" element={<FAQ />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </>
  );
}