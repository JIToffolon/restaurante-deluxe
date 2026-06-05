"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "EL ORIGEN", href: "#origen" },
  { label: "LA CARTA", href: "#carta" },
  { label: "RESERVAS", href: "#reservas" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#0b0b0c]/80 backdrop-blur-md border-b border-white/5 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="text-stone-100 font-serif text-2xl md:text-3xl tracking-[0.35em] hover:text-[#c5a880] transition-colors"
          >
            AURA
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-12">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleScrollTo(e, item.href)}
                className="text-stone-300 hover:text-stone-100 text-xs tracking-[0.25em] transition-colors relative group font-sans font-medium"
              >
                {item.label}
                <span className="absolute left-0 bottom-[-4px] w-0 h-[1px] bg-[#c5a880] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Desktop Call to Action */}
          <div className="hidden md:block">
            <a
              href="#reservas"
              onClick={(e) => handleScrollTo(e, "#reservas")}
              className="relative px-6 py-2.5 text-xs tracking-[0.2em] font-sans font-medium text-stone-100 border border-[#c5a880]/30 hover:border-[#c5a880] transition-colors rounded-none overflow-hidden group inline-block"
            >
              <span className="absolute inset-0 bg-[#c5a880] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out -z-10" />
              <span className="group-hover:text-[#0b0b0c] transition-colors duration-300">
                RESERVAR MESA
              </span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-stone-200 hover:text-stone-100 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#0b0b0c] flex flex-col justify-center items-center gap-10"
          >
            {NAV_ITEMS.map((item, idx) => (
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                key={item.label}
                href={item.href}
                onClick={(e) => handleScrollTo(e, item.href)}
                className="text-stone-200 hover:text-[#c5a880] font-serif text-3xl tracking-[0.2em] transition-colors"
              >
                {item.label}
              </motion.a>
            ))}
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              href="#reservas"
              onClick={(e) => handleScrollTo(e, "#reservas")}
              className="mt-6 px-8 py-3 text-sm tracking-[0.2em] font-sans text-stone-100 border border-[#c5a880] rounded-none hover:bg-[#c5a880] hover:text-[#0b0b0c] transition-all"
            >
              RESERVAR MESA
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
