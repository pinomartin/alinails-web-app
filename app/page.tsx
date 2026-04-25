"use client";

import { useState } from "react";
import { FEATURE_FLAGS } from "@/config/feature-flags";
import MobileMenu from "@/components/mobile-menu";
import WorkWithUsModal from "@/components/work-with-us-modal";
import { useTranslation } from "@/hooks/use-translation";
import { ServicesSection } from "./layout/Services";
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
  const [workWithUsOpen, setWorkWithUsOpen] = useState(false);
  const { t } = useTranslation();

  return (
    <main className="min-h-screen bg-black" role="main" id="main-content">
      {/* WhatsApp Button */}
      <WhatsAppButton />

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onWorkWithUsOpen={() => setWorkWithUsOpen(true)}
      />

      {/* Work With Us Modal */}
      {FEATURE_FLAGS.WORK_WITH_US_MODAL_ENABLED && (
        <WorkWithUsModal
          isOpen={workWithUsOpen}
          onClose={() => setWorkWithUsOpen(false)}
        />
      )}

      {/* Header with Language Selector */}
      <HeaderSection
        setMobileMenuOpen={setMobileMenuOpen}
        onWorkWithUsOpen={() => setWorkWithUsOpen(true)}
      />

      {/* Hero Section */}
      <HeroSection />

      {/* Services Section */}
      <ServicesSection />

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
