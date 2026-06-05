"use client";

import { motion } from "framer-motion";

export function Footer() {
  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#0b0b0c] text-stone-300 pt-20 pb-12 overflow-hidden px-6 md:px-12 border-t border-stone-900">
      {/* Decorative ambient glow */}
      <div className="absolute bottom-0 right-1/4 w-[30vw] h-[30vw] rounded-full bg-[#c5a880]/3 opacity-10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-stone-900">
          {/* Logo & Manifesto (Spans 4 cols on lg) */}
          <div className="lg:col-span-4 flex flex-col items-start gap-6">
            <a
              href="#"
              onClick={handleScrollToTop}
              className="text-stone-100 font-serif text-3xl tracking-[0.35em] hover:text-[#c5a880] transition-colors"
            >
              AURA
            </a>
            <p className="text-xs text-stone-500 font-sans leading-relaxed font-light max-w-sm">
              Una oda gastronómica a la naturaleza y a la memoria. Desarrollamos alta cocina de autor a partir de ingredientes nativos y técnicas de vanguardia.
            </p>
          </div>

          {/* Schedules Column (Spans 3 cols on lg) */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            <h4 className="text-[10px] tracking-[0.25em] font-sans text-stone-500 uppercase font-semibold">
              Horarios
            </h4>
            <div className="flex flex-col gap-3 text-xs font-sans font-light">
              <div className="flex flex-col">
                <span className="text-stone-400 font-semibold">Almuerzo</span>
                <span className="text-stone-500 mt-1">Martes a Sábado: 13:00 - 16:00 hs</span>
              </div>
              <div className="flex flex-col mt-1">
                <span className="text-stone-400 font-semibold">Cena</span>
                <span className="text-stone-500 mt-1">Martes a Sábado: 20:30 - 23:30 hs</span>
              </div>
              <div className="flex flex-col mt-1">
                <span className="text-stone-400 font-semibold">Cerrado</span>
                <span className="text-stone-500 mt-1">Domingo y Lunes</span>
              </div>
            </div>
          </div>

          {/* Location & Contact Column (Spans 3 cols on lg) */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            <h4 className="text-[10px] tracking-[0.25em] font-sans text-stone-500 uppercase font-semibold">
              Ubicación &amp; Reservas
            </h4>
            <div className="flex flex-col gap-4 text-xs font-sans font-light">
              <div className="flex flex-col">
                <span className="text-stone-400 font-semibold">Encuéntrenos</span>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-500 hover:text-[#c5a880] transition-colors mt-1 leading-relaxed"
                >
                  Calle de Serrano 84, Salamanca<br />28006 Madrid, España
                </a>
              </div>
              <div className="flex flex-col">
                <span className="text-stone-400 font-semibold">Contacto</span>
                <a
                  href="tel:+34912345678"
                  className="text-[#c5a880] font-medium hover:underline mt-1"
                >
                  +34 912 345 678
                </a>
                <a
                  href="mailto:reservas@aurarestaurante.com"
                  className="text-stone-500 hover:text-stone-300 transition-colors mt-0.5"
                >
                  contacto@aurarestaurante.com
                </a>
              </div>
            </div>
          </div>

          {/* Socials Column (Spans 2 cols on lg) */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <h4 className="text-[10px] tracking-[0.25em] font-sans text-stone-500 uppercase font-semibold">
              Seguir
            </h4>
            <div className="flex flex-col gap-3 text-xs font-sans font-light">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-500 hover:text-stone-100 transition-colors relative group w-fit"
              >
                Instagram
                <span className="absolute left-0 bottom-[-2px] w-0 h-[1px] bg-[#c5a880] transition-all duration-300 group-hover:w-full" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-500 hover:text-stone-100 transition-colors relative group w-fit"
              >
                Facebook
                <span className="absolute left-0 bottom-[-2px] w-0 h-[1px] bg-[#c5a880] transition-all duration-300 group-hover:w-full" />
              </a>
              <a
                href="https://tripadvisor.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-500 hover:text-stone-100 transition-colors relative group w-fit"
              >
                TripAdvisor
                <span className="absolute left-0 bottom-[-2px] w-0 h-[1px] bg-[#c5a880] transition-all duration-300 group-hover:w-full" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-10 text-[10px] tracking-[0.2em] text-stone-600 font-sans gap-4">
          <p>© 2026 AURA RESTAURANTE. TODOS LOS DERECHOS RESERVADOS.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-stone-400 transition-colors">
              POLÍTICA DE PRIVACIDAD
            </a>
            <a href="#" className="hover:text-stone-400 transition-colors">
              TÉRMINOS DE SERVICIO
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
