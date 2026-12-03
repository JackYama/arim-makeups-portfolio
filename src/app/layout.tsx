import type { Metadata } from "next";
import { Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["400", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: "Arim Makeups | Maquillaje, caracterización y FX",
    template: "%s | Arim Makeups",
  },
  description:
    "Portfolio de Arim Makeups: maquillaje, cosplay y efectos especiales.",
  openGraph: {
    title: "Arim Makeups | Maquillaje, caracterización y FX",
    description:
      "Portfolio de Arim Makeups: maquillaje, cosplay y efectos especiales.",
    siteName: "Arim Makeups",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arim Makeups | Maquillaje, caracterización y FX",
    description:
      "Portfolio de Arim Makeups: maquillaje, cosplay y efectos especiales.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${sourceSans.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
