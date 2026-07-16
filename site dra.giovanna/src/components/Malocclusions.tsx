import { useEffect, useRef } from 'react';
import { AlertCircle, ArrowRight, BookOpen } from 'lucide-react';

const WA_LINK = 'https://wa.me/5514998542449?text=Ol%C3%A1%2C%20Dra.%20Giovanna!%20%F0%9F%98%8A%20Encontrei%20o%20site%20da%20cl%C3%ADnica%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20odontol%C3%B3gica%20para%20meu%20filho(a).%20Poderia%20me%20ajudar%20com%20os%20hor%C3%A1rios%20dispon%C3%ADveis%3F%20%F0%9F%A6%B7%E2%9C%A8';

const malocclusions = [
  {
    title: 'Mordida Cruzada Posterior',
    short: 'Mordida cruzada',
    explanation:
      'Quando os dentes superiores fecham por dentro dos inferiores na região lateral da boca. Pode afetar o crescimento facial e deve ser tratada o mais cedo possível.',
    accent: '#1B5080',
    bg: 'bg-brand-blue-pale',
  },
  {
    title: 'Mordida Aberta Anterior',
    short: 'Mordida aberta',
    explanation:
      'Os dentes superiores e inferiores da frente não se tocam ao fechar a boca. Frequentemente associada a hábitos como chupeta, dedo ou interposição lingual.',
    accent: '#E07B63',
    bg: 'bg-brand-coral-pale',
  },
  {
    title: 'Mordida Cruzada Anterior',
    short: 'Cruzada anterior',
    explanation:
      'Os dentes superiores da frente ficam posicionados atrás dos inferiores. A correção precoce evita desgastes e favorece o desenvolvimento harmônico da face.',
    accent: '#8B7BB0',
    bg: 'bg-brand-purple-pale',
  },
  {
    title: 'Classe II Esquelética',
    short: 'Classe II',
    explanation:
      'Quando a mandíbula é menor que o maxilar, gerando a aparência de "queixo recuado". O tratamento interceptativo aproveita o crescimento para reposicionar os ossos.',
    accent: '#5BA68A',
    bg: 'bg-brand-green-pale',
  },
  {
    title: 'Classe III Esquelética',
    short: 'Classe III',
    explanation:
      'Quando a mandíbula cresce mais que o maxilar, projetando o queixo para frente. O acompanhamento precoce é essencial para guiar o crescimento corretamente.',
    accent: '#2D7AB5',
    bg: 'bg-brand-blue-pale',
  },
];

export default function Malocclusions() {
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
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="maloclusoes" ref={sectionRef} className="section-padding bg-neutral-50">
      <div className="container-max">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="animate-on-scroll section-label">
            <BookOpen size={12} />
            Conteúdo Educativo
          </span>
          <h2 className="animate-on-scroll section-title mt-2 mb-4">
            Maloclusões mais comuns{' '}
            <span className="italic text-brand-purple">na infância</span>
          </h2>
          <p className="animate-on-scroll text-neutral-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Conhecer os tipos de maloclusão é o primeiro passo para cuidar do desenvolvimento
            bucal do seu filho. A avaliação precoce faz toda a diferença.
          </p>
        </div>

        {/* Featured educational image */}
        <div className="animate-on-scroll relative rounded-4xl overflow-hidden shadow-strong mb-14">
          <div className="grid md:grid-cols-2">
            {/* Image */}
            <div className="relative" style={{ minHeight: '320px' }}>
              <img
                src="/assets/images/educational-content/foto_da_mulher_com_a_crianca_com_a_frase.jpeg"
                alt="Dra. Giovanna explicando cuidados bucais para uma criança"
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-neutral-50/80 md:to-neutral-50" />
            </div>
            {/* Text */}
            <div className="bg-white p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle size={18} className="text-brand-coral" />
                <span className="text-xs font-bold uppercase tracking-widest text-brand-coral">
                  Por que avaliar cedo?
                </span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl text-neutral-800 leading-snug mb-4">
                A primeira avaliação deve acontecer{' '}
                <span className="text-brand-blue">até os 3 anos</span>
              </h3>
              <p className="text-neutral-500 leading-relaxed text-sm md:text-base mb-6">
                Muitas maloclusões podem ser prevenidas ou corrigidas com tratamentos interceptativos
                durante o crescimento. Quanto mais cedo o diagnóstico, mais simples e eficaz é o
                tratamento — evitando complicações no futuro.
              </p>
              <div className="flex flex-wrap gap-3">
                {['Prevenção', 'Diagnóstico precoce', 'Tratamento interceptativo'].map(tag => (
                  <span key={tag}
                    className="text-xs font-semibold px-3 py-1.5 rounded-full
                               bg-brand-purple-pale text-brand-purple">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {malocclusions.map((m, i) => (
            <div
              key={m.title}
              className={`animate-on-scroll ${m.bg} rounded-4xl p-7 border border-neutral-100
                          transition-all duration-500 hover:shadow-medium hover:-translate-y-1
                          flex flex-col`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Number badge */}
              <div className="flex items-center justify-between mb-5">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-soft"
                  style={{ backgroundColor: m.accent }}
                >
                  <span className="text-white font-display text-lg font-bold">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <span
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: m.accent }}
                >
                  {m.short}
                </span>
              </div>

              {/* Title */}
              <h4 className="font-display text-xl font-bold text-neutral-800 mb-3 leading-snug">
                {m.title}
              </h4>

              {/* Explanation */}
              <p className="text-sm text-neutral-500 leading-relaxed mb-6 flex-grow">
                {m.explanation}
              </p>

              {/* CTA */}
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm font-semibold transition-colors"
                style={{ color: m.accent }}
              >
                Agendar avaliação
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                  style={{ color: m.accent }}
                />
              </a>
            </div>
          ))}

          {/* CTA card — fills the 6th slot on lg */}
          <div className="animate-on-scroll bg-gradient-to-br from-brand-blue to-brand-blue-light
                          rounded-4xl p-7 flex flex-col justify-center items-center text-center
                          shadow-medium">
            <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center mb-4">
              <AlertCircle size={22} className="text-white" />
            </div>
            <h4 className="font-display text-xl font-bold text-white mb-2 leading-snug">
              Em dúvida se seu filho precisa de avaliação?
            </h4>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              Agende uma consulta e tire todas as suas dúvidas com a Dra. Giovanna.
            </p>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-brand-blue font-bold text-sm
                         px-5 py-3 rounded-full shadow-soft
                         transition-all duration-300 hover:bg-brand-coral hover:text-white"
            >
              Falar no WhatsApp
              <ArrowRight size={15} />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
