const services = [
  {
    num: "01",
    icon: "🏗️",
    title: "Construcción Integral",
    desc: "Gestión completa de obra desde los cimientos hasta los acabados finales, con control de calidad en cada fase.",
  },
  {
    num: "02",
    icon: "📐",
    title: "Diseño Arquitectónico",
    desc: "Proyectos personalizados que combinan funcionalidad, estética y eficiencia energética para crear espacios únicos.",
  },
  {
    num: "03",
    icon: "🛡️",
    title: "Seguridad y Garantía",
    desc: "Proyectos con alta seguridad y garantía, asegurando la satisfacción total del cliente.",
  },
  {
    num: "04",
    icon: "🔑",
    title: "Creación de Planos",
    desc: "Desarrollamos planos detallados y precisos para cada proyecto, asegurando que cada diseño se ajuste a las necesidades y especificaciones del cliente.",
  },
  {
    num: "05",
    icon: "📊",
    title: "Asesoría Financiera",
    desc: "Te ayudamos a encontrar el esquema de financiación más adecuado, con opciones flexibles adaptadas a tu situación.",
  },
  {
    num: "06",
    icon: "🏡",
    title: "Soluciones Integrales",
    desc: "Ofrecemos soluciones completas desde el diseño hasta la entrega final del proyecto.",
  },
];

export default function Servicios() {
  return (
    <section id="servicios" className="py-24 px-6 bg-dark">
      <div className="max-w-6xl mx-auto">
        <div className="inline-flex items-center gap-3 mb-4">
          <span className="block w-7 h-px bg-gold-light" />
          <span className="text-gold-light text-[0.72rem] font-semibold tracking-[0.18em] uppercase">
            Lo que hacemos
          </span>
        </div>
        <h2 className="font-cormorant font-light text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.15] text-cream max-w-lg mb-4">
          Nuestros <em className="italic text-gold-light">servicios</em> a tu medida
        </h2>
        <p className="text-white/50 text-base leading-[1.8] max-w-2xl mb-14">
          Desde la concepción del diseño hasta la entrega de llaves, acompañamos cada etapa
          de tu proyecto con dedicación y profesionalismo.
        </p>

        <div
          className="grid gap-px bg-white/[0.06]"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}
        >
          {services.map((s) => (
            <div
              key={s.num}
              className="relative group bg-dark hover:bg-[#26211c] transition-colors duration-300 p-10"
            >
              <div className="font-cormorant text-[3.5rem] font-light text-gold/20 leading-none mb-5">
                {s.num}
              </div>
              <div className="text-[1.8rem] mb-4">{s.icon}</div>
              <h3 className="font-cormorant text-[1.4rem] font-normal text-cream mb-3">
                {s.title}
              </h3>
              <p className="text-white/45 text-[0.88rem] leading-[1.7]">{s.desc}</p>
              <span className="servicio-line" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
