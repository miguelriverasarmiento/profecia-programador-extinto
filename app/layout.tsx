import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "La profecía del programador extinto | 2022—2026";
const description =
  "Una línea del tiempo crítica: las predicciones de CEO y figuras de la tecnología sobre la desaparición de los programadores, los datos que las contradicen y los intereses que las impulsaron.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title,
  description,
  applicationName: "El Expediente",
  authors: [{ name: "El Expediente" }],
  creator: "El Expediente",
  category: "technology",
  keywords: [
    "IA",
    "programadores",
    "ChatGPT",
    "línea del tiempo",
    "Jensen Huang",
    "Dario Amodei",
    "Mark Zuckerberg",
    "empleo tecnológico",
    "Next.js",
  ],
  openGraph: {
    title,
    description,
    type: "article",
    locale: "es_ES",
    siteName: "El Expediente",
    publishedTime: "2026-11-19T00:00:00.000Z",
    modifiedTime: "2026-11-19T00:00:00.000Z",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#eceee1",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400..700&family=Fraunces:opsz,wght,SOFT,WONK@9..144,400..700,0..100,0..1&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a className="skip-link" href="#contenido">
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
