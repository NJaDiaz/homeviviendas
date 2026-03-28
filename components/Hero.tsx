import { InstagramIcon, FacebookIcon, ArrowRightIcon } from "./icons";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#2D2118] via-[#1A1612] to-[#3D2B1F]" />
      <div
        className="absolute inset-0 opacity-45 mix-blend-luminosity bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/img/fondos/fondo.webp')",
          backgroundPosition: "center 30%",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-dark/75 via-dark/20 to-transparent" />

      <div className="relative z-10 w-[90%] max-w-6xl px-4 md:px-8 animate-heroIn">
        <div className="inline-flex items-center gap-3 mb-6">
          <span className="block w-10 h-px bg-gold-light" />
          <span className="text-gold-light text-[0.72rem] font-semibold tracking-[0.18em] uppercase">
            Bienvenido a tu nuevo hogar
          </span>
        </div>

        <h1 className="font-cormorant font-light text-[clamp(3rem,6vw,5.5rem)] leading-[1.08] text-white mb-2">
          Descubre el lugar<br />
          donde comienzan<br />
          <em className="italic text-gold-light">tus sueños</em>
        </h1>

        <p className="font-cormorant font-light italic text-[clamp(1.1rem,2.2vw,1.55rem)] text-white/70 mb-10 tracking-wide">
          Construimos hogares que inspiran, espacios que perduran.
        </p>

        <div className="flex flex-wrap items-center gap-8 mb-10">
          <a
            href="#tipologias"
            className="inline-block px-10 py-4 bg-gold text-dark text-[0.82rem] font-bold tracking-[0.1em] uppercase hover:bg-gold-light transition-colors duration-200 hover:-translate-y-0.5 transform"
          >
            Ver Tipologías
          </a>
          <a
            href="#proyectos"
            className="inline-flex items-center gap-2 text-white/80 text-[0.82rem] font-medium tracking-[0.08em] uppercase hover:text-gold-light transition-colors group"
          >
            Nuestros Proyectos
            <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <span className="text-white/40 text-[0.72rem] tracking-[0.14em] uppercase">
            Síguenos
          </span>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="w-9 h-9 border border-white/25 flex items-center justify-center text-white/70 hover:border-gold hover:text-gold transition-all duration-200"
          >
            <InstagramIcon className="w-4 h-4" />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="w-9 h-9 border border-white/25 flex items-center justify-center text-white/70 hover:border-gold hover:text-gold transition-all duration-200"
          >
            <FacebookIcon className="w-4 h-4" />
          </a>
          <div className="w-px h-5 bg-white/20" />
          <a
            href="#contacto"
            className="text-[0.78rem] text-white/55 tracking-wide hover:text-gold-light transition-colors"
          >
            📧 contacto@homeviviendas.com
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 animate-fadeIn">
        <div className="scroll-line" />
        <span className="text-[0.65rem] tracking-[0.12em] uppercase">Scroll</span>
      </div>
    </section>
  );
}
