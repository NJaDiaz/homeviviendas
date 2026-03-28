"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";

const tipologias = [
  {
    label: "Chalet Clásico",
    tagline: "Elegancia atemporal",
    desc: "Este encantador chalet es un verdadero tesoro arquitectónico por la rapidez y diseño económico. Su estilo clásico y la elección de materiales de alta calidad lo convierten en un lugar acogedor y lleno de carácter. La estructura de ladrillo visto no solo es estéticamente atractiva, sino también duradera y resistente.",
    features: [
      "1 a 2 habitaciones",
      "1 baño",
      "Cocina-comedor",
    ],
    images: [
      "/img/clasico/1.jpg",
      "/img/clasico/2.jpg",
      "/img/clasico/3.jpg",
      "/img/clasico/4.jpg",
      "/img/clasico/5.jpg",
      "/img/clasico/6.jpg",
      "/img/clasico/7.jpg",
      "/img/clasico/8.jpg",
    ],
  },
  {
    label: "Chalet Minimalista",
    tagline: "Diseño Minimalista",
    desc: "Líneas limpias y espacios abiertos que fusionan el interior con el exterior. Cada centímetro de la casa está optimizado para proporcionar la máxima funcionalidad. con materiales sostenibles y técnicas de construcción modernas, es una solución habitacional que no compromete la calidad ni el diseño. Su estructura resistente y aislamiento térmico de alta eficiencia garantizan un hogar cálido en invierno y fresco en verano, reduciendo los costos de energía.",
    features: [
      "2 habitaciones",
      "2 baños uno de ellos en suite",
      "1 cocina funcional",
      "salón comedor",
    ],
    images: [
     "/img/minimalista/8.jpg",
     "/img/minimalista/F1.png",
     "/img/minimalista/t1.jpg",
     "/img/minimalista/t2.jpg",
     "/img/minimalista/t3.jpg",
    ],
  },
  {
    label: "Chalet Estancia",
    tagline: "Exclusividad y confort",
    desc: "Descubre nuestro exclusivo Chalet Estancia, diseñado para ofrecer el máximo confort y funcionalidad en un entorno espacioso y acogedor. Esta propiedad es ideal para familias que buscan una combinación perfecta de estilo y practicidad. Con acabados de alta calidad se fusionan armoniosamente, creando un espacio ideal para compartir momentos. Diseñado con materiales de primera calidad y una distribución optimizada para proporcionar comodidad y estilo.",
    features: [
      "2 a 3 habitaciones cada una de ellas diseñadas para maximizar el espacio",
      "1 baño diseñado con materiales de primera calidad.",
      "Cocina/Comedor",
    ],
    images: [
      "/img/estancia/2.jpg",
      "/img/estancia/1.jpg",
      "/img/estancia/3.jpg",
      "/img/estancia/5.png",
      "/img/estancia/6.png",
      "/img/estancia/7.png",
    ],
  },
];

function TipoCarousel({ images }: { images: string[] }) {
  const [cur, setCur] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback(
    (n: number) => setCur((prev) => (n + images.length) % images.length),
    [images.length]
  );

  const startAuto = useCallback(() => {
    timerRef.current = setInterval(() => go(cur + 1), 4000);
  }, [cur, go]);


  
const startX = useRef(0);

const onTouchStart = (e: React.TouchEvent) => {
  startX.current = e.touches[0].clientX;
};

const onTouchEnd = (e: React.TouchEvent) => {
  const endX = e.changedTouches[0].clientX;
  const diff = startX.current - endX;

  if (diff > 50) go(cur + 1);
  if (diff < -50) go(cur - 1);
};


  useEffect(() => {
    timerRef.current = setInterval(() => setCur((p) => (p + 1) % images.length), 4000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [images.length]);

  const pause = () => { if (timerRef.current) clearInterval(timerRef.current); };
  const resume = () => { timerRef.current = setInterval(() => setCur((p) => (p + 1) % images.length), 4000); };

  return (
<div
  className="relative overflow-hidden"
  onMouseEnter={pause}
  onMouseLeave={resume}
  onTouchStart={onTouchStart}
  onTouchEnd={onTouchEnd}
>
      <div
        className="flex slides-transition"
        style={{ transform: `translateX(-${cur * 100}%)` }}
      >
        {images.map((src, i) => (
          <div key={i} className="min-w-full relative md:aspect-[4/3] aspect-[1/1]">
            <Image src={src} alt={`Imagen ${i + 1}`} fill className="object-cover" />
          </div>
        ))}
      </div>

      <div className="absolute bottom-4 right-4 flex gap-2">
        <button
          onClick={() => { go(cur - 1); }}
          className="w-12 h-12 md:w-10 md:h-10 bg-white/90 backdrop-blur hover:bg-gold flex items-center justify-center rounded-full shadow"          
          aria-label="Anterior"
        >
          <ChevronLeftIcon className="w-4 h-4" />
        </button>
        <button
          onClick={() => { go(cur + 1); }}
          className="w-12 h-12 md:w-10 md:h-10 bg-white/90 backdrop-blur hover:bg-gold flex items-center justify-center rounded-full shadow"
          aria-label="Siguiente"
        >
          <ChevronRightIcon className="w-4 h-4" />
        </button>
      </div>

      <div className="flex justify-center gap-1.5 mb-4 mt-3">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => { setCur(i); }}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
              i === cur ? "bg-terra scale-[1.4]" : "bg-sand"
            }`}
            aria-label={`Imagen ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Tipologias() {
  const [active, setActive] = useState(0);
  const t = tipologias[active];

  return (
    <section id="tipologias" className="py-24 px-6 bg-warm-white">
      <div className="max-w-6xl mx-auto">
        <div className="inline-flex items-center gap-3 mb-4">
          <span className="block w-7 h-px bg-terra" />
          <span className="text-terra text-[0.72rem] font-semibold tracking-[0.18em] uppercase">
            Tipologías de casas
          </span>
        </div>
        <h2 className="font-cormorant font-light text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.15] text-charcoal mb-8">
          Encuentra tu <em className="italic text-terra">hogar ideal</em>
        </h2>

<div className="flex gap-3 px-2 pb-2 border-b border-sand mb-8 overflow-x-auto no-scrollbar snap-x snap-mandatory">
  {tipologias.map((tp, i) => (
    <button
      key={tp.label}
      onClick={() => setActive(i)}
      className={`snap-start shrink-0 px-5 py-2.5 rounded-full text-[0.78rem] font-semibold tracking-[0.08em] uppercase transition-all duration-200 ${
        active === i
          ? "bg-terra text-white"
          : "bg-sand text-stone hover:bg-terra/20"
      }`}
    >
      {tp.label}
    </button>
  ))}
</div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <TipoCarousel key={active} images={t.images} />

          <div>
            <div className="text-terra text-[0.82rem] font-semibold tracking-[0.1em] uppercase mb-2">
              {t.tagline}
            </div>
            <h3 className="font-cormorant font-light text-[2.4rem] text-charcoal mb-4">
              {t.label}
            </h3>
           <p className="text-stone text-[0.95rem] md:text-[1rem] leading-[1.7] md:leading-[1.85] mb-6">{t.desc}</p>

            <ul className="flex flex-col gap-2.5 mb-8">
              {t.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-[0.88rem] text-charcoal">
                  <span className="block w-5 h-px bg-gold shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            <a
              href="#contacto"
              className="inline-block px-8 py-3.5 bg-charcoal text-cream text-[0.78rem] font-semibold tracking-[0.1em] uppercase hover:bg-terra transition-colors duration-200"
            >
              Consultar disponibilidad
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
