import "./globals.css";
import type React from "react";
import type { Metadata } from "next";
import { Inter, Lora, Playfair_Display } from "next/font/google";
import { LanguageProvider } from "@/contexts/language-context";
import { SITE_NAME } from "@/constants";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const lora = Lora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-lora",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: SITE_NAME,
  description:
    "Professional nail salon services in Estepona [location]. Specializing in manicures, nail art and more.",
  keywords:
    "nail salon, eyelash extensions, beauty salon, manicure, gel nails, acrylic nails, uñas, extension, pestañas",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://alinails.netlify.app",
    title: "AliNails & Beauty | Premium Nail and Eyelash Services",
    description:
      "Premium nail and eyelash extension services tailored to enhance your natural beauty",
    siteName: "AliNails & Beauty",
  },
  twitter: {
    card: "summary_large_image",
    title: "AliNails & Beauty | Premium Nail and Eyelash Services",
    description:
      "Premium nail and eyelash extension services tailored to enhance your natural beauty",
  },
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION },
  robots: {
    index: true,
    follow: true,
  },
  generator: "v0.dev",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <link rel="icon" href="/favicon.ico" sizes="any" />
      <link
        rel="apple-touch-icon"
        href="/apple-touch-icon.png"
        type="image/png"
        sizes="180x180"
      />
      <link
        rel="android-chrome-192x192"
        href="/android-chrome-192x192.png"
        type="image/png"
        sizes="192x192"
      />
      <link
        rel="android-chrome-512x512"
        href="/android-chrome-512x512.png"
        type="image/png"
        sizes="512x512"
      />
      <body
        className={`${inter.variable} ${playfair.variable} ${lora.variable} antialiased`}
      >
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
