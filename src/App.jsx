import { Suspense, lazy, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import { Spinner } from './components/ui/common.jsx';
import ContentPage from './pages/ContentPage.jsx';
import { PAGE_TITLES } from './data/pages.js';

const Home = lazy(() => import('./pages/Home.jsx'));
const Sciences = lazy(() => import('./pages/Sciences.jsx'));
const Resources = lazy(() => import('./pages/Resources.jsx'));
const Resell = lazy(() => import('./pages/Resell.jsx'));
const Partners = lazy(() => import('./pages/Partners.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

const TITLES = {
  '/': 'AGROSPACE® | Integrated Life Sciences Architecture',
  '/sciences': '108 Integrated Life Sciences | AGROSPACE®',
  '/resources': '54 Resource Categories & Ecosystem Partners | AGROSPACE®',
  '/resell': '12 Resell Categories & Ecosystem Portals | AGROSPACE®',
  '/partners': 'Ecosystem Partners | AGROSPACE®',
  ...PAGE_TITLES,
};

function DocumentTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = TITLES[pathname] || 'Page not found | AGROSPACE®';
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <DocumentTitle />
      <Suspense fallback={<Spinner label="Loading" />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="sciences" element={<Sciences />} />
            <Route path="resources" element={<Resources />} />
            <Route path="resell" element={<Resell />} />
            <Route path="partners" element={<Partners />} />
            <Route path="about" element={<ContentPage slug="about" />} />
            <Route path="services" element={<ContentPage slug="services" />} />
            <Route path="community" element={<ContentPage slug="community" />} />
            <Route path="events" element={<ContentPage slug="events" />} />
            <Route path="knowledge" element={<ContentPage slug="knowledge" />} />
            <Route path="academy" element={<ContentPage slug="academy" />} />
            <Route path="contact" element={<ContentPage slug="contact" />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}
