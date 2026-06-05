"use client";

import { motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";

const DISH_CATEGORIES = {
  entradas: [
    {
      name: "Vieiras al Citrus",
      price: "26 €",
      description: "Vieiras de Galicia braseadas, emulsión de yuzu, gelatina de granada de nuestra huerta y hojas tiernas de rábano silvestre.",
    },
    {
      name: "Tartar de Ternera Trufado",
      price: "28 €",
      description: "Solomillo picado a cuchillo, emulsión de yema curada en koji, trufa negra de invierno rallada al momento y crujientes de pan de masa madre.",
    },
    {
      name: "Flores de Calabacín Rellenas",
      price: "24 €",
      description: "Flor de calabacín tempurizada, rellena de mousse de queso de cabra artesanal ahumado, bañada en miel orgánica de brezo.",
    },
  ],
  principales: [
    {
      name: "Pato Glaseado AURA",
      price: "42 €",
      description: "Pechuga de pato de granja glaseada con reducción de bayas silvestres y vino tinto, puré cremoso de chirivía y mini raíces asadas al tomillo.",
    },
    {
      name: "Rodaballo Salvaje en Espuma",
      price: "45 €",
      description: "Filete de rodaballo a la plancha, hinojo marino salteado, emulsión caliente de mantequilla blanca al azafrán y aire salino de mar.",
    },
    {
      name: "Lomo de Cordero Ahumado",
      price: "44 €",
      description: "Cordero lechal ahumado con madera de sarmiento, costra de hierbas finas, jugo concentrado de sus huesos y setas de temporada salteadas.",
    },
  ],
  postres: [
    {
      name: "Esfera Dorada",
      price: "18 €",
      description: "Mousse ligera de chocolate amargo 70% encerrada en una esfera de cacao con pan de oro, fundida con salsa caliente de caramelo salado a la mesa.",
    },
    {
      name: "Bosque Cremoso",
      price: "16 €",
      description: "Praliné de avellanas del bosque, bizcocho aireado de té matcha, texturas de frambuesas silvestres y un sutil aroma a humo de pino.",
    },
    {
      name: "Naranja & Azafrán",
      price: "15 €",
      description: "Crema desestructurada de cítricos maduros infusionados con hebras de azafrán local, sorbete de naranja sanguina y teja crujiente de miel.",
    },
  ],
};

const SIGNATURE_DISHES = [
  {
    title: "Vieiras al Citrus",
    category: "ENTRADA DE AUTOR",
    image: "/images/starter_dish.png",
    inspiration: "Inspirado en las costas rocosas del norte de España. Buscamos el equilibrio perfecto entre la cremosidad de la vieira y la acidez punzante del yuzu.",
  },
  {
    title: "Pato Glaseado AURA",
    category: "PLATO PRINCIPAL FIRMA",
    image: "/images/main_dish.png",
    inspiration: "Una reinterpretación del pato clásico de origen forestal. El puré de chirivía aporta un contrapunto dulce y terroso a la suntuosidad de la carne.",
  },
  {
    title: "Esfera Dorada",
    category: "POSTRE SENSORIAL",
    image: "/images/dessert_dish.png",
    inspiration: "Diseñado para despertar el sentido de la expectación. La interacción visual al fundirse el chocolate representa la efimeridad del sabor.",
  },
];

export function MenuSection() {
  return (
    <section
      id="carta"
      className="relative bg-[#0d0d0e] text-stone-200 py-24 md:py-36 overflow-hidden px-6 md:px-12"
    >
      {/* Soft gradient backgrounds */}
      <div className="absolute top-0 right-0 w-[45vw] h-[45vw] rounded-full bg-[#c5a880]/3 opacity-15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[45vw] h-[45vw] rounded-full bg-stone-900 opacity-20 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Title */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-end">
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 mb-4"
            >
              <span className="h-[1px] w-8 bg-[#c5a880]" />
              <span className="text-xs font-sans tracking-[0.3em] text-[#c5a880] uppercase font-semibold">
                La Propuesta
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-4xl sm:text-6xl tracking-tight leading-[1] uppercase"
            >
              Carta de <br />
              <span className="font-serif italic font-light text-[#c5a880] lowercase tracking-wide">
                temporada
              </span>
            </motion.h2>
          </div>
          <div className="lg:col-span-6 lg:pl-12">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-stone-400 text-sm md:text-base font-light font-sans leading-relaxed"
            >
              Nuestra carta muta orgánicamente con los solsticios. Presentamos una selección de creaciones diseñadas para armonizar sabor, textura y estimulación visual.
            </motion.p>
          </div>
        </div>

        {/* Traditional Menu with Tabs Layout (Asymmetric split grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-28">
          {/* Left Column: Menu Items Tabs (Spans 7 cols on lg) */}
          <div className="lg:col-span-7">
            <Tabs defaultValue="entradas" className="w-full flex flex-col items-start">
              {/* Customized Radix TabsList */}
              <TabsList className="bg-transparent border-b border-stone-800 w-full justify-start rounded-none h-auto p-0 mb-10 gap-8 overflow-x-auto no-scrollbar">
                <TabsTrigger
                  value="entradas"
                  className="data-[state=active]:text-[#c5a880] data-[state=active]:border-b-2 data-[state=active]:border-[#c5a880] border-transparent rounded-none px-0 pb-4 pt-1 font-sans text-xs tracking-[0.25em] font-semibold text-stone-500 uppercase transition-all hover:text-stone-300 bg-transparent dark:bg-transparent cursor-pointer"
                >
                  Entradas
                </TabsTrigger>
                <TabsTrigger
                  value="principales"
                  className="data-[state=active]:text-[#c5a880] data-[state=active]:border-b-2 data-[state=active]:border-[#c5a880] border-transparent rounded-none px-0 pb-4 pt-1 font-sans text-xs tracking-[0.25em] font-semibold text-stone-500 uppercase transition-all hover:text-stone-300 bg-transparent dark:bg-transparent cursor-pointer"
                >
                  Principales
                </TabsTrigger>
                <TabsTrigger
                  value="postres"
                  className="data-[state=active]:text-[#c5a880] data-[state=active]:border-b-2 data-[state=active]:border-[#c5a880] border-transparent rounded-none px-0 pb-4 pt-1 font-sans text-xs tracking-[0.25em] font-semibold text-stone-500 uppercase transition-all hover:text-stone-300 bg-transparent dark:bg-transparent cursor-pointer"
                >
                  Postres
                </TabsTrigger>
              </TabsList>

              {/* Starters Content */}
              <TabsContent value="entradas" className="w-full flex flex-col gap-10">
                {DISH_CATEGORIES.entradas.map((dish, index) => (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    key={dish.name}
                    className="group/item cursor-default"
                  >
                    <div className="flex justify-between items-baseline gap-4">
                      <h4 className="font-serif text-lg md:text-xl text-stone-200 group-hover/item:text-[#c5a880] transition-colors duration-300">
                        {dish.name}
                      </h4>
                      <div className="flex-grow border-b border-dotted border-stone-800 mx-2 group-hover/item:border-[#c5a880]/30 transition-colors duration-300" />
                      <span className="font-serif text-[#c5a880] text-sm md:text-base font-light tracking-wide">
                        {dish.price}
                      </span>
                    </div>
                    <p className="text-xs text-stone-400 mt-2 font-sans font-light leading-relaxed max-w-[90%]">
                      {dish.description}
                    </p>
                  </motion.div>
                ))}
              </TabsContent>

              {/* Mains Content */}
              <TabsContent value="principales" className="w-full flex flex-col gap-10">
                {DISH_CATEGORIES.principales.map((dish, index) => (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    key={dish.name}
                    className="group/item cursor-default"
                  >
                    <div className="flex justify-between items-baseline gap-4">
                      <h4 className="font-serif text-lg md:text-xl text-stone-200 group-hover/item:text-[#c5a880] transition-colors duration-300">
                        {dish.name}
                      </h4>
                      <div className="flex-grow border-b border-dotted border-stone-800 mx-2 group-hover/item:border-[#c5a880]/30 transition-colors duration-300" />
                      <span className="font-serif text-[#c5a880] text-sm md:text-base font-light tracking-wide">
                        {dish.price}
                      </span>
                    </div>
                    <p className="text-xs text-stone-400 mt-2 font-sans font-light leading-relaxed max-w-[90%]">
                      {dish.description}
                    </p>
                  </motion.div>
                ))}
              </TabsContent>

              {/* Desserts Content */}
              <TabsContent value="postres" className="w-full flex flex-col gap-10">
                {DISH_CATEGORIES.postres.map((dish, index) => (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    key={dish.name}
                    className="group/item cursor-default"
                  >
                    <div className="flex justify-between items-baseline gap-4">
                      <h4 className="font-serif text-lg md:text-xl text-stone-200 group-hover/item:text-[#c5a880] transition-colors duration-300">
                        {dish.name}
                      </h4>
                      <div className="flex-grow border-b border-dotted border-stone-800 mx-2 group-hover/item:border-[#c5a880]/30 transition-colors duration-300" />
                      <span className="font-serif text-[#c5a880] text-sm md:text-base font-light tracking-wide">
                        {dish.price}
                      </span>
                    </div>
                    <p className="text-xs text-stone-400 mt-2 font-sans font-light leading-relaxed max-w-[90%]">
                      {dish.description}
                    </p>
                  </motion.div>
                ))}
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Column: Mini Info Card (Spans 5 cols on lg) - Breaks regular template alignment */}
          <div className="lg:col-span-5 flex flex-col justify-start lg:pl-12 lg:border-l border-stone-800/80">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-stone-900/40 p-8 border border-stone-800 flex flex-col gap-6"
            >
              <h3 className="font-serif text-xl tracking-wide uppercase text-stone-200">
                Maridaje Singular
              </h3>
              <p className="text-xs font-sans text-stone-400 leading-relaxed font-light">
                Disponemos de una bodega curada con más de 250 referencias procedentes de viñedos biodinámicos y pequeños viticultores. 
              </p>
              <p className="text-xs font-sans text-stone-400 leading-relaxed font-light">
                Ofrecemos nuestro <strong>Menú Maridaje AURA</strong> elaborado por nuestro sumiller para complementar cada plato de nuestra carta por <strong>65€ por comensal</strong>.
              </p>
              <div className="border-t border-stone-800 pt-6 mt-2 flex flex-col gap-1">
                <span className="text-[10px] tracking-[0.2em] font-sans text-stone-500 uppercase">
                  Bodega AURA
                </span>
                <span className="font-serif text-[#c5a880] text-sm italic">
                  Vinos orgánicos, fermentaciones naturales y cosechas históricas.
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Signature Dishes Carousel block */}
        <div className="border-t border-stone-800/60 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-12"
          >
            <div>
              <span className="text-xs font-sans tracking-[0.3em] text-[#c5a880] uppercase font-semibold">
                Foco Visual
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl tracking-tight uppercase mt-2">
                Platos Firma
              </h3>
            </div>
            <p className="text-stone-400 text-xs font-sans font-light max-w-xs mt-3 md:mt-0">
              Capturas fotográficas fotorrealistas de nuestras creaciones más icónicas servidas esta temporada.
            </p>
          </motion.div>

          {/* Embla Carousel wrapper */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="px-0 md:px-12 relative"
          >
            <Carousel opts={{ align: "start", loop: true }} className="w-full">
              <CarouselContent className="-ml-6">
                {SIGNATURE_DISHES.map((dish) => (
                  <CarouselItem key={dish.title} className="pl-6 md:basis-1/2 lg:basis-1/3">
                    <div className="flex flex-col bg-stone-900/30 border border-stone-800/80 overflow-hidden shadow-xl group cursor-default">
                      {/* Image container */}
                      <div className="relative aspect-[4/3] w-full overflow-hidden">
                        <Image
                          src={dish.image}
                          alt={dish.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute top-4 left-4 bg-[#0b0b0c]/80 backdrop-blur-sm border border-[#c5a880]/30 px-3 py-1">
                          <span className="text-[9px] tracking-[0.2em] font-sans text-[#c5a880] font-semibold">
                            {dish.category}
                          </span>
                        </div>
                      </div>
                      {/* Text info */}
                      <div className="p-6 flex flex-col gap-3">
                        <h4 className="font-serif text-lg tracking-wide uppercase text-stone-100 group-hover:text-[#c5a880] transition-colors duration-300">
                          {dish.title}
                        </h4>
                        <p className="text-[11px] font-sans text-stone-400 leading-relaxed font-light">
                          {dish.inspiration}
                        </p>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="hidden md:flex justify-end gap-3 mt-8">
                <CarouselPrevious className="static translate-y-0 text-stone-400 border-stone-800 hover:border-[#c5a880] hover:text-[#c5a880] bg-transparent hover:bg-transparent rounded-none" />
                <CarouselNext className="static translate-y-0 text-stone-400 border-stone-800 hover:border-[#c5a880] hover:text-[#c5a880] bg-transparent hover:bg-transparent rounded-none" />
              </div>
            </Carousel>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
