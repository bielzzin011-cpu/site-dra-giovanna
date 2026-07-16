import { useEffect, useRef } from 'react';
import { MapPin, Mail, Instagram, MessageCircle } from 'lucide-react';

const WA_LINK = 'https://wa.me/5514998542449?text=Ol%C3%A1%2C%20Dra.%20Giovanna!%20%F0%9F%98%8A%20Encontrei%20o%20site%20da%20cl%C3%ADnica%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20odontol%C3%B3gica%20para%20meu%20filho(a).%20Poderia%20me%20ajudar%20com%20os%20hor%C3%A1rios%20dispon%C3%ADveis%3F%20%F0%9F%A6%B7%E2%9C%A8';

const contactItems = [
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '(14) 99854-2449',
    sub: 'Seg a Sex — 8h às 18h',
    href: WA_LINK,
    color: 'bg-[#25D366] text-white',
    external: true,
  },
  {
    icon: Mail,
    label: 'E-mail',
    value: 'giovannademarquis@gmail.com',
    sub: 'Respondemos em até 24h',
    href: 'mailto:giovannademarquis@gmail.com',
    color: 'bg-brand-coral-pale text-brand-coral',
    external: false,
  },
  {
    icon: Instagram,
    label: 'Instagram',
    value: '@dra.gi_demarquis',
    sub: 'Dicas e novidades diárias',
    href: 'https://instagram.com/dra.gi_demarquis',
    color: 'bg-brand-purple-pale text-brand-purple',
    external: true,
  },
  {
    icon: MapPin,
    label: 'Localização',
    value: 'Rua Pará, 1770',
    sub: 'Centro — Avaré, SP',
    href: 'https://maps.google.com/?q=Rua+Pará,+1770,+Centro,+Avaré,+SP',
    color: 'bg-brand-blue-pale text-brand-blue',
    external: true,
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.animate-on-scroll').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contato" ref={sectionRef} className="section-padding bg-white">
      <div className="container-max">

        <div className="text-center mb-16">
          <span className="animate-on-scroll section-label">Fale Conosco</span>
          <h2 className="animate-on-scroll section-title mt-2 mb-4">
            Pronto para cuidar do{' '}
            <span className="italic text-brand-blue">sorriso do seu filho?</span>
          </h2>
          <p className="animate-on-scroll text-neutral-500 text-lg max-w-xl mx-auto leading-relaxed">
            Entre em contato pelo canal de sua preferência. Será um prazer atender você e sua família.
          </p>
        </div>

        {/* Contact cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {contactItems.map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              className="animate-on-scroll card-soft group flex flex-col gap-4"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${item.color}`}>
                <item.icon size={20} strokeWidth={2} />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-1">
                  {item.label}
                </p>
                <p className="text-sm font-bold text-neutral-800 leading-snug break-all group-hover:text-brand-blue transition-colors">
                  {item.value}
                </p>
                <p className="text-xs text-neutral-400 mt-1">{item.sub}</p>
              </div>
            </a>
          ))}
        </div>

        {/* WhatsApp hero CTA */}
        <div className="animate-on-scroll relative rounded-4xl overflow-hidden shadow-strong">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-blue via-brand-blue-light to-brand-purple opacity-95" />
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white opacity-5" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 rounded-full bg-white opacity-5" />
          </div>
          <div className="relative p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Left */}
            <div className="max-w-lg">
              <img
                src="/assets/images/logo_da_clinica copy.jpeg"
                alt="Logo"
                className="h-12 w-auto object-contain mb-6"
                loading="lazy"
              />
              <h3 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight mb-3">
                Agende agora pelo WhatsApp
              </h3>
              <p className="text-white/70 text-base leading-relaxed">
                Clique no botão, envie uma mensagem e nossa equipe retornará o mais breve possível
                com os horários disponíveis.
              </p>
            </div>

            {/* Right — WA button with pulse */}
            <div className="flex-shrink-0 flex flex-col items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring" />
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative flex items-center gap-3 bg-[#25D366] hover:bg-[#20ba5a]
                             text-white font-bold text-base px-8 py-5 rounded-full shadow-float
                             transition-all duration-300 hover:shadow-strong hover:-translate-y-1"
                >
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Falar no WhatsApp
                </a>
              </div>
              <p className="text-white/50 text-xs text-center">Atendimento rápido e humanizado</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
