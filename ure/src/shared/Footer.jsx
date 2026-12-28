import { createElement } from 'react';
import { FiInstagram, FiFacebook } from "react-icons/fi";

const columns = [
  {
    title: "Shop",
    links: [
      ["Shoes", "/shop/shoes"],
      ["Accessories", "/shop/accessories"],
      ["Men", "/shop/men"],
      ["Women", "/shop/women"],
    ],
  },
  {
    title: "Help",
    links: [
      ["Contact", "/contact"],
      ["FAQ", "/faq"],
      ["Returns", "/returns"],
      ["Accessibility", "/accessibility"],
      ["Account", "/account"],
    ],
  },
  {
    title: "About",
    links: [
      ["Our story", "/about#story"],
      ["Our craft", "/about#craft"],
    ],
  },
  {
    title: "Info",
    links: [
      ["Terms of service", "/terms"],
      ["Refund policy", "/refunds"],
      ["Privacy policy", "/privacy"],
    ],
  },
];

// Add her real profile links.
const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/uresignature?knvt=dWJrOTR2NjZjanFr",
    Icon: FiInstagram,
  },
];

function Footer() {
  return (
    <footer
      data-dark
      className="bg-[#0E0C0A] px-6 pb-8 pt-20 text-[#F5F0E6] md:px-20"
    >
      <p className="text-center font-['Cormorant_Garamond'] text-7xl tracking-[0.18em] text-[#B08D57] md:text-9xl">
        URÈ
      </p>

      <div className="mt-16 grid grid-cols-2 gap-10 text-xs sm:grid-cols-3 md:flex md:justify-end md:gap-14">
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h3 className="font-bold">{c.title}</h3>
            <ul className="mt-3 space-y-2">
              {c.links.map(([name, href]) => (
                <li key={name}>
                  <a href={href} className="hover:text-[#B08D57]">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <h3 className="font-bold">Social</h3>
          <ul className="mt-3 space-y-3">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  className="hover:text-[#B08D57]"
                >
                  {createElement(Icon, { "aria-hidden": true, size: 16 })}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-12 text-xs">
        © {new Date().getFullYear()} urè. Abuja, Nigeria.
      </p>
    </footer>
  );
}

export default Footer;
