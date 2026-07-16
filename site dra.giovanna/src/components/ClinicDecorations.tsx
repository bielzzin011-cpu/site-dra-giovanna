import { useEffect, useRef } from 'react';
import { Star, Heart, Smile } from 'lucide-react';

const WA_LINK = 'https://wa.me/5514998542449?text=Ol%C3%A1%2C%20Dra.%20Giovanna!%20%F0%9F%98%8A%20Encontrei%20o%20site%20da%20cl%C3%ADnica%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20odontol%C3%B3gica%20para%20meu%20filho(a).%20Poderia%20me%20ajudar%20com%20os%20hor%C3%A1rios%20dispon%C3%ADveis%3F%20%F0%9F%A6%B7%E2%9C%A8';

const highlights = [
  { icon: Star,   color: 'text-brand-coral bg-brand-coral-pale', text: 'Brinquedos e personagens favoritos das crianças' },
  { icon: Heart,  color: 'text-brand-purple bg-brand-purple-pale', text: 'Ambiente decorado com carinho e intenção' },
  { icon: Smile,  color: 'text-brand-green bg-brand-green-pale', text: 'Espaço lúdico que transforma o medo em diversão' },
];

export default function ClinicDecorations() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.animate-on-scroll').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 110);
            });
          }
        });
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-white overflow-hidden">
      <div className="container-max">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="animate-on-scroll section-label">Nosso Espaço</span>
          <h2 className="animate-on-scroll section-title mt-2 mb-4">
            Um lugar onde as crianças{' '}
            <span className="italic text-brand-coral">adoram estar</span>
          </h2>
          <p className="animate-on-scroll text-neutral-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Da recepção ao consultório, cada detalhe foi pensado para que os pequenos
            se sintam em casa — e a consulta seja lembrada com alegria.
          </p>
        </div>

        {/* Main layout: "O primeiro contato" image + gallery */}
        <div className="grid lg:grid-cols-5 gap-6 mb-16">

          {/* Featured "O primeiro contato" image — spans 2 cols */}
          <div className="animate-on-scroll lg:col-span-2 relative rounded-4xl overflow-hidden shadow-strong">
            <img
              src="/assets/images/educational-content/foto_da_mulher_com_a_crianca_com_a_frase.jpeg"
              alt="O primeiro contato: sem pressa nem pressão — Dra. Giovanna com paciente"
              className="w-full h-full object-cover object-top"
              style={{ minHeight: '420px' }}
              loading="lazy"
            />
            {/* Soft vignette at bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/50 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-white font-display text-xl font-bold leading-snug">
                "O primeiro contato: sem pressa nem pressão"
              </p>
              <p className="text-white/75 text-sm mt-2">
                A Dra. Giovanna respeita o tempo de cada criança.
              </p>
            </div>
          </div>

          {/* Decoration photos — right column, 2x2 grid */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-6">
            {/* Top left: full decoration shelf */}
            <div className="animate-on-scroll relative rounded-3xl overflow-hidden shadow-medium col-span-2 md:col-span-1"
                 style={{ aspectRatio: '4/5' }}>
              <img
                src="/assets/images/clinic-decorations/fotos_das_decoracoes.jpeg"
                alt="Decorações da clínica — prateleira com brinquedos"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="bg-white/95 text-brand-blue text-xs font-bold px-3 py-1.5
                                 rounded-full shadow-soft tracking-wide">
                  Sala de Brinquedos
                </span>
              </div>
            </div>

            {/* Top right: Toy Story figures */}
            <div className="animate-on-scroll relative rounded-3xl overflow-hidden shadow-medium col-span-2 md:col-span-1"
                 style={{ aspectRatio: '4/5' }}>
              <img
                src="/assets/images/clinic-decorations/fotos_das_decoracoes_2.jpeg"
                alt="Decorações da clínica — personagens Toy Story"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="bg-white/95 text-brand-coral text-xs font-bold px-3 py-1.5
                                 rounded-full shadow-soft tracking-wide">
                  Personagens Favoritos
                </span>
              </div>
            </div>

            {/* Bottom: text card spanning full width */}
            <div className="animate-on-scroll col-span-2 bg-brand-blue rounded-3xl p-7 flex flex-col
                            justify-between shadow-medium">
              <p className="text-white/80 text-sm leading-relaxed italic font-light">
                "Quando a criança entra aqui, ela esquece que é dentista. Isso é exatamente o que queremos."
              </p>
              <div className="mt-5 flex items-center gap-3">
                <img
                  src="/assets/images/clinic-environment/foto_da_Dra.Giovanna3.jpeg"
                  alt="Dra. Giovanna"
                  className="w-10 h-10 rounded-full object-cover object-top border-2 border-white/30"
                  loading="lazy"
                />
                <div>
                  <p className="text-white font-semibold text-sm">Dra. Giovanna Demarquis</p>
                  <p className="text-white/60 text-xs">Odontopediatra · Avaré, SP</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Highlight chips + CTA */}
        <div className="animate-on-scroll flex flex-col md:flex-row items-center justify-between
                        gap-8 bg-neutral-50 rounded-4xl p-8 md:p-10 border border-neutral-100">
          <div className="flex flex-col gap-4">
            {highlights.map(h => (
              <div key={h.text} className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${h.color}`}>
                  <h.icon size={16} strokeWidth={2} />
                </div>
                <p className="text-sm text-neutral-700 font-medium">{h.text}</p>
              </div>
            ))}
          </div>
          <div className="flex-shrink-0 text-center md:text-right">
            <p className="text-neutral-500 text-sm mb-4 max-w-xs">
              Venha conhecer pessoalmente! Agende uma visita e traga seu filho para
              descobrir esse espaço especial.
            </p>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp inline-flex"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Agendar visita
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
