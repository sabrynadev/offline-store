import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider } from './store';
import { Header, Footer, Panels } from './ui/Layout';
import { MotionRoot } from './ui/Motion';
import Intro from './ui/Intro';
import Home from './pages/Home';
import { findProduct } from './data/products';

const Shop = lazy(() => import('./pages/Shop'));
const Product = lazy(() => import('./pages/Product'));
const Favorites = lazy(() => import('./pages/Favorites'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Drops = lazy(() => import('./pages/Editorial').then((page) => ({ default: page.Drops })));
const Lookbook = lazy(() => import('./pages/Editorial').then((page) => ({ default: page.Lookbook })));
const Manifesto = lazy(() => import('./pages/Editorial').then((page) => ({ default: page.Manifesto })));
const Missing = lazy(() => import('./pages/Editorial').then((page) => ({ default: page.Missing })));
const labels: Record<string, string> = { shop: 'The Shop', drops: 'Drop 001 — No Signal', lookbook: 'Lookbook', manifesto: 'Manifesto', favoritos: 'Favoritos', checkout: 'Checkout demonstrativo' };

function PageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const [, route, slug] = pathname.split('/');
    const title = route === 'produto' ? findProduct(slug)?.name : labels[route];
    document.title = title ? title + ' — OFFLINE®' : 'OFFLINE® — Disconnect to Exist.';
  }, [pathname]);
  return null;
}
export default function App() {
  const { pathname } = useLocation();
  return <StoreProvider>
    <PageMeta /><MotionRoot /><Intro />
    <a href="#main" className="skip-link">Ir para o conteúdo</a>
    <Header />
    <main id="main" tabIndex={-1}>
      <Suspense fallback={<p className="route-loading" role="status">Carregando…</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/drops" element={<Drops />} />
          <Route path="/lookbook" element={<Lookbook />} />
          <Route path="/manifesto" element={<Manifesto />} />
          <Route path="/produto/:slug" element={<Product key={pathname} />} />
          <Route path="/favoritos" element={<Favorites />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<Missing />} />
        </Routes>
      </Suspense>
    </main>
    <Footer /><Panels />
  </StoreProvider>;
}
