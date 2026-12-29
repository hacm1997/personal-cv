import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Heiner Acosta Silgado · Full Stack Developer",
  description:
    "CV y portafolio de Heiner Acosta Silgado, desarrollador Full Stack en Cartagena. Next.js, React, TypeScript, Shopify, BigCommerce y e-commerce.",
  metadataBase: new URL("https://heiner-acosta.vercel.app"),
  openGraph: {
    title: "Heiner Acosta Silgado · Full Stack Developer",
    description:
      "Landing CV de Heiner Acosta: experiencia, stack y proyectos en producto digital, Shopify y BigCommerce.",
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
