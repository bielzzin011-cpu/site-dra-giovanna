import { useEffect, useRef } from 'react';
import { Baby, Brackets as Braces, CheckCircle } from 'lucide-react';

const specialties = [
  {
    icon: Baby,
    title: 'Odontopediatria',
    subtitle: 'Do bebê ao adolescente',
    description:
      'Cuidado bucal especializado para todas as fases da infância. Desde a primeira consulta do bebê até o acompanhamento da dentição definitiva do adolescente, com técnicas adaptadas para cada fase do desenvolvimento.',
    highlights: [
      'Primeira consulta do bebê',
      'Prevenção de cáries',
      'Tratamento de dentes de leite',
      'Acompanhamento da dentição',
      'Hábitos bucais saudáveis',
      'Urgências odontológicas',
    ],
    color: 'brand-blue',
    bgGradient: 'from-brand-blue-pale to-white',
    accentColor: '#1B5080',
  },
  {
    icon: Braces,
    title: 'Ortodontia Infantil',
    subtitle: 'Sorriso alinhado desde cedo',
    description:
      'Tratamento ortodôntico preventivo e interceptivo que aproveita o crescimento ósseo da criança para corrigir e guiar o desenvolvimento da dentição, reduzindo a necessidade de tratamentos mais complexos no futuro.',
    highlights: [
      'Ortodontia preventiva',
      'Aparelhos funcionais',
      'Correção de mordida',
      'Expansores palatinos',
      'Guia de erupção',
      'Acompanhamento do crescimento',
    ],
    color: 'brand-coral',
    bgGradient: 'from-brand-coral-pale to-white',
    accentColor: '#E07B63',
  },
];

export default function Specialties() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.animate-on-scroll').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 120);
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
    <section id="especialidades" ref={sectionRef} className="section-padding bg-white">
      <div className="container-max">

        <div className="text-center mb-16">
          <span className="animate-on-scroll section-label">Especialidades</span>
          <h2 className="animate-on-scroll section-title mt-2 mb-4">
            Cuidado completo para{' '}
            <span className="italic text-brand-purple">cada sorriso</span>
          </h2>
          <p className="animate-on-scroll text-neutral-500 text-lg max-w-xl mx-auto leading-relaxed">
            Duas especialidades, um único compromisso: a saúde e a felicidade do seu filho.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {specialties.map((spec, i) => (
            <div
              key={spec.title}
              className={`animate-on-scroll relative rounded-4xl overflow-hidden
                          bg-gradient-to-br ${spec.bgGradient}
                          border border-neutral-100 shadow-card
                          transition-all duration-500 hover:shadow-strong hover:-translate-y-1 p-8 md:p-10`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {/* Large decorative icon */}
              <div
                className="absolute top-6 right-6 w-20 h-20 rounded-3xl flex items-center justify-center opacity-10"
                style={{ backgroundColor: spec.accentColor }}
              >
                <spec.icon size={40} strokeWidth={1.5} color={spec.accentColor} />
              </div>

              {/* Icon badge */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-soft"
                style={{ backgroundColor: spec.accentColor }}
              >
                <spec.icon size={24} color="white" strokeWidth={2} />
              </div>

              {/* Text */}
              <p className="text-xs font-semibold tracking-widest uppercase mb-2"
                 style={{ color: spec.accentColor }}>
                {spec.subtitle}
              </p>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-neutral-800 mb-4">
                {spec.title}
              </h3>
              <p className="text-neutral-500 leading-relaxed mb-8 text-sm md:text-base">
                {spec.description}
              </p>

              {/* Highlights */}
              <ul className="grid grid-cols-2 gap-2">
                {spec.highlights.map(h => (
                  <li key={h} className="flex items-start gap-2 text-xs md:text-sm text-neutral-600">
                    <CheckCircle
                      size={14}
                      className="mt-0.5 flex-shrink-0"
                      style={{ color: spec.accentColor }}
                    />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom CTA banner */}
        <div className="animate-on-scroll mt-12 rounded-4xl bg-gradient-to-r from-brand-blue to-brand-blue-light
                        p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-strong">
          <div>
            <h3 className="font-display text-2xl md:text-3xl text-white font-bold mb-2">
              Agende a primeira avaliação
            </h3>
            <p className="text-white/75 text-sm md:text-base">
              A consulta de avaliação é o primeiro passo para cuidar do sorriso do seu filho.
            </p>
          </div>
          <a
            href="https://wa.me/5514998542449?text=Ol%C3%A1%2C%20Dra.%20Giovanna!%20%F0%9F%98%8A%20Encontrei%20o%20site%20da%20cl%C3%ADnica%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20odontol%C3%B3gica%20para%20meu%20filho(a).%20Poderia%20me%20ajudar%20com%20os%20hor%C3%A1rios%20dispon%C3%ADveis%3F%20%F0%9F%A6%B7%E2%9C%A8"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 inline-flex items-center gap-2.5 bg-white text-brand-blue
                       font-bold px-7 py-4 rounded-full shadow-medium
                       transition-all duration-300 hover:bg-brand-coral hover:text-white hover:shadow-strong"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Falar no WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
}
