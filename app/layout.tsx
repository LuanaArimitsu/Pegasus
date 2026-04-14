import type { Metadata } from "next";
import { IBM_Plex_Sans, Sora } from "next/font/google";
import "./globals.css";
import GlobalCanvas from "@/components/global-canvas";

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const display = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Pegasus",
  description:
    "Plataforma SaaS multiempresa para CRM, financeiro, auditoria, inteligencia de dados e cobrancas digitais.",
  metadataBase: new URL("https://pegasus.local"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${sans.variable} ${display.variable} font-sans`}>
        <GlobalCanvas />
        {children}
      </body>
    </html>
  );
}
