import { useEffect, useRef } from "react";

// Put photos in /public/gallery.
const photos = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/gallery/${n}.jpg`);
const SPEED = 40; // pixels per second

function Carousel() {
  const track = useRef(null);
  const lastX = useRef(0);
  const paused = useRef(false);
  const timer = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = track.current;
    let position = el.scrollLeft;
    let before = performance.now();
    let frame;

    const tick = (now) => {
      const seconds = Math.min((now - before) / 1000, 0.05);
      before = now;

      // Width of one full set of photos.
      const loop =
        el.children[photos.length].offsetLeft - el.children[0].offsetLeft;

      if (paused.current) {
        position = el.scrollLeft; // follow the visitor's swipe or drag
      } else {
        position = (position + SPEED * seconds) % loop;
        el.scrollLeft = position;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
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
    timer.current = setTimeout(() => (paused.current = false), delay);
  };

  // Mouse dragging. Touch screens swipe natively.
  const start = (e) => {
    if (e.pointerType !== "mouse") return;
    lastX.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const drag = (e) => {
    if (
      e.pointerType !== "mouse" ||
      !e.currentTarget.hasPointerCapture(e.pointerId)
    )
      return;
    e.currentTarget.scrollLeft -= e.clientX - lastX.current;
    lastX.current = e.clientX;
  };

  return (
    <section className="py-16" aria-label="urè gallery">
      <ul
        ref={track}
        tabIndex={0}
        onPointerDown={start}
        onPointerMove={drag}
        onMouseEnter={pause}
        onMouseLeave={() => resume()}
        onFocus={pause}
        onBlur={() => resume()}
        onTouchStart={pause}
        onTouchEnd={() => resume(2000)}
        onTouchCancel={() => resume(2000)}
        className="relative flex cursor-grab select-none gap-px overflow-x-auto active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {/* The photos appear twice so the loop has no visible jump. */}
        {[...photos, ...photos].map((src, i) => (
          <li
            key={i}
            aria-hidden={i >= photos.length}
            className="aspect-[4/5] w-[75%] shrink-0 bg-[#E8DFCF] sm:w-[40%] lg:w-[22.7%]"
          >
            <img
              src={src}
              alt={`urè gallery photo ${(i % photos.length) + 1}`}
              draggable={false}
              className="h-full w-full object-cover"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Carousel;
