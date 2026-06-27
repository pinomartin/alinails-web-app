import type React from "react";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/language-context";
import { SITE_NAME } from "@/constants";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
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
    title: "AliNails&Beauty | Premium Nail and Eyelash Services",
    description:
      "Premium nail and eyelash extension services tailored to enhance your natural beauty",
    siteName: "AliNails&Beauty",
  },
  twitter: {
    card: "summary_large_image",
    title: "AliNails&Beauty | Premium Nail and Eyelash Services",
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
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
