
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useCallback, useEffect, useState } from 'react';
import IntroLoader from './components/loaders/IntroLoader';
import PageTransition from './components/loaders/PageTransition';
import Header from './shared/Header';
import Footer from './shared/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Collections from './pages/Collections';
import About from './pages/About';
import Cart from './pages/Cart';
import Product from './pages/Product';
import Search from './pages/Search';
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
  return <BrowserRouter><CartProvider><RouteScroll /><PageTransition /><div inert={intro} data-intro={intro ? "true" : "false"}><Header />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/shop/:category" element={<Shop />} />
      <Route path="/collections" element={<Collections />} />
      <Route path="/collections/:category" element={<Collections />} />
      <Route path="/about" element={<About />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/products/:id" element={<Product />} />
      <Route path="/search" element={<Search />} />
      <Route path="*" element={<main className="page-shell"><h1>Page not found</h1><a href="/">Return home</a></main>} />
    </Routes><Footer /></div>{intro && <IntroLoader onComplete={finishIntro} />}</CartProvider></BrowserRouter>;
}
export default App;
