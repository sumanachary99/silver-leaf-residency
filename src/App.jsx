import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import MobileBar from './components/MobileBar';
import ScrollToTop from './components/ScrollToTop';
import SeoHead from './components/SeoHead';
import HomePage from './pages/HomePage';

// Home ships in the main bundle because it is where nearly everyone lands.
// The other pages load on demand.
const ExplorePage = lazy(() => import('./pages/ExplorePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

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
        <Suspense fallback={<div className="route-fallback" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <MobileBar />
    </BrowserRouter>
  );
}
