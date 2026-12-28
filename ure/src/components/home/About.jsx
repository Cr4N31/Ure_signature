import { Link } from "react-router-dom";
const panels = [
  { title: "Our craft", image: "/img/craft.jpg", href: "/about#craft" },
  { title: "Our story", image: "/img/story.jpg", href: "/about#story" },
];

function About() {
  return (
    <section data-dark className="text-[#0E0C0A]">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {panels.map((p) => (
          <Link
            key={p.title}
            to={p.href}
            className="group relative block h-[70vh] overflow-hidden bg-[#2a241c] md:h-screen"
          >
            <img
              src={p.image}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full group-hover:grayscale object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-[#6B4423]/30 mix-blend-multiply" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
            <span className="absolute inset-x-0 bottom-8 text-center font-['Cormorant_Garamond'] text-2xl text-white group-hover:underline">
              {p.title}
            </span>
          </Link>
        ))}
      </div>

      <div className="mx-auto max-w-2xl px-6 py-24 text-center text-sm leading-relaxed md:text-lg">
        <p>
          <span className="font-['Cormorant_Garamond']">Urè</span> is
          handcrafted pieces for everyday living, made in Abuja, Nigeria. Our
          shoes and accessories are shaped by hand and inspired by Igbo
          artistry. They're made for market runs, long workdays, Sunday visits
          and everything in between. Wear them often, and let them become part
          of your story.
        </p>
      </div>
    </section>
  );
}

export default About;
