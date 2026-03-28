import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import QuienesSomos from "@/components/QuienesSomos";
import Servicios from "@/components/Servicios";
import Tipologias from "@/components/Tipologias";
import Proyectos from "@/components/Proyectos";
import Contacto from "@/components/Contacto";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <QuienesSomos />
      <Servicios />
      <Tipologias />
      <Proyectos />
      <Contacto />
      <Footer />
    </main>
  );
}
