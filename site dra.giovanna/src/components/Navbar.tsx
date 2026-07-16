import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Início',         href: '#hero' },
  { label: 'Sobre',          href: '#sobre' },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'A Clínica',      href: '#clinica' },
  { label: 'Maloclusões',    href: '#maloclusoes' },
  { label: 'Contato',        href: '#contato' },
];

const WA_LINK = 'https://wa.me/5514998542449?text=Ol%C3%A1%2C%20Dra.%20Giovanna!%20%F0%9F%98%8A%20Encontrei%20o%20site%20da%20cl%C3%ADnica%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20odontol%C3%B3gica%20para%20meu%20filho(a).%20Poderia%20me%20ajudar%20com%20os%20hor%C3%A1rios%20dispon%C3%ADveis%3F%20%F0%9F%A6%B7%E2%9C%A8';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleLink = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-soft border-b border-neutral-100'
          : 'bg-transparent'
      }`}
    >
      <div className="container-max px-4 md:px-8 lg:px-16">
        <div className="flex items-center justify-between h-18 md:h-20">
          {/* Logo */}
          <button onClick={() => handleLink('#hero')} className="flex items-center gap-3 group">
            <img
              src="/assets/images/logo_da_clinica copy.jpeg"
              alt="Giovanna Demarquis Odontopediatria"
              className="h-10 md:h-12 w-auto object-contain"
            />
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <button
                key={link.href}
                onClick={() => handleLink(link.href)}
                className={`text-sm font-medium tracking-wide transition-colors duration-200
                  ${scrolled ? 'text-neutral-600 hover:text-brand-blue' : 'text-neutral-700 hover:text-brand-blue'}`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 bg-brand-green text-white text-sm font-semibold
                         px-5 py-2.5 rounded-full shadow-soft
                         transition-all duration-300 hover:bg-brand-blue hover:shadow-medium"
            >
              <Phone size={15} strokeWidth={2.5} />
              Agendar Consulta
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 rounded-xl text-neutral-700 hover:bg-neutral-100 transition-colors"
              aria-label="Menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden
          ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="bg-white border-t border-neutral-100 px-4 py-4 flex flex-col gap-1">
          {navLinks.map(link => (
            <button
              key={link.href}
              onClick={() => handleLink(link.href)}
              className="text-left px-4 py-3 text-sm font-medium text-neutral-700 hover:text-brand-blue
                         hover:bg-brand-blue-pale rounded-xl transition-colors"
            >
              {link.label}
            </button>
          ))}
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 btn-whatsapp text-center justify-center text-sm"
          >
            <Phone size={16} />
            Agendar Consulta
          </a>
        </div>
      </div>
    </header>
  );
}
