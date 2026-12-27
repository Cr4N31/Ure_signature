
import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import VineArt from './VineArt';

export default function PageTransition() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState('');
  const busy = useRef(false);
  const timers = useRef([]);
  const go = useCallback((destination) => {
    if (busy.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      navigate(destination);
      return;
    }
    busy.current = true;
    setPhase('cover');
    timers.current.push(window.setTimeout(() => {
      navigate(destination);
      setPhase('hold');
      timers.current.push(window.setTimeout(() => {
        setPhase('open');
        timers.current.push(window.setTimeout(() => {
          setPhase('');
          busy.current = false;
        }, 850));
      }, 150));
    }, 850));
  }, [navigate]);

  useEffect(() => {
    function intercept(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.('a[href]');
      if (!link || link.target || link.hasAttribute('download')) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || !['http:', 'https:'].includes(url.protocol)) return;
      const destination = url.pathname + url.search + url.hash;
      if (destination === window.location.pathname + window.location.search + window.location.hash) return;
      event.preventDefault();
      event.stopPropagation();
      go(destination);
    }
    window.addEventListener('click', intercept, true);
    return () => window.removeEventListener('click', intercept, true);
  }, [go]);
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  useEffect(() => {
    if (!phase) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [phase]);

  if (!phase) return null;
  return <div className={`page-transition transition-${phase}`} aria-hidden="true">
    <div className="transition-paint" />
    {['left', 'right'].map(side =>
      <VineArt key={side} className={`transition-vine transition-vine-${side}`} />)}
  </div>;
}
