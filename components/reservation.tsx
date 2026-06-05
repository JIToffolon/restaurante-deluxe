"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarIcon, Loader2, Sparkles, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Dialog, DialogContent } from "@/components/ui/dialog";

// Native spanish date formatting
const formatDate = (date?: Date) => {
  if (!date) return "Seleccione fecha";
  return new Intl.DateTimeFormat("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
};

export function ReservationSection() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [diners, setDiners] = useState<string>("");
  const [timeSlot, setTimeSlot] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [ticketId, setTicketId] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !diners || !timeSlot || !name || !email || !phone) {
      alert("Por favor rellene todos los campos obligatorios.");
      return;
    }

    setIsSubmitting(true);

    // Simulate luxury API call delay
    setTimeout(() => {
      setIsSubmitting(false);
      // Generate a random ticket ID
      const randomId = `AURA-${Math.floor(1000 + Math.random() * 9000)}-${date.getFullYear().toString().slice(-2)}${(date.getMonth() + 1).toString().padStart(2, "0")}${date.getDate().toString().padStart(2, "0")}`;
      setTicketId(randomId);
      setShowSuccessDialog(true);
    }, 1500);
  };

  const handleReset = () => {
    setDate(undefined);
    setDiners("");
    setTimeSlot("");
    setName("");
    setEmail("");
    setPhone("");
    setShowSuccessDialog(false);
  };

  return (
    <section
      id="reservas"
      className="relative bg-[#f7f4f0] text-stone-950 py-24 md:py-36 overflow-hidden px-6 md:px-12 border-t border-stone-200"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Side: Editorial Image Container (Spans 6 cols on lg) */}
          <div className="lg:col-span-6 relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5] w-full overflow-hidden shadow-2xl border border-stone-300">
            <Image
              src="/images/restaurant_interior.png"
              alt="Salón Principal AURA"
              fill
              className="object-cover"
            />
            {/* Dark editorial gradient overlay inside image */}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 via-transparent to-stone-950/25" />

            {/* Overlap coordinates */}
            <div className="absolute left-6 top-6 text-white text-[10px] tracking-[0.25em] font-sans opacity-85 select-none uppercase">
              Salón Principal / AURA
            </div>
          </div>

          {/* Right Side: The Booking Form Card (Spans 6 cols on lg) */}
          <div className="lg:col-span-6 relative z-20 flex justify-center lg:justify-start">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:-translate-x-12 bg-[#0d0d0e] text-stone-200 p-8 md:p-10 border border-[#c5a880]/15 shadow-2xl flex flex-col"
            >
              <div className="flex items-center gap-4 mb-4">
                <span className="h-[1px] w-8 bg-[#c5a880]" />
                <span className="text-xs font-sans tracking-[0.3em] text-[#c5a880] uppercase font-semibold">
                  Reservaciones
                </span>
              </div>

              <h2 className="font-serif text-3xl md:text-4xl tracking-tight uppercase mb-8 text-stone-100">
                Asegure su <br />
                <span className="font-serif italic font-light text-[#c5a880] lowercase tracking-wide">
                  experiencia
                </span>
              </h2>

              {/* Form */}
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                {/* Diners & Time Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Diners Select */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] tracking-[0.2em] font-sans text-stone-400 uppercase font-semibold">
                      Comensales *
                    </label>
                    <Select value={diners} onValueChange={setDiners}>
                      <SelectTrigger className="w-full bg-transparent border-0 border-b border-stone-800 rounded-none h-11 px-0 text-stone-200 placeholder-stone-600 focus:ring-0 focus:border-[#c5a880] transition-colors font-sans text-sm focus:outline-none dark:bg-transparent cursor-pointer">
                        <SelectValue placeholder="Seleccione número" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#0d0d0e] border border-[#c5a880]/15 text-stone-200 rounded-none focus:outline-none">
                        <SelectItem className="cursor-pointer font-sans" value="1">1 Comensal</SelectItem>
                        <SelectItem className="cursor-pointer font-sans" value="2">2 Comensales</SelectItem>
                        <SelectItem className="cursor-pointer font-sans" value="3">3 Comensales</SelectItem>
                        <SelectItem className="cursor-pointer font-sans" value="4">4 Comensales</SelectItem>
                        <SelectItem className="cursor-pointer font-sans" value="5">5 Comensales</SelectItem>
                        <SelectItem className="cursor-pointer font-sans" value="6">6 Comensales o más</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Time Select */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] tracking-[0.2em] font-sans text-stone-400 uppercase font-semibold">
                      Hora de Reserva *
                    </label>
                    <Select value={timeSlot} onValueChange={setTimeSlot}>
                      <SelectTrigger className="w-full bg-transparent border-0 border-b border-stone-800 rounded-none h-11 px-0 text-stone-200 placeholder-stone-600 focus:ring-0 focus:border-[#c5a880] transition-colors font-sans text-sm focus:outline-none dark:bg-transparent cursor-pointer">
                        <SelectValue placeholder="Seleccione turno" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#0d0d0e] border border-[#c5a880]/15 text-stone-200 rounded-none focus:outline-none">
                        <SelectItem className="cursor-pointer font-sans" value="13:30">Almuerzo - 13:30</SelectItem>
                        <SelectItem className="cursor-pointer font-sans" value="14:00">Almuerzo - 14:00</SelectItem>
                        <SelectItem className="cursor-pointer font-sans" value="14:30">Almuerzo - 14:30</SelectItem>
                        <SelectItem className="cursor-pointer font-sans" value="20:30">Cena - 20:30</SelectItem>
                        <SelectItem className="cursor-pointer font-sans" value="21:00">Cena - 21:00</SelectItem>
                        <SelectItem className="cursor-pointer font-sans" value="21:30">Cena - 21:30</SelectItem>
                        <SelectItem className="cursor-pointer font-sans" value="22:00">Cena - 22:00</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Date Picker using shadcn Popover & Calendar */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] tracking-[0.2em] font-sans text-stone-400 uppercase font-semibold">
                    Fecha de la Experiencia *
                  </label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <button
                        type="button"
                        className="flex items-center justify-between w-full bg-transparent border-b border-stone-800 py-3 text-left font-sans text-sm text-stone-200 placeholder-stone-600 hover:border-[#c5a880] transition-colors cursor-pointer focus:outline-none"
                      >
                        <span>{date ? formatDate(date) : "Seleccione fecha"}</span>
                        <CalendarIcon className="h-4 w-4 text-stone-500" />
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 rounded-none border border-[#c5a880]/15 bg-[#0d0d0e] text-stone-200" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                        className="rounded-none bg-[#0d0d0e] p-3 text-stone-200 border-0"
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                {/* Personal Information Inputs */}
                <div className="flex flex-col gap-4">
                  {/* Name Input */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] tracking-[0.2em] font-sans text-stone-400 uppercase font-semibold">
                      Nombre Completo *
                    </label>
                    <Input
                      type="text"
                      placeholder="Ej. Sofía Alarcón"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="bg-transparent border-0 border-b border-stone-800 rounded-none h-11 px-0 text-stone-200 placeholder-stone-700 focus:ring-0 focus:border-[#c5a880] transition-colors font-sans text-sm focus:outline-none focus:bg-transparent active:bg-transparent"
                    />
                  </div>

                  {/* Email & Phone Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Email Input */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] tracking-[0.2em] font-sans text-stone-400 uppercase font-semibold">
                        Correo Electrónico *
                      </label>
                      <Input
                        type="email"
                        placeholder="sofia@ejemplo.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="bg-transparent border-0 border-b border-stone-800 rounded-none h-11 px-0 text-stone-200 placeholder-stone-700 focus:ring-0 focus:border-[#c5a880] transition-colors font-sans text-sm focus:outline-none focus:bg-transparent"
                      />
                    </div>

                    {/* Phone Input */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] tracking-[0.2em] font-sans text-stone-400 uppercase font-semibold">
                        Teléfono Móvil *
                      </label>
                      <Input
                        type="tel"
                        placeholder="+34 600 000 000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        className="bg-transparent border-0 border-b border-stone-800 rounded-none h-11 px-0 text-stone-200 placeholder-stone-700 focus:ring-0 focus:border-[#c5a880] transition-colors font-sans text-sm focus:outline-none focus:bg-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* Policy terms indicator */}
                <p className="text-[10px] text-stone-500 font-sans leading-normal font-light">
                  * Al completar la reserva, acepta que nos pondremos en contacto vía telefónica 24 horas antes para re-confirmar su asistencia.
                </p>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-4 w-full py-4 bg-[#c5a880] hover:bg-[#bfa278] text-[#0d0d0e] font-sans text-xs tracking-[0.25em] font-bold transition-all duration-300 rounded-none flex items-center justify-center gap-2 hover:scale-[1.01] cursor-pointer shadow-lg disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      PROCESANDO...
                    </>
                  ) : (
                    "SOLICITAR RESERVACIÓN"
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Success Dialog showing personalized ticket */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="p-0 bg-[#0d0d0e] text-stone-200 border border-[#c5a880]/30 rounded-none max-w-md w-[calc(100%-2rem)] overflow-hidden shadow-2xl">
          {/* Header Graphic */}
          <div className="bg-[#c5a880] text-[#0d0d0e] p-6 text-center flex flex-col items-center gap-2 relative">
            <CheckCircle2 className="w-10 h-10" />
            <h3 className="font-serif text-2xl tracking-wider font-semibold uppercase">
              Reserva Confirmada
            </h3>
            <p className="text-[10px] tracking-[0.15em] font-sans font-bold opacity-80 uppercase">
              AURA - Cocina de Autor
            </p>
            {/* Decora-cut circles at bottom of banner for ticket style */}
            <div className="absolute bottom-[-6px] left-0 right-0 flex justify-between px-4">
              {[...Array(15)].map((_, i) => (
                <div key={i} className="w-3 h-3 rounded-full bg-[#0d0d0e]" />
              ))}
            </div>
          </div>

          {/* Ticket Information */}
          <div className="p-8 flex flex-col gap-6 relative">
            {/* Ticket Border & Deco */}
            <div className="flex flex-col gap-1 pb-4 border-b border-dashed border-stone-800">
              <span className="text-[9px] tracking-[0.2em] font-sans text-stone-500 uppercase">
                Código de Reserva
              </span>
              <span className="font-mono text-lg font-bold text-[#c5a880]">
                {ticketId}
              </span>
            </div>

            {/* Main stats layout */}
            <div className="grid grid-cols-2 gap-y-5 gap-x-4">
              <div>
                <span className="text-[9px] tracking-[0.2em] font-sans text-stone-500 uppercase">
                  Anfitrión
                </span>
                <p className="font-serif text-stone-200 text-sm mt-0.5 truncate">{name}</p>
              </div>
              <div>
                <span className="text-[9px] tracking-[0.2em] font-sans text-stone-500 uppercase">
                  Mesa para
                </span>
                <p className="font-serif text-stone-200 text-sm mt-0.5">
                  {diners} {parseInt(diners) === 1 ? "Persona" : "Personas"}
                </p>
              </div>
              <div>
                <span className="text-[9px] tracking-[0.2em] font-sans text-stone-500 uppercase">
                  Fecha
                </span>
                <p className="font-serif text-stone-200 text-sm mt-0.5">
                  {date ? date.toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" }) : ""}
                </p>
              </div>
              <div>
                <span className="text-[9px] tracking-[0.2em] font-sans text-stone-500 uppercase">
                  Turno
                </span>
                <p className="font-serif text-stone-200 text-sm mt-0.5">{timeSlot} hs</p>
              </div>
            </div>

            {/* QR Mock and Details */}
            <div className="flex flex-col items-center justify-center gap-4 bg-stone-900/40 border border-stone-800/60 p-6 mt-2 relative">
              <div className="w-24 h-24 relative p-1.5 bg-[#f7f4f0] border border-[#c5a880]/30 select-none">
                {/* SVG mock QR Code */}
                <svg viewBox="0 0 100 100" className="w-full h-full fill-stone-950">
                  <path d="M5,5 h30 v30 h-30 z M15,15 h10 v10 h-10 z" />
                  <path d="M65,5 h30 v30 h-30 z M75,15 h10 v10 h-10 z" />
                  <path d="M5,65 h30 v30 h-30 z M15,75 h10 v10 h-10 z" />
                  <path d="M45,15 h10 v15 h-10 z M45,45 h15 v10 h-15 z M15,45 h15 v10 h-15 z" />
                  <path d="M75,45 h15 v25 h-15 z M75,80 h10 v10 h-10 z M45,75 h15 v10 h-15 z" />
                  <path d="M45,60 h10 v10 h-10 z M60,60 h10 v10 h-10 z M60,75 h10 v15 h-10 z" />
                </svg>
              </div>
              <span className="text-[8px] tracking-[0.3em] font-mono text-stone-500 text-center uppercase">
                Presente este boleto digital al llegar
              </span>
            </div>

            {/* Confirmation details */}
            <p className="text-[11px] text-stone-400 font-sans leading-relaxed text-center font-light px-2 mt-2">
              Se ha enviado un recibo a <strong className="text-stone-300">{email}</strong>. Por favor, asegúrese de tener su línea de teléfono activa para la reconfirmación.
            </p>

            {/* Dialog Footer close */}
            <button
              onClick={handleReset}
              className="w-full mt-4 py-3 bg-stone-800 hover:bg-[#c5a880] text-stone-300 hover:text-[#0d0d0e] transition-colors rounded-none font-sans text-xs tracking-[0.2em] font-semibold cursor-pointer"
            >
              CERRAR COMPROBANTE
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
