import "./globals.css";
export const metadata = { title: "Rutas del Caribe | Traslados privados en República Dominicana", description: "Traslados privados en van por República Dominicana. Pide tu precio por WhatsApp.", openGraph: { title: "Rutas del Caribe", description: "Traslados privados en República Dominicana. Cotiza por WhatsApp.", locale: "es_DO", type: "website" as const } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="es" className="scroll-smooth"><head>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700;800&family=JetBrains+Mono:wght@400;700&display=swap" />
  </head><body className="bg-white font-sans text-ink antialiased">{children}</body></html>;
}
