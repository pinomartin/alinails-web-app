"use client";

import { useState } from "react";
import MobileMenu from "@/components/mobile-menu";
import { useTranslation } from "@/hooks/use-translation";
import { ServicesSection } from "./layout/Services";
import { GallerySection } from "./layout/Gallery";
import { TestimonialsSection } from "./layout/Testimonials";
import { Footer } from "./layout/Footer";
import { LocationSection } from "./layout/LocationSection/LocationSection";
import { HeroSection } from "./layout/Hero";
import { AboutSection } from "./layout/About";
import { BookingSection } from "./layout/Booking";
import { HeaderSection } from "./layout/Header";
import { WhatsAppButton } from "@/components/whatsapp-button";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useTranslation();

  return (
    <main className="min-h-screen bg-white" role="main" id="main-content">
      {/* WhatsApp Button */}
      <WhatsAppButton />

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Header with Language Selector */}
      <HeaderSection setMobileMenuOpen={setMobileMenuOpen} />

      {/* Hero Section */}
      <HeroSection />

      {/* Services Section */}
      <ServicesSection />

      {/* Gallery Section */}
      <GallerySection />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* About Section */}
      <AboutSection />

      {/* Booking Form Section */}
      <BookingSection />

      {/* Location Section */}
      <LocationSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
