"use client";

import { useState } from "react";

const contactItems = [
  { icon: "📞", text: "+54 9 2664 250349" },

 { icon: "📞", text: "+54 9 2664 846784" },
  { icon: "📧", text: "contacto@homeviviendas.com" },
  { icon: "🕐", text: "Lun – Sáb: 8:00 am – 6:00 pm" },
];

export default function Contacto() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    (e.target as HTMLFormElement).reset();
  };

  const inputClass =
    "w-full bg-white/5 border border-white/10 text-white/80 placeholder:text-white/25 px-4 py-3.5 text-[0.9rem] font-dm outline-none focus:border-gold transition-colors duration-200";

  return (
    <section id="contacto" className="py-24 px-6 bg-charcoal">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">

        {/* Info */}
        <div>
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="block w-7 h-px bg-gold-light" />
            <span className="text-gold-light text-[0.72rem] font-semibold tracking-[0.18em] uppercase">
              Hablemos
            </span>
          </div>
          <h2 className="font-cormorant font-light text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.15] text-cream mb-6">
            Comienza tu <em className="italic text-gold-light">proyecto hoy</em>
          </h2>
          <p className="text-white/50 text-base leading-[1.8] mb-8">
            Estamos listos para ayudarte a encontrar o construir el hogar de tus sueños.
            Nuestro equipo de asesores te acompañará en cada paso del camino.
          </p>
          <div className="flex flex-col gap-5">
            {contactItems.map((c) => (
              <div key={c.text} className="flex items-center gap-4 text-white/65 text-[0.92rem]">
                <div className="w-10 h-10 border border-white/12 flex items-center justify-center shrink-0 text-base">
                  {c.icon}
                </div>
                {c.text}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-white/45 text-[0.72rem] font-semibold tracking-[0.1em] uppercase">
                Nombre
              </label>
              <input type="text" placeholder="Tu nombre completo" className={inputClass} required />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-white/45 text-[0.72rem] font-semibold tracking-[0.1em] uppercase">
                Teléfono
              </label>
              <input type="tel" placeholder="+54 9 2664 000000" className={inputClass} />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-white/45 text-[0.72rem] font-semibold tracking-[0.1em] uppercase">
              Correo electrónico
            </label>
            <input type="email" placeholder="tucorreo@ejemplo.com" className={inputClass} required />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-white/45 text-[0.72rem] font-semibold tracking-[0.1em] uppercase">
              Tipología de interés
            </label>
            <select
              className={inputClass} 
              style={{ colorScheme: "dark", color: "gray" }}
              defaultValue=""
            >
              <option value="" disabled>Selecciona una opción</option>
              <option value="clasica">Casa Clásica</option>
              <option value="moderna">Casa Moderna</option>
              <option value="campestre">Casa Campestre</option>
              <option value="indefinido">Aún no lo sé</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-white/45 text-[0.72rem] font-semibold tracking-[0.1em] uppercase">
              Mensaje
            </label>
            <textarea
              rows={4}
              placeholder="Cuéntanos sobre tu proyecto o consulta..."
              className={`${inputClass} resize-y`}
            />
          </div>

          <button
            type="submit"
            className={`w-full py-4 font-dm text-[0.82rem] font-bold tracking-[0.1em] uppercase transition-colors duration-200 ${
              submitted
                ? "bg-[#5a8a5a] text-white cursor-default"
                : "bg-gold text-dark hover:bg-gold-light"
            }`}
          >
            {submitted ? "✓ Mensaje enviado — te contactaremos pronto" : "Enviar mensaje →"}
          </button>
        </form>
      </div>
    </section>
  );
}
