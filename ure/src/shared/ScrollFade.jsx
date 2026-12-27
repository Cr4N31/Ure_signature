import { useEffect, useRef } from "react";

// Fades the background from brass to ivory as the second child scrolls in.
function ScrollFade({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const update = () => {
      const next = ref.current?.children[1];
      if (!next) return;
      const raw = 1 - next.getBoundingClientRect().top / window.innerHeight;
      const progress = Math.min(Math.max(raw, 0), 1);
      ref.current.style.backgroundColor = `color-mix(in srgb, #F5F0E6 ${progress * 100}%, #B08D57)`;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={ref} className="relative isolate bg-[#B08D57]">
      {children}
    </div>
  );
}

export default ScrollFade;
