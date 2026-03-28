import Image from "next/image";

const stats = [
  { num: "100+", label: "Proyectos entregados" },
  { num: "10",   label: "Ciudades presentes" },
  { num: "100%",  label: "Clientes satisfechos" },
];

export default function QuienesSomos() {
  return (
    <section id="quienes" className="relative py-24 px-6 bg-cream overflow-hidden">
      <span
        aria-hidden
        className="pointer-events-none select-none absolute right-[-2rem] top-1/2 -translate-y-1/2
                   font-cormorant text-[20rem] font-semibold text-black/[0.03] leading-none"
      >
        HV
      </span>

      <div className="relative max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">

        <div className="relative">
          <div className="relative w-full aspect-[4/5]">
            <Image
              src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&q=80"
              alt="Equipo HomeViviendas"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold flex flex-col items-center justify-center text-dark shadow-xl">
            <span className="font-cormorant text-[2.6rem] font-semibold leading-none">15+</span>
            <span className="text-[0.62rem] font-bold tracking-[0.1em] uppercase text-center leading-tight mt-1">
              Años de<br />experiencia
            </span>
          </div>
        </div>

        <div>
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="block w-7 h-px bg-terra" />
            <span className="text-terra text-[0.72rem] font-semibold tracking-[0.18em] uppercase">
              Quiénes somos
            </span>
          </div>
          <h2 className="font-cormorant font-light text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.15] text-charcoal mb-6">
            Construimos más que <em className="italic text-terra">casas</em>
          </h2>
          <p className="text-stone text-base leading-[1.85] mb-4">
            Una empresa constructora con más de 15 años de trayectoria en el mercado, dedicada a la creación de espacios que enriquecen la vida de las personas y las comunidades. Contando con los mejores proveedores y materiales, brindando seguridad a nuestros clientes de ver la ejecución de su obra por etapas, nos destacamos por nuestra capacidad de innovar y adaptarnos a las necesidades cambiantes de nuestros clientes.
          </p>
          <p className="text-stone text-base leading-[1.85]">
           Nuestra misión es construir no solo casas, sino también sueños, proporcionando soluciones integrales que van desde el diseño arquitectónico hasta la ejecución y entrega de proyectos con llave en mano o terminación media u obra gris. Dos constantes favorables de nuestros servicios son el precio y la rapidez de todos nuestros proyectos. Nos enorgullecemos en cada proyecto terminado, mostrando la seguridad y sostenibilidad.
          Cada proyecto es un reflejo de nuestra pasión por el detalle y nuestra búsqueda constante de superar las expectativas.
          </p>

          <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-sand">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-cormorant text-[2.4rem] font-semibold text-terra leading-none">
                  {s.num}
                </div>
                <div className="text-stone text-[0.75rem] tracking-wide mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
