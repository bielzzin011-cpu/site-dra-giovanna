import { Heart, Instagram, Mail, MapPin, Phone } from 'lucide-react';

const WA_LINK = 'https://wa.me/5514998542449?text=Ol%C3%A1%2C%20Dra.%20Giovanna!%20%F0%9F%98%8A%20Encontrei%20o%20site%20da%20cl%C3%ADnica%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20odontol%C3%B3gica%20para%20meu%20filho(a).%20Poderia%20me%20ajudar%20com%20os%20hor%C3%A1rios%20dispon%C3%ADveis%3F%20%F0%9F%A6%B7%E2%9C%A8';

const navSections = [
  { label: 'Início', href: '#hero' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'A Clínica', href: '#clinica' },
  { label: 'Contato', href: '#contato' },
];

export default function Footer() {
  const handleLink = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-neutral-900 text-white">
      {/* Top section */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-16 py-16 md:py-20">
        <div className="grid md:grid-cols-3 gap-12 md:gap-16">

          {/* Brand */}
          <div className="md:col-span-1">
            <img
              src="/assets/images/logo_da_clinica copy.jpeg"
              alt="Giovanna Demarquis Odontopediatria"
              className="h-12 w-auto object-contain mb-4"
              loading="lazy"
            />
            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              Especialistas em Odontopediatria e Ortodontia Infantil em Avaré - SP.
              Cuidando do sorriso da criança com carinho, técnica e dedicação.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/dra.gi_demarquis"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-neutral-800 hover:bg-brand-purple
                           flex items-center justify-center transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-neutral-800 hover:bg-[#25D366]
                           flex items-center justify-center transition-colors duration-200"
                aria-label="WhatsApp"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
              <a
                href="mailto:giovannademarquis@gmail.com"
                className="w-10 h-10 rounded-xl bg-neutral-800 hover:bg-brand-coral
                           flex items-center justify-center transition-colors duration-200"
                aria-label="E-mail"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-neutral-400 mb-5">Navegação</h4>
            <ul className="space-y-3">
              {navSections.map(link => (
                <li key={link.href}>
                  <button
                    onClick={() => handleLink(link.href)}
                    className="text-sm text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-neutral-400 mb-5">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-neutral-400">
                <Phone size={15} className="mt-0.5 flex-shrink-0 text-brand-green" />
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
                   className="hover:text-white transition-colors">
                  (14) 99854-2449
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-neutral-400">
                <Mail size={15} className="mt-0.5 flex-shrink-0 text-brand-coral" />
                <a href="mailto:giovannademarquis@gmail.com"
                   className="hover:text-white transition-colors break-all">
                  giovannademarquis@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-neutral-400">
                <Instagram size={15} className="mt-0.5 flex-shrink-0 text-brand-purple" />
                <a href="https://instagram.com/dra.gi_demarquis" target="_blank" rel="noopener noreferrer"
                   className="hover:text-white transition-colors">
                  @dra.gi_demarquis
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-neutral-400">
                <MapPin size={15} className="mt-0.5 flex-shrink-0 text-brand-blue-light" />
                <span>Rua Pará, 1770 — Centro<br />Avaré - SP</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-neutral-800">
        <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-16 py-5
                        flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-neutral-500 text-center">
            © {new Date().getFullYear()} Giovanna Demarquis — Odontopediatria e Ortodontia Infantil. Todos os direitos reservados.
          </p>
          <p className="text-xs text-neutral-600 flex items-center gap-1">
            Desenvolvido com{' '}
            <Heart size={11} className="text-brand-coral fill-brand-coral" />
            {' '}por{' '}
            <span className="text-neutral-400 font-medium">Santos Tech</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
