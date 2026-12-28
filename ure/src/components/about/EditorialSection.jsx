
import { Link } from 'react-router-dom';
export default function EditorialSection({ id, title, image, children, reverse }) {
  return <section id={id} className="scroll-mt-20 grid items-center md:grid-cols-2">
    <div className={`h-[65vh] min-h-80 overflow-hidden bg-[#E8DFCF] ${reverse ? 'md:order-2' : ''}`}>
      <img src={image} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
    </div>
    <div className="px-8 py-16 md:px-16">
      <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[#806338]">Urè</p>
      <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl">{title}</h2>
      <div className="my-6 h-px w-20 bg-[#B08D57]" />
      <div className="max-w-lg space-y-4 leading-relaxed">{children}</div>
      <Link className="mt-8 inline-block border-b border-current pb-1 text-sm" to={id === 'craft' ? '/about#story' : '/about#craft'}>{id === 'craft' ? 'Our story' : 'Our craft'}</Link>
    </div>
  </section>;
}
