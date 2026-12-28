import { useEffect, useRef } from "react";
import photos from "virtual:gallery-images";

const SPEED = 40;
const copies = photos.length ? Math.ceil(5 / photos.length) + 1 : 0;

function Carousel() {
  const track = useRef(null);
  const lastX = useRef(0);
  const paused = useRef(false);
  const timer = useRef(null);

  useEffect(() => {
    const el = track.current;
    if (!el || !photos.length) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    let before = 0;
    let position = 0;
    let loop = 0;

    const measure = () => {
      loop = el.children[photos.length].offsetLeft - el.children[0].offsetLeft;
    };
    const tick = (now) => {
      frame = 0;
      if (!visible || motion.matches || document.hidden) return;
      const seconds = before ? Math.min((now - before) / 1000, 0.05) : 0;
      before = now;
      if (paused.current) {
        position = el.scrollLeft;
      } else if (loop > 0) {
        position = (position + SPEED * seconds) % loop;
        el.scrollLeft = position;
      }
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      before = 0;
      position = el.scrollLeft;
      if (visible && !motion.matches && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const resize = new ResizeObserver(measure);
    measure();
    observer.observe(el);
    resize.observe(el);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      resize.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      cancelAnimationFrame(frame);
      clearTimeout(timer.current);
    };
  }, []);

  const pause = () => {
    clearTimeout(timer.current);
    paused.current = true;
  };
  const resume = (delay = 0) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { paused.current = false; }, delay);
  };
  const start = (e) => {
    if (e.pointerType !== "mouse") return;
    lastX.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const drag = (e) => {
    if (e.pointerType !== "mouse" || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    e.currentTarget.scrollLeft -= e.clientX - lastX.current;
    lastX.current = e.clientX;
  };

  if (!photos.length) return null;
  return (
    <section className="py-16" aria-label="urè gallery">
      <ul ref={track} tabIndex={0} onPointerDown={start} onPointerMove={drag}
        onMouseEnter={pause} onMouseLeave={() => resume()}
        onFocus={pause} onBlur={() => resume()}
        onTouchStart={pause} onTouchEnd={() => resume(2000)} onTouchCancel={() => resume(2000)}
        className="relative flex cursor-grab select-none gap-px overflow-x-auto active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {Array.from({ length: copies }, () => photos).flat().map((src, i) => (
          <li key={i} aria-hidden={i >= photos.length}
            className="aspect-[4/5] w-[75%] shrink-0 bg-[#E8DFCF] sm:w-[40%] lg:w-[22.7%]">
            <img src={src} alt={i < photos.length ? `urè gallery photo ${i + 1}` : ""}
              loading="lazy" decoding="async" draggable={false} className="h-full w-full object-cover grayscale" />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Carousel;
