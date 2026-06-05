"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function ChefSection() {
  return (
    <section
      id="origen"
      className="relative bg-[#f7f4f0] text-stone-950 py-24 md:py-36 overflow-hidden px-6 md:px-12"
    >
      {/* Decorative background gridlines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none select-none">
        <div className="max-w-7xl mx-auto h-full w-full border-x border-stone-950 flex justify-between">
          <div className="w-[1px] h-full bg-stone-950/20" />
          <div className="w-[1px] h-full bg-stone-950/20" />
          <div className="w-[1px] h-full bg-stone-950/20" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        {/* Left Side: Editorial Typography & Philosophy (Spans 5 cols on lg) */}
        <div className="lg:col-span-5 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-6"
          >
            <span className="h-[1px] w-8 bg-[#c5a880]" />
            <span className="text-xs font-sans tracking-[0.3em] text-[#c5a880] uppercase font-semibold">
              El Creador
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl sm:text-6xl tracking-tight leading-[1] uppercase mb-8"
          >
            Filosofía <br />
            <span className="font-serif italic font-light text-[#c5a880] lowercase tracking-wide">
              del
            </span>{" "}
            Fuego
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-stone-700 text-sm md:text-base leading-relaxed font-light font-sans mb-6 max-w-prose"
          >
            Nacido entre los aromas de la cocina de su abuela y perfeccionado en las cocinas más galardonadas de Europa, el <strong>Chef Daniel Espinosa</strong> concibe la gastronomía como un arte efímero pero indeleble.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-stone-600 text-sm leading-relaxed font-light font-sans mb-8 max-w-prose"
          >
            Su enfoque radica en el respeto absoluto al productor local y en la deconstrucción de recetas tradicionales mediante técnicas contemporáneas como la crioconcentración y la cocina molecular pasiva. Cada plato en AURA representa un capítulo de su propia historia.
          </motion.p>

          {/* Golden Highlight Stats */}
          <div className="grid grid-cols-2 gap-8 w-full border-t border-stone-300 pt-8 mt-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h3 className="font-serif text-3xl font-light text-[#c5a880] tracking-wide">100%</h3>
              <p className="text-[10px] tracking-[0.2em] uppercase font-sans text-stone-500 mt-1">
                Ingredientes Orgánicos locales
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <h3 className="font-serif text-3xl font-light text-[#c5a880] tracking-wide">3 Estrellas</h3>
              <p className="text-[10px] tracking-[0.2em] uppercase font-sans text-stone-500 mt-1">
                De inspiración culinaria global
              </p>
            </motion.div>
          </div>
        </div>

        {/* Right Side: Overlapping Photo and Quote card (Spans 7 cols on lg) */}
        <div className="lg:col-span-7 relative flex justify-center lg:justify-end items-center mt-12 lg:mt-0">
          {/* Asymmetric Image Mask Frame */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-[85%] md:w-[65%] lg:w-[75%] aspect-[3/4] overflow-hidden group shadow-2xl border border-stone-300/40"
          >
            <Image
              src="/images/chef_portrait.png"
              alt="Chef Daniel Espinosa"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>

          {/* Overlapping Quote Card (positioned bottom-left or center-left relative to image) */}
          <motion.div
            initial={{ opacity: 0, y: 50, x: -30 }}
            whileInView={{ opacity: 1, y: 0, x: -10 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute left-0 bottom-8 lg:bottom-16 bg-[#0b0b0c] text-stone-200 p-6 md:p-8 max-w-[280px] md:max-w-[340px] shadow-2xl border border-[#c5a880]/20 flex flex-col gap-4"
          >
            <span className="font-serif text-[#c5a880] text-4xl leading-none font-normal select-none">
              “
            </span>
            <p className="font-serif italic text-sm md:text-base leading-relaxed text-stone-300 font-light -mt-2">
              No creamos platos; capturamos instantes de la naturaleza y memorias de la infancia en bocados de alta costura.
            </p>
            <div className="flex flex-col border-t border-stone-800 pt-3">
              <span className="text-xs font-sans tracking-[0.2em] uppercase font-bold text-stone-200">
                Daniel Espinosa
              </span>
              <span className="text-[10px] font-sans tracking-[0.1em] text-[#c5a880] uppercase mt-0.5">
                Director Culinario, AURA
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
