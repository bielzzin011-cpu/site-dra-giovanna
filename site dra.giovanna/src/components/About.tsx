import { useEffect, useRef } from 'react';
import { Heart, Shield, Smile, Award } from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Atendimento Humanizado',
    desc: 'Cada criança é única. Trabalhamos para criar vínculos de confiança desde a primeira consulta.',
    color: 'text-brand-coral bg-brand-coral-pale',
  },
  {
    icon: Shield,
    title: 'Segurança e Conforto',
    desc: 'Protocolos rigorosos de biossegurança e ambiente pensado para o bem-estar infantil.',
    color: 'text-brand-blue bg-brand-blue-pale',
  },
  {
    icon: Smile,
    title: 'Prevenção em Primeiro Lugar',
    desc: 'Acreditamos que cuidar cedo faz toda a diferença para a saúde bucal por toda a vida.',
    color: 'text-brand-green bg-brand-green-pale',
  },
  {
    icon: Award,
    title: 'Formação Especializada',
    desc: 'Especialista em Odontopediatria e Ortodontia Infantil, com dedicação exclusiva ao público infantil.',
    color: 'text-brand-purple bg-brand-purple-pale',
  },
];

export default function About() {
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
    <section id="sobre" ref={sectionRef} className="section-padding bg-neutral-50">
      <div className="container-max">

        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="animate-on-scroll section-label">Sobre a Dra. Giovanna</span>
          <h2 className="animate-on-scroll section-title mt-2 mb-4">
            Cuidado que vai além{' '}
            <span className="italic text-brand-coral">do dente</span>
          </h2>
          <p className="animate-on-scroll text-neutral-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Com paixão pela odontopediatria, a Dra. Giovanna Demarquis une técnica e afeto
            para oferecer uma experiência odontológica que as crianças não temem — e os pais confiam.
          </p>
        </div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">

          {/* Images collage */}
          <div className="animate-on-scroll relative">
            <div className="grid grid-cols-2 gap-4">
              {/* Main professional photo */}
              <div className="col-span-2 relative rounded-4xl overflow-hidden shadow-strong" style={{ aspectRatio: '4/3' }}>
                <img
                  src="/assets/images/clinic-environment/foto_da_Dra.Giovanna3.jpeg"
                  alt="Dra. Giovanna Demarquis — odontopediatra"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
                {/* Overlay badge */}
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-soft">
                  <p className="text-xs text-neutral-400 font-medium">Especialista em</p>
                  <p className="text-sm font-bold text-brand-blue">Odontopediatria & Ortodontia Infantil</p>
                </div>
              </div>
              {/* Secondary photo — with patient */}
              <div className="relative rounded-3xl overflow-hidden shadow-medium" style={{ aspectRatio: '3/4' }}>
                <img
                  src="/assets/images/foto_da_Dra.Giovana2.jpeg"
                  alt="Dra. Giovanna Demarquis com paciente"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              {/* Info card */}
              <div className="rounded-3xl bg-brand-blue p-6 flex flex-col justify-between shadow-medium">
                <div>
                  <p className="text-white/70 text-sm font-medium mb-2">Missão</p>
                  <p className="text-white text-base leading-relaxed font-light italic">
                    "Transformar o consultório em um lugar de alegria para cada criança."
                  </p>
                </div>
                <div className="mt-6">
                  <p className="text-white font-semibold text-sm">— Dra. Giovanna Demarquis</p>
                  <p className="text-white/60 text-xs mt-0.5">Odontopediatra · Avaré, SP</p>
                </div>
              </div>
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full
                            bg-brand-coral-pale border-4 border-white -z-10" />
            <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full
                            bg-brand-purple-pale border-4 border-white -z-10" />
          </div>

          {/* Text content */}
          <div>
            <div className="animate-on-scroll mb-8">
              <h3 className="font-display text-2xl md:text-3xl text-neutral-800 mb-4 leading-snug">
                Uma profissional apaixonada pelo{' '}
                <span className="text-brand-green">sorriso infantil</span>
              </h3>
              <p className="text-neutral-500 leading-relaxed mb-4">
                A Dra. Giovanna Demarquis é especialista em Odontopediatria e Ortodontia Infantil,
                dedicada a oferecer tratamentos de alta qualidade para bebês, crianças e adolescentes
                na cidade de Avaré - SP.
              </p>
              <p className="text-neutral-500 leading-relaxed">
                Com um olhar sensível e uma abordagem completamente voltada para a criança,
                ela acredita que o ambiente, a confiança e o acolhimento são tão importantes
                quanto o tratamento em si. Cada visita é planejada para ser positiva e divertida.
              </p>
            </div>

            {/* Values grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map((v, i) => (
                <div
                  key={v.title}
                  className="animate-on-scroll card-soft"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${v.color}`}>
                    <v.icon size={18} strokeWidth={2} />
                  </div>
                  <h4 className="text-sm font-bold text-neutral-800 mb-1">{v.title}</h4>
                  <p className="text-xs text-neutral-500 leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
