import { InstagramIcon, FacebookIcon, WhatsAppIcon } from "./icons";

const navLinks = [
  { href: "#quienes", label: "Quiénes somos" },
  { href: "#servicios", label: "Servicios" },
  { href: "#tipologias", label: "Tipologías" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#contacto", label: "Contacto" },
];

const tipologias = [
  { href: "#tipologias", label: "Chalet Clásico" },
  { href: "#tipologias", label: "Chalet Minimalista" },
  { href: "#tipologias", label: "Chalet Estancia" },
];

const contactInfo = [
  { icon: "📞", text: "+54 266 4250349", href: "tel:+542664250349" },
  { icon: "📧", text: "contacto@homeviviendas.com", href: "mailto:contacto@homeviviendas.com" },
  { icon: "💬", text: "WhatsApp", href: "https://wa.me/542664250349" },
];

export default function Footer() {
  return (
    <footer className="bg-dark pt-16 pb-8 px-6">
      <div className="max-w-6xl mx-auto">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/[0.08] mb-8">

          <div>
            <span className="font-cormorant text-[1.5rem] font-semibold tracking-wide text-white block mb-4">
              Home<span className="text-gold-light">Viviendas</span>
            </span>
            <p className="font-cormorant text-white/40 text-base leading-relaxed mb-6">
             Más de 15 años construyendo sueños en San Luis y toda la Argentina.
            </p>

            <p className="font-cormorant italic text-white/40 text-base leading-relaxed mb-6">
              "Construimos el lugar donde comienzan tus sueños."
            </p>

            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/home.viviendas/"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/60 hover:border-gold hover:text-gold transition-all"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=100083484181892"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/60 hover:border-gold hover:text-gold transition-all"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>

              <a
                href="https://wa.me/542664250349"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/60 hover:border-green-500 hover:text-green-500 transition-all"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white/75 text-[0.72rem] font-semibold tracking-[0.14em] uppercase mb-5">
              Navegación
            </h4>
            <ul className="flex flex-col gap-3">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-white/42 text-[0.88rem] hover:text-gold-light transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white/75 text-[0.72rem] font-semibold tracking-[0.14em] uppercase mb-5">
              Tipologías
            </h4>
            <ul className="flex flex-col gap-3">
              {tipologias.map((t) => (
                <li key={t.label}>
                  <a
                    href={t.href}
                    className="text-white/42 text-[0.88rem] hover:text-gold-light transition-colors"
                  >
                    {t.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white/75 text-[0.72rem] font-semibold tracking-[0.14em] uppercase mb-5">
              Contacto
            </h4>

            <div className="flex flex-col gap-3">
              {contactInfo.map((c) => (
                <a
                  key={c.text}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : "_self"}
                  rel="noreferrer"
                  className="flex items-start gap-2 text-white/42 text-[0.85rem] hover:text-gold-light transition-colors"
                >
                  <span>{c.icon}</span>
                  <span>{c.text}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-between items-center gap-3 text-[0.75rem]">
          <span className="text-white/28">
            © {new Date().getFullYear()} HomeViviendas. Todos los derechos reservados.
          </span>

          <div className="flex gap-6">
            <a href="/privacidad" className="text-white/28 hover:text-white/50">
              Política de privacidad
            </a>
            <a href="/terminos" className="text-white/28 hover:text-white/50">
              Términos de uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}