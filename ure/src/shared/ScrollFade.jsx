import { useEffect, useRef } from "react";

function ScrollFade({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    const next = element?.children[1];
    if (!next) return;
    let frame = 0;
    let previous = -1;
    const update = () => {
      frame = 0;
      const progress = Math.round(Math.min(Math.max(1 - next.getBoundingClientRect().top / window.innerHeight, 0), 1) * 100);
      if (progress !== previous) {
        element.style.backgroundColor = `color-mix(in srgb, #F5F0E6 ${progress}%, #B08D57)`;
        previous = progress;
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} className="relative isolate bg-[#B08D57]">{children}</div>;
}

export default ScrollFade;
