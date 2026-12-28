import { useEffect, useRef, useState } from "react";

const STEP = 420; // height of each wave

// Waves down one side, with a small curl at each turn.
function trail(start, hero, height, near, far, inward) {
  let d = start;
  let curls = "";
  for (let y = hero + STEP * 2, i = 0; y < height + STEP; y += STEP, i++) {
    const x = i % 2 ? near : far;
    d += ` S${x} ${y - 180} ${x} ${y}`;
    curls += `M${x} ${y}c${50 * inward} -10 ${55 * inward} 40 ${25 * inward} 45s${-30 * inward} -25 ${-5 * inward} -22`;
  }
  return { d, curls };
}

function UliVine() {
  const ref = useRef(null);
  const [size, setSize] = useState(null);

  // Measure the wrapper so the lines start where the hero's lines end.
  useEffect(() => {
    const wrap = ref.current.parentElement;
    const mobile = window.matchMedia("(max-width: 767px)");
    const measure = () => {
      if (mobile.matches) {
        setSize(null);
        return;
      }
      setSize({
        w: wrap.clientWidth,
        h: wrap.clientHeight,
        hero: wrap.querySelector("section").offsetHeight,
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(wrap);
    mobile.addEventListener("change", measure);
    measure();
    return () => {
      observer.disconnect();
      mobile.removeEventListener("change", measure);
    };
  }, []);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previous = -1;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const { top, height } = el.getBoundingClientRect();
      const hidden = Math.round(Math.min(Math.max(height - (window.innerHeight * 0.85 - top), 0), height));
      if (hidden !== previous) {
        el.style.clipPath = `inset(0 0 ${hidden}px 0)`;
        previous = hidden;
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const sync = () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      frame = 0;
      previous = -1;
      if (mobile.matches || still.matches) {
        if (ref.current) ref.current.style.clipPath = "none";
        return;
      }
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      schedule();
    };
    sync();
    mobile.addEventListener("change", sync);
    still.addEventListener("change", sync);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      mobile.removeEventListener("change", sync);
      still.removeEventListener("change", sync);
      cancelAnimationFrame(frame);
    };
  }, [size]);

  let left, right;
  if (size) {
    const { w, h, hero } = size;
    const s = Math.min(w * 0.3, 360) / 360; // same scale as the corner art
    const lx = 210 * s;
    const rx = w - 240 * s;
    left = trail(
      `M${lx} ${hero}C${lx + 80 * s} ${hero + 60 * s} 140 ${hero + 240} 30 ${hero + STEP}`,
      hero,
      h,
      30,
      90,
      1,
    );
    right = trail(
      `M${rx} ${hero}C${rx - 8 * s} ${hero + 80 * s} ${w - 30} ${hero + 220} ${w - 30} ${hero + STEP}`,
      hero,
      h,
      w - 30,
      w - 90,
      -1,
    );
  }

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden text-[#0E0C0A] md:block"
    >
      {size && (
        <svg
          width={size.w}
          height={size.h}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
        >
          <path strokeWidth="3" d={left.d} />
          <path strokeWidth="1.5" d={left.curls} />
          <path strokeWidth="1.5" d={right.d} />
          <path strokeWidth="1.5" d={right.curls} />
        </svg>
      )}
    </div>
  );
}

export default UliVine;
