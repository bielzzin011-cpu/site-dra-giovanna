import { useEffect, useRef } from 'react';
import { Sparkles, Shield, Clock, Users, Navigation } from 'lucide-react';

const MAPS_EMBED = 'https://www.google.com/maps?q=Rua+Par%C3%A1,+1770,+Centro,+Avar%C3%A9,+SP&output=embed';
const MAPS_LINK  = 'https://www.google.com/maps/dir/?api=1&destination=Rua+Par%C3%A1,+1770,+Centro,+Avar%C3%A9,+SP';

const features = [
  {
    icon: Sparkles,
    title: 'Ambiente Lúdico',
    desc: 'Decoração pensada para encantar crianças e deixá-las à vontade desde o momento em que chegam.',
    color: 'text-brand-coral bg-brand-coral-pale',
  },
  {
    icon: Shield,
    title: 'Biossegurança Total',
    desc: 'Equipamentos esterilizados e protocolos rigorosos de higiene para garantir a segurança de todos.',
    color: 'text-brand-blue bg-brand-blue-pale',
  },
  {
    icon: Clock,
    title: 'Atendimento Pontual',
    desc: 'Respeitamos o tempo das famílias com agendamentos organizados e sem longas esperas.',
    color: 'text-brand-green bg-brand-green-pale',
  },
  {
    icon: Users,
    title: 'Equipe Especializada',
    desc: 'Profissionais treinados para atender crianças de todas as idades com empatia e técnica.',
    color: 'text-brand-purple bg-brand-purple-pale',
  },
];

export default function Environment() {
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
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="clinica" ref={sectionRef} className="section-padding bg-neutral-50">
      <div className="container-max">

        <div className="text-center mb-16">
          <span className="animate-on-scroll section-label">Nossa Clínica</span>
          <h2 className="animate-on-scroll section-title mt-2 mb-4">
            Um ambiente acolhedor{' '}
            <span className="italic text-brand-green">pensado para as crianças</span>
          </h2>
          <p className="animate-on-scroll text-neutral-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Cada detalhe foi cuidadosamente escolhido para oferecer conforto, segurança
            e uma experiência positiva desde a sala de espera até o consultório.
          </p>
        </div>

        {/* Hero reception photo */}
        <div className="animate-on-scroll relative rounded-4xl overflow-hidden shadow-strong mb-8">
          <div className="aspect-video md:aspect-[21/9] relative">
            <img
              src="/assets/images/foto_da_recepcao_.png"
              alt="Recepção da clínica Giovanna Demarquis"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/60 via-transparent to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-end md:justify-center p-8 md:p-14">
              <div className="max-w-md">
                <p className="text-white/80 text-sm font-semibold tracking-widest uppercase mb-3">
                  Avaré · São Paulo
                </p>
                <h3 className="font-display text-3xl md:text-4xl text-white font-bold leading-tight mb-4">
                  Onde cada criança se sente em casa
                </h3>
                <p className="text-white/80 text-sm md:text-base leading-relaxed">
                  Rua Pará, 1770 — Centro, Avaré - SP
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary reception photo + side text */}
        <div className="animate-on-scroll grid md:grid-cols-2 gap-8 mb-16">
          <div className="relative rounded-3xl overflow-hidden shadow-medium" style={{ minHeight: '320px' }}>
            <img
              src="/assets/images/clinic-environment/foto_da_recepcao_3.jpeg"
              alt="Clínica Giovanna Demarquis — ambiente interno"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5">
              <span className="inline-block bg-white/95 text-brand-blue text-xs font-bold
                               px-3 py-1.5 rounded-full tracking-wide uppercase shadow-soft">
                Ambiente Interno
              </span>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-6">
            <div>
              <h3 className="font-display text-2xl md:text-3xl text-neutral-800 leading-snug mb-3">
                Conforto e segurança em{' '}
                <span className="text-brand-coral">cada detalhe</span>
              </h3>
              <p className="text-neutral-500 leading-relaxed text-sm md:text-base">
                A clínica foi planejada para que pais e crianças se sintam bem-vindos desde o
                primeiro momento. Um espaço limpo, organizado e cheio de personalidade — onde
                a odontologia se encontra com o acolhimento.
              </p>
            </div>
            <ul className="space-y-3">
              {[
                { dot: 'bg-brand-coral',  text: 'Sala de espera aconchegante e infantilizada' },
                { dot: 'bg-brand-blue',   text: 'Consultório equipado com tecnologia moderna' },
                { dot: 'bg-brand-green',  text: 'Área de brinquedos para aguardar com alegria' },
                { dot: 'bg-brand-purple', text: 'Climatização e iluminação confortáveis' },
              ].map(item => (
                <li key={item.text} className="flex items-center gap-3 text-sm text-neutral-600">
                  <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${item.dot}`} />
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, i) => (
            <div
              key={feat.title}
              className="animate-on-scroll card-soft text-center"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 ${feat.color}`}>
                <feat.icon size={20} strokeWidth={2} />
              </div>
              <h4 className="font-bold text-neutral-800 mb-2">{feat.title}</h4>
              <p className="text-sm text-neutral-500 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>

        {/* Map / Location callout */}
        <div className="animate-on-scroll mt-12 rounded-4xl bg-white border border-neutral-100
                        shadow-card p-8 md:p-10 flex flex-col md:flex-row items-center gap-8">
          {/* Google Maps embed */}
          <div className="w-full md:w-1/2 rounded-3xl overflow-hidden shadow-medium border border-neutral-100"
               style={{ minHeight: '260px' }}>
            <iframe
              title="Localização da Clínica — Rua Pará, 1770, Centro, Avaré - SP"
              src={MAPS_EMBED}
              className="w-full h-full"
              style={{ border: 0, minHeight: '260px' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="w-full md:w-1/2">
            <h3 className="font-display text-2xl font-bold text-neutral-800 mb-2">Como nos encontrar</h3>
            <p className="text-neutral-500 text-sm mb-6 leading-relaxed">
              Estamos localizados no centro de Avaré, com fácil acesso e estacionamento próximo.
            </p>
            <div className="space-y-3 mb-6">
              {[
                { label: 'Endereço', value: 'Rua Pará, 1770 — Centro, Avaré - SP' },
                { label: 'WhatsApp', value: '(14) 99854-2449' },
                { label: 'E-mail',   value: 'giovannademarquis@gmail.com' },
              ].map(item => (
                <div key={item.label} className="flex gap-3 items-start">
                  <span className="text-xs font-bold text-brand-blue uppercase tracking-wide mt-0.5 w-20 flex-shrink-0">
                    {item.label}
                  </span>
                  <span className="text-sm text-neutral-600">{item.value}</span>
                </div>
              ))}
            </div>
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brand-blue hover:bg-brand-blue-light
                         text-white font-semibold text-sm px-6 py-3.5 rounded-full shadow-soft
                         transition-all duration-300 hover:shadow-medium hover:-translate-y-0.5"
            >
              <Navigation size={16} strokeWidth={2.5} />
              Como chegar
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
