import { Link } from "react-router-dom";
const corners = [
  { at: "left-0 top-0", art: "curl" },
  { at: "right-0 bottom-0 rotate-180", art: "curl" },
  { at: "right-0 top-0", art: "leaf" },
  { at: "left-0 bottom-0 rotate-180", art: "leaf" },
];

const motion = `
@media (prefers-reduced-motion: no-preference) {
  .uli-line {
    stroke-dasharray: 1 2;
    animation: uli-draw 2.4s ease-out both;
  }
  .uli-dot { animation: uli-fade 0.8s ease-out 1.8s both; }
  .uli-curl { animation: uli-sway 7s ease-in-out 2.4s infinite alternate; transform-origin: 0px 210px; }
  .uli-leaf { animation: uli-sway 9s ease-in-out 2.4s infinite alternate; transform-origin: 360px 60px; }
}
@keyframes uli-draw { from { stroke-dashoffset: 1.01; } to { stroke-dashoffset: 0; } }
@keyframes uli-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes uli-sway { to { transform: rotate(3deg) scale(1.03); } }
.rotate-180 g { animation: none; }
`;

function Line({ d, width }) {
  return <path className="uli-line" pathLength="1" strokeWidth={width} d={d} />;
}

function Uli({ art, className }) {
  return (
    <svg
      viewBox="0 0 360 300"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      className={`pointer-events-none absolute w-[min(30vw,360px)] overflow-visible ${className}`}
    >
      {art === "curl" ? (
        <g className="uli-curl">
          <Line
            width="5"
            d="M0 210C90 200 70 90 160 78s110 70 62 100-82-22-44-48 62 8 38 22"
          />
          <Line
            width="1.5"
            d="M0 250C130 236 90 130 180 116M240 0c-6 60 30 92 100 66"
          />
          <circle
            className="uli-dot"
            cx="262"
            cy="108"
            r="6"
            fill="currentColor"
          />
          <circle
            className="uli-dot"
            cx="286"
            cy="120"
            r="4"
            fill="currentColor"
          />
        </g>
      ) : (
        <g className="uli-leaf">
          <Line width="3" d="M360 60C300 50 290 130 230 110S190 30 150 0" />
          <Line width="1.5" d="M360 100c-70-6-60 90-130 62" />
          <path
            className="uli-dot"
            fill="currentColor"
            d="M300 150q24 30 0 60q-24-30 0-60z"
          />
        </g>
      )}
    </svg>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center gap-10 overflow-hidden px-6 py-44 text-center text-[#0E0C0A]">
      <style>{motion}</style>

      {corners.map((c) => (
        <Uli key={c.at} art={c.art} className={c.at} />
      ))}

      <h1 className="hero-reveal relative max-w-4xl font-['Cormorant_Garamond'] text-[clamp(2.625rem,7vw,6rem)] font-semibold leading-[1.15] tracking-[-0.06em]">
        Handcrafted pieces for everyday living.
      </h1>

      <Link
        to="/shop"
        className="hero-reveal hero-reveal-button relative inline-flex min-h-[52px] items-center bg-[#0E0C0A] px-8 text-[#B08D57] hover:bg-transparent border border-black hover:text-black duration-150 transition-all"
      >
        Shop the collection
      </Link>
    </section>
  );
}

export default Hero;
