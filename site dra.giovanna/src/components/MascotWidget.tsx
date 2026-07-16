import { useState, useEffect } from 'react';
import { X, MessageCircle } from 'lucide-react';

const WA_LINK = 'https://wa.me/5514998542449?text=Ol%C3%A1%2C%20Dra.%20Giovanna!%20%F0%9F%98%8A%20Encontrei%20o%20site%20da%20cl%C3%ADnica%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20odontol%C3%B3gica%20para%20meu%20filho(a).%20Poderia%20me%20ajudar%20com%20os%20hor%C3%A1rios%20dispon%C3%ADveis%3F%20%F0%9F%A6%B7%E2%9C%A8';

export default function MascotWidget() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Appear after 2.5s
    const t1 = setTimeout(() => setVisible(true), 2500);
    // Auto-open bubble after 4s
    const t2 = setTimeout(() => {
      if (!dismissed) setOpen(true);
    }, 4000);
    // Auto-close bubble after 12s
    const t3 = setTimeout(() => setOpen(false), 12000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [dismissed]);

  if (!visible) return null;

  return (
    <div className="fixed bottom-28 md:bottom-20 right-6 z-50 flex flex-col items-end gap-3">

      {/* Chat bubble */}
      <div
        className={`transition-all duration-500 ease-out
          ${open
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 translate-y-4 scale-95 pointer-events-none'}`}
      >
        <div className="relative bg-white rounded-3xl rounded-br-sm shadow-float
                        border border-neutral-100 p-4 max-w-[260px]">
          {/* Close button */}
          <button
            onClick={() => { setOpen(false); setDismissed(true); }}
            className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-neutral-200 hover:bg-neutral-300
                       flex items-center justify-center transition-colors"
            aria-label="Fechar"
          >
            <X size={12} className="text-neutral-600" />
          </button>

          {/* Message */}
          <p className="text-sm text-neutral-700 leading-relaxed mb-3">
            <span className="font-bold text-brand-blue block mb-1">
              Olá! Eu sou a Gigi ⭐
            </span>
            Vou ajudar você a conhecer melhor a clínica da Dra. Giovanna.
          </p>

          {/* Actions */}
          <div className="flex flex-col gap-2">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-semibold text-white
                         bg-[#25D366] hover:bg-[#20ba5a] px-3 py-2 rounded-full
                         transition-colors justify-center"
            >
              <MessageCircle size={13} />
              Falar com a clínica
            </a>
            <button
              onClick={() => {
                setOpen(false);
                document.querySelector('#sobre')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-xs font-medium text-brand-blue hover:text-brand-coral
                         transition-colors text-center py-1"
            >
              Conhecer a Dra. Giovanna
            </button>
          </div>

          {/* Bubble tail */}
          <div className="absolute -bottom-2.5 right-8 w-5 h-5 bg-white border-r border-b border-neutral-100
                          rotate-45 rounded-br-sm" />
        </div>
      </div>

      {/* Mascot button */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Gigi mascote — abrir mensagem"
        className="group relative"
      >
        {/* Notification dot */}
        {!open && !dismissed && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-coral rounded-full
                           border-2 border-white animate-bounce-soft z-10" />
        )}

        {/* Mascot image container */}
        <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden
                        shadow-float border-4 border-white
                        transition-all duration-300
                        group-hover:scale-110 group-hover:shadow-strong
                        animate-float bg-white">
          <img
            src="/assets/images/mascote_gigi.jpeg"
            alt="Gigi — Mascote da Clínica"
            className="w-full h-full object-cover object-top scale-125 -translate-y-2"
          />
        </div>

        {/* Glow ring */}
        <div className="absolute inset-0 rounded-full border-2 border-brand-purple-light
                        opacity-60 animate-[ping_3s_ease_infinite] pointer-events-none" />
      </button>
    </div>
  );
}
