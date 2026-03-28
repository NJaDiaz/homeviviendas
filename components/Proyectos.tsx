"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";

const projects = [
  {
    name: "Residencial Las Palmas",
    location: "Merlo, San Luis",
    img: "/img/proyectos/1.jpg",
  },
  {
    name: "Villa del Sol",
    location: "Bogotá, Cundinamarca",
    img: "/img/proyectos/2.jpg",
  },
  {
    name: "Senderos del Campo",
    location: "Merlo, San Luis",
    img: "/img/proyectos/4.jpg",
  },
  {
    name: "Montaña Verde",
    location: "Tras Las Sierras, Cordoba",
    img: "/img/proyectos/5.jpg",
  },
  {
    name: "Portal del Bosque",
    location: "Potrero de los Funes, San Luis",
    img: "/img/proyectos/6.jpg",
  },
  {
    name: "Hacienda Santa Rosa",
    location: "Cordoba",
    img: "/img/proyectos/8.jpg",
  },
];

export default function Proyectos() {
  const [cur, setCur] = useState(0);
  const [visible, setVisible] = useState(1);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startX = useRef(0);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setVisible(1);
      else if (window.innerWidth < 1024) setVisible(2);
      else setVisible(3);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const max = Math.max(0, projects.length - visible);

  const go = (dir: number) => {
    setCur((prev) => {
      const next = prev + dir;
      if (next > max) return 0;
      if (next < 0) return max;
      return next;
    });
  };

  const startAuto = () => {
    if (window.innerWidth < 768) return;
    timerRef.current = setInterval(() => {
      setCur((prev) => (prev >= max ? 0 : prev + 1));
    }, 3500);
  };

  useEffect(() => {
    startAuto();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [max]);

  const pause = () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const resume = () => startAuto();

  const onTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const diff = startX.current - e.changedTouches[0].clientX;
    if (diff > 50) go(1);
    if (diff < -50) go(-1);
  };

  const progress = max === 0 ? 100 : (cur / max) * 100;

  return (
    <section id="proyectos" className="py-24 px-6 bg-cream">
      <div className="max-w-6xl mx-auto">
        <div className="inline-flex items-center gap-3 mb-4">
          <span className="block w-7 h-px bg-terra" />
          <span className="text-terra text-[0.72rem] font-semibold tracking-[0.18em] uppercase">
            Portafolio
          </span>
        </div>

        <h2 className="font-cormorant font-light text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.15] text-charcoal mb-10">
          Algunos de nuestros <em className="italic text-terra">proyectos</em>
        </h2>

        <div
          className="overflow-hidden"
          onMouseEnter={pause}
          onMouseLeave={resume}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{
              transform: `translateX(-${cur * (100 / visible)}%)`,
            }}
          >
            {projects.map((p, i) => (
              <div
                key={i}
                className="px-2 md:px-3 flex-shrink-0"
                style={{ minWidth: `calc(100% / ${visible})` }}
              >
                <div className="relative overflow-hidden group cursor-pointer rounded-xl">
                  <div className="relative w-full aspect-[4/5] md:aspect-[3/4]">
                    <Image
                      src={p.img}
                      alt={p.name}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-5">
                    <div className="text-white font-cormorant text-[1.2rem]">
                      {p.name}
                    </div>
                    <div className="text-white/80 text-[0.75rem] tracking-wide">
                      {p.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={() => go(-1)}
            className="w-12 h-12 rounded-full border border-sand hover:bg-terra hover:border-terra flex items-center justify-center transition-all shadow-sm group"
          >
            <ChevronLeftIcon className="w-5 h-5 text-charcoal group-hover:text-white" />
          </button>

          <div className="relative flex-1 max-w-[12rem] h-[2px] bg-sand">
            <div
              className="absolute left-0 top-0 bottom-0 bg-terra transition-all duration-500 rounded-full"
              style={{ width: `${Math.max(10, progress)}%` }}
            />
          </div>

          <button
            onClick={() => go(1)}
            className="w-12 h-12 rounded-full border border-sand hover:bg-terra hover:border-terra flex items-center justify-center transition-all shadow-sm group"
          >
            <ChevronRightIcon className="w-5 h-5 text-charcoal group-hover:text-white" />
          </button>
        </div>
      </div>
    </section>
  );
}