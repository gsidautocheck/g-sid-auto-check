import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "G-Sid Auto Check | Inspección Precompra de Vehículos",
  description: "Servicio profesional de revisión y chequeo precompra de autos usados en San Benito, Paraná, Colonia Avellaneda y Oro Verde. Evitá sorpresas, comprá seguro.",
  keywords: "revisión auto usado, chequeo precompra, mecánica Paraná, inspección San Benito, escaneo automotriz",
  openGraph: {
    title: "G-Sid Auto Check",
    description: "Inspección precompra de vehículos usados en Paraná y zona.",
    url: "https://gsidautocheck.com", 
    siteName: "G-Sid Auto Check",
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
