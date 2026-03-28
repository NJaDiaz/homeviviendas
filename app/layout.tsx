import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HomeViviendas – Tu Nuevo Hogar",
  description:
    "Construimos hogares que inspiran, espacios que perduran. Descubre el lugar donde comienzan tus sueños con HomeViviendas.",
  keywords: "constructora, casas, viviendas, hogares, Colombia, construcción",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
