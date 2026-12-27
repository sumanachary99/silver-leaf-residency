import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import QuickContact from './components/QuickContact';
import ScrollToTop from './components/ScrollToTop';
import SeoHead from './components/SeoHead';
import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import ContactPage from './pages/ContactPage';

const BASENAME = import.meta.env.BASE_URL.replace(/\/$/, '');

export default function App() {
  return (
    <BrowserRouter basename={BASENAME}>
      <ScrollToTop />
      <SeoHead />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
      <QuickContact />
    </BrowserRouter>
  );
}
