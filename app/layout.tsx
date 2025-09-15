import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { LanguageProvider } from "@/contexts/language-context";
import "./globals.css";
import { SITE_NAME } from "@/constants";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: SITE_NAME,
  description:
    "Professional nail salon services in [your location]. Specializing in manicures, pedicures, nail art and more.",
  keywords:
    "nail salon, eyelash extensions, beauty salon, manicure, pedicure, gel nails, acrylic nails",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://beautylashandnail.com",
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
      <body className={`${inter.className} antialiased`}>
        <LanguageProvider>
          <LanguageWrapper>{children}</LanguageWrapper>
        </LanguageProvider>
      </body>
    </html>
  );
}

import "./globals.css";
import LanguageWrapper from "@/components/language-wrapper";
