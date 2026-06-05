"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function HeroSection() {
  const handleScrollToReservas = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector("#reservas");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#0b0b0c]">
      {/* Background Image with Ken Burns effect */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/images/hero_dish.png"
          alt="Alta Gastronomía AURA"
          fill
          priority
          className="object-cover opacity-60 animate-kenburns select-none pointer-events-none"
        />
        {/* Soft elegant gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0c] via-[#0b0b0c]/40 to-transparent" />
        <div className="absolute inset-0 bg-[#0b0b0c]/30" />
      </div>

      {/* Main Editorial Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col items-start pt-24">
        {/* Top category marker */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="h-[1px] w-8 bg-[#c5a880]" />
          <span className="text-xs font-sans tracking-[0.4em] text-[#c5a880] uppercase font-semibold">
            Experiencia Gastronómica Única
          </span>
        </motion.div>

        {/* Breathtaking Headline */}
        <div className="overflow-hidden mb-6 max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl sm:text-7xl md:text-9xl tracking-tight leading-[0.9] text-stone-100 uppercase"
          >
            Alquimia <br />
            <span className="font-serif italic font-light text-[#c5a880] lowercase tracking-wide">
              &amp;
            </span>{" "}
            Sentido
          </motion.h1>
        </div>

        {/* Small high-contrast body copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-md md:max-w-lg mb-12"
        >
          <p className="text-sm md:text-base text-stone-300 leading-relaxed font-light tracking-wide font-sans">
            En el corazón de AURA, transformamos ingredientes nativos en poesía comestible. Cada plato es un diálogo íntimo entre la tradición ancestral de nuestra tierra y técnicas de vanguardia.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto"
        >
          <a
            href="#reservas"
            onClick={handleScrollToReservas}
            className="px-8 py-4 bg-[#c5a880] hover:bg-[#bfa278] text-[#0b0b0c] text-xs font-sans tracking-[0.25em] font-bold text-center transition-all duration-300 rounded-none shadow-[0_4px_20px_rgba(197,168,128,0.15)] hover:shadow-[0_4px_30px_rgba(197,168,128,0.3)] hover:scale-[1.02]"
          >
            RESERVAR UNA MESA
          </a>
          <a
            href="#carta"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#carta")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-4 border border-stone-500/30 hover:border-[#c5a880] text-stone-100 hover:text-[#c5a880] text-xs font-sans tracking-[0.25em] font-medium text-center transition-colors duration-300 rounded-none"
          >
            VER MENÚ
          </a>
        </motion.div>
      </div>

      {/* Floating coordinates indicator (Editorial feel) */}
      <div className="absolute right-12 bottom-12 hidden lg:flex flex-col gap-2 items-end z-10 text-[10px] tracking-[0.3em] text-stone-500 font-mono">
        <span>AURA © 2026</span>
        <span>LAT: 40.41678° N / LON: -3.70379° W</span>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3">
        <span className="text-[9px] tracking-[0.3em] text-stone-400 font-sans uppercase">
          Deslizar
        </span>
        <div className="w-[1px] h-12 bg-stone-700/50 relative overflow-hidden">
          <motion.div
            animate={{
              y: ["-100%", "100%"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-0 top-0 w-full h-1/2 bg-[#c5a880]"
          />
        </div>
      </div>
    </section>
  );
}
