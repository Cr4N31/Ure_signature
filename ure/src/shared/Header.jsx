import { useCart } from "./CartContext";
import { Link } from 'react-router-dom';
import { createElement, useEffect, useState } from "react";
import {
  FiSearch,
  FiShoppingBag,
  FiMenu,
  FiX,
  FiChevronDown,
} from "react-icons/fi";

// Every item with links becomes a dropdown.
const menus = [
  {
    name: "Shop",
    links: [
      { name: "Men", href: "/shop/men" },
      { name: "Women", href: "/shop/women" },
    ],
  },
  {
    name: "Collections",
    links: ["Leather", "Denim", "Slides", "Palms", "Slippers"].map((name) => ({
      name,
      href: `/collections/${name.toLowerCase()}`,
    })),
  },
];

const actions = [
  { label: "Search", href: "/search", Icon: FiSearch },
  { label: "Cart", href: "/cart", Icon: FiShoppingBag },
];

function Dropdown({ name, links }) {
  const [open, setOpen] = useState(false);

  return (
    <li
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      onBlur={(e) =>
        !e.currentTarget.contains(e.relatedTarget) && setOpen(false)
      }
    >
      <button
        type="button"
        aria-expanded={open}
        className="flex items-center gap-1 hover:underline"
        onClick={(e) => setOpen(e.detail === 0 ? !open : true)}
      >
        {name}
        <FiChevronDown
          aria-hidden="true"
          className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="absolute left-0 top-full pt-3">
          <ul className="w-36 bg-white/10 py-2 backdrop-blur-md">
            {links.map((l) => (
              <li key={l.href}>
                <Link to={l.href} className="block px-4 py-2 hover:underline">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}

function Header() {
  const { items } = useCart();
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const [onDark, setOnDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Turn white while a section marked data-dark sits behind the header.
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      setOnDark([...document.querySelectorAll("[data-dark]")].some((el) => {
        const { top, bottom } = el.getBoundingClientRect();
        return top <= 40 && bottom >= 40;
      }));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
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

  // While the side menu is open: lock scrolling, close on Escape or desktop width.
  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    const close = () => setMenuOpen(false);
    const onKey = (e) => e.key === "Escape" && close();

    document.body.style.overflow = "hidden";
    document.getElementById("menu-close")?.focus();
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
      document.getElementById("menu-open")?.focus();
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 grid grid-cols-[1fr_auto_1fr] items-center px-4 py-4 transition-colors duration-300 md:px-6 ${
        onDark ? "text-white" : "text-[#0E0C0A]"
      }`}
    >
      <div className="justify-self-start">
        <button
          id="menu-open"
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          className="p-2 md:hidden"
        >
          <FiMenu aria-hidden="true" size={22} strokeWidth={1.5} />
        </button>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-6 text-sm">
            {menus.map((m) => (
              <Dropdown key={m.name} {...m} />
            ))}
            <li>
              <Link to="/about" className="hover:underline">
                About
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <Link
        to="/"
        className="font-['Cormorant_Garamond'] text-3xl font-normal uppercase tracking-[0.18em]"
      >
        urè
      </Link>

      <div className="flex justify-self-end md:gap-5">
        {actions.map(({ label, href, Icon }) => (
          <Link key={href} to={href} aria-label={label} className="flex items-center gap-1 p-1.5 md:p-2">
            {createElement(Icon, { "aria-hidden": true, size: 20, strokeWidth: 1.5 })}
            {label === "Cart" && <span aria-hidden="true" className="text-xs">({cartCount})</span>}
          </Link>
        ))}
      </div>

      {/* Dimmed backdrop */}
      <div
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 h-dvh bg-black/50 transition-opacity duration-300 md:hidden ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Side menu */}
      <nav
        aria-label="Mobile"
        className={`fixed left-0 top-0 h-dvh w-72 max-w-[80%] overflow-y-auto bg-[#0E0C0A] px-6 py-5 text-white transition-all duration-300 md:hidden ${
          menuOpen ? "visible translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        <button
          id="menu-close"
          type="button"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
          className="-ml-2 p-2"
        >
          <FiX aria-hidden="true" size={22} strokeWidth={1.5} />
        </button>

        <div className="mt-8">
          {menus.map((m) => (
            <div key={m.name} className="mb-4">
              <p className="text-lg">{m.name}</p>
              <ul className="ml-4 mt-1">
                {m.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      to={l.href}
                      onClick={() => setMenuOpen(false)}
                      className="block py-2 hover:text-[#B08D57]"
                    >
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <Link to="/about" onClick={() => setMenuOpen(false)} className="block py-3 text-lg hover:text-[#B08D57]">
            About
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Header;
