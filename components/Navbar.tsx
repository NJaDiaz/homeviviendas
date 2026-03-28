"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const navLinks = [
  { href: "#quienes", label: "Nosotros" },
  { href: "#servicios", label: "Servicios" },
  { href: "#tipologias", label: "Tipologías" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-400
        ${scrolled
          ? "bg-dark/88 backdrop-blur-md px-6 md:px-16 py-4"
          : "bg-transparent px-6 md:px-16 py-5"
        }`}
    >
      <Link href="/" className="font-cormorant text-[1.7rem] font-semibold tracking-wide text-white">
        Home<span className="text-gold-light">Viviendas</span>
      </Link>

      <ul className="hidden md:flex gap-9 list-none">
        {navLinks.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className="text-white/80 text-[0.78rem] font-medium tracking-[0.1em] uppercase hover:text-gold-light transition-colors duration-200"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      <button
        className="md:hidden flex flex-col gap-[5px] p-2"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Menú"
      >
        <span className={`block w-6 h-[1.5px] bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[6.5px]" : ""}`} />
        <span className={`block w-6 h-[1.5px] bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
        <span className={`block w-6 h-[1.5px] bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[6.5px]" : ""}`} />
      </button>

      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-dark/95 backdrop-blur-md py-6 flex flex-col items-center gap-6 md:hidden">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-white/80 text-sm font-medium tracking-[0.1em] uppercase hover:text-gold-light transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
