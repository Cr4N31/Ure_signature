
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import IntroLoader from './components/loaders/IntroLoader';
import PageTransition from './components/loaders/PageTransition';
import Header from './shared/Header';
import Footer from './shared/Footer';
import Home from './pages/Home';
const Shop = lazy(() => import('./pages/Shop'));
const Collections = lazy(() => import('./pages/Collections'));
const About = lazy(() => import('./pages/About'));
const Cart = lazy(() => import('./pages/Cart'));
const Product = lazy(() => import('./pages/Product'));
const Search = lazy(() => import('./pages/Search'));
const Checkout = lazy(() => import('./pages/Checkout'));
const OrderConfirmation = lazy(() => import('./pages/OrderConfirmation'));
import { CartProvider } from './shared/CartContext';

function RouteScroll() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    } else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}
function App() {
  const [intro, setIntro] = useState(() => {
    try { return !localStorage.getItem('ure-intro-seen') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
    catch { return false; }
  });
  const finishIntro = useCallback(() => {
    try { localStorage.setItem('ure-intro-seen', '1'); } catch { /* storage unavailable */ }
    setIntro(false);
  }, []);
  useEffect(() => {
    if (!intro) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [intro]);
  return <BrowserRouter><CartProvider><PageTransition /><div inert={intro} data-intro={intro ? "true" : "false"}><Header />
    <Suspense fallback={<main className="page-shell" aria-busy="true" aria-label="Loading page" />}><RouteScroll /><Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/shop/:category" element={<Shop />} />
      <Route path="/collections" element={<Collections />} />
      <Route path="/collections/:category" element={<Collections />} />
      <Route path="/about" element={<About />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/order-confirmation" element={<OrderConfirmation />} />
      <Route path="/products/:id" element={<Product />} />
      <Route path="/search" element={<Search />} />
      <Route path="*" element={<main className="page-shell"><h1>Page not found</h1><a href="/">Return home</a></main>} />
    </Routes></Suspense><Footer /></div>{intro && <IntroLoader onComplete={finishIntro} />}</CartProvider></BrowserRouter>;
}
export default App;
