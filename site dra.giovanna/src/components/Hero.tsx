import { useEffect, useRef } from 'react';
import { MapPin, Star } from 'lucide-react';

const WA_LINK = 'https://wa.me/5514998542449?text=Ol%C3%A1%2C%20Dra.%20Giovanna!%20%F0%9F%98%8A%20Encontrei%20o%20site%20da%20cl%C3%ADnica%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20odontol%C3%B3gica%20para%20meu%20filho(a).%20Poderia%20me%20ajudar%20com%20os%20hor%C3%A1rios%20dispon%C3%ADveis%3F%20%F0%9F%A6%B7%E2%9C%A8';

const badges = [
  { icon: Star, text: 'Odontopediatria', color: 'bg-brand-coral-pale text-brand-coral' },
  { icon: Star, text: 'Ortodontia Infantil', color: 'bg-brand-purple-pale text-brand-purple' },
];

export default function Hero() {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (textRef.current) {
        textRef.current.querySelectorAll('.hero-anim').forEach((el, i) => {
          (el as HTMLElement).style.transitionDelay = `${i * 120}ms`;
          el.classList.add('visible');
        });
      }
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-white"
    >
      {/* Background decorative shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full
                        bg-gradient-to-br from-brand-blue-pale to-brand-purple-pale opacity-60" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full
                        bg-brand-green-pale opacity-50" />
        <div className="absolute top-1/3 left-1/4 w-40 h-40 rounded-full
                        bg-brand-coral-pale opacity-40" />
        {/* Decorative dots */}
        <svg className="absolute top-20 left-10 opacity-20" width="120" height="120" viewBox="0 0 120 120">
          {[...Array(6)].map((_, r) =>
            [...Array(6)].map((_, c) => (
              <circle key={`${r}-${c}`} cx={c * 20 + 10} cy={r * 20 + 10} r="2.5" fill="#1B5080" />
            ))
          )}
        </svg>
        <svg className="absolute bottom-40 right-20 opacity-15" width="80" height="80" viewBox="0 0 80 80">
          {[...Array(4)].map((_, r) =>
            [...Array(4)].map((_, c) => (
              <circle key={`${r}-${c}`} cx={c * 20 + 10} cy={r * 20 + 10} r="2.5" fill="#8B7BB0" />
            ))
          )}
        </svg>
      </div>

      <div className="container-max px-4 md:px-8 lg:px-16 w-full pt-24 pb-16 md:pt-32 md:pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Text content */}
          <div ref={textRef} className="order-2 lg:order-1">
            {/* Location badge */}
            <div className="animate-on-scroll hero-anim flex items-center gap-2 text-xs font-medium text-neutral-500 mb-6">
              <MapPin size={14} className="text-brand-coral" />
              <span>Avaré - SP · Centro</span>
            </div>

            {/* Specialties badges */}
            <div className="animate-on-scroll hero-anim flex flex-wrap gap-2 mb-6">
              {badges.map(b => (
                <span key={b.text} className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${b.color}`}>
                  <b.icon size={11} fill="currentColor" />
                  {b.text}
                </span>
              ))}
            </div>

            {/* Headline */}
            <h1 className="animate-on-scroll hero-anim section-title mb-4">
              O sorriso do seu filho{' '}
              <span className="italic text-brand-coral">merece</span>{' '}
              os melhores cuidados
            </h1>

            <p className="animate-on-scroll hero-anim text-base md:text-lg text-neutral-500 leading-relaxed mb-8 max-w-md">
              Atendimento especializado em odontopediatria com ambiente acolhedor,
              seguro e pensado para transformar a consulta em uma experiência positiva
              para cada criança.
            </p>

            {/* Doctor signature */}
            <div className="animate-on-scroll hero-anim flex items-center gap-3 mb-8">
              <div className="w-10 h-px bg-brand-blue" />
              <p className="text-sm font-semibold text-brand-blue tracking-wide">
                Dra. Giovanna Demarquis
              </p>
            </div>

            {/* CTA */}
            <div className="animate-on-scroll hero-anim flex flex-col sm:flex-row gap-3">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp text-base"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Agendar no WhatsApp
              </a>
              <a
                href="#sobre"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#sobre')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full
                           border-2 border-brand-blue text-brand-blue font-semibold text-base
                           transition-all duration-300 hover:bg-brand-blue hover:text-white"
              >
                Conheça a Dra. Giovanna
              </a>
            </div>

            {/* Trust indicators */}
            <div className="animate-on-scroll hero-anim mt-10 flex items-center gap-6 pt-8 border-t border-neutral-100">
              {[
                { num: '500+', label: 'Crianças atendidas' },
                { num: '5', label: 'Anos de experiência' },
                { num: '2', label: 'Especialidades' },
              ].map(stat => (
                <div key={stat.label} className="text-center">
                  <p className="font-display text-2xl font-bold text-brand-blue">{stat.num}</p>
                  <p className="text-xs text-neutral-400 leading-tight mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 relative flex justify-center lg:justify-end">
            {/* Decorative ring */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[360px] h-[360px] md:w-[480px] md:h-[480px] rounded-full
                              border-2 border-dashed border-brand-blue-pale opacity-60 animate-[spin_40s_linear_infinite]" />
            </div>

            {/* Photo frame */}
            <div className="relative w-72 md:w-96 lg:w-[420px]">
              {/* Blob background */}
              <div className="absolute inset-0 rounded-[40%_60%_70%_30%/40%_50%_60%_50%]
                              bg-gradient-to-br from-brand-blue-pale via-brand-purple-pale to-brand-coral-pale
                              scale-105 -z-10" />

              <img
                src="/assets/images/foto_da_Dra.Giovanna.jpeg"
                alt="Dra. Giovanna Demarquis"
                className="relative w-full rounded-[40%_60%_70%_30%/40%_50%_60%_50%]
                           object-cover object-top shadow-strong
                           animate-[fadeIn_0.9s_ease_0.3s_both]"
                style={{ aspectRatio: '3/4' }}
              />

              {/* Floating card — specialty */}
              <div className="absolute -left-6 md:-left-12 top-1/4 bg-white rounded-2xl px-4 py-3
                              shadow-float border border-neutral-100 animate-float">
                <p className="text-xs text-neutral-400 font-medium">Especialidade</p>
                <p className="text-sm font-bold text-brand-blue mt-0.5">Odontopediatria</p>
              </div>

              {/* Floating card — location */}
              <div className="absolute -right-4 md:-right-8 bottom-1/4 bg-brand-blue rounded-2xl px-4 py-3
                              shadow-float animate-float" style={{ animationDelay: '1.2s' }}>
                <p className="text-xs text-white/70 font-medium">Localização</p>
                <p className="text-sm font-bold text-white mt-0.5">Avaré - SP</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 md:h-16">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,60 L0,60 Z" fill="#F8F9FA" />
        </svg>
      </div>
    </section>
  );
}
