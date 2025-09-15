import { SITE_NAME } from "@/constants";
import { useTranslation } from "@/hooks/use-translation";
import Image from "next/image";
import LOGO from "@/public/logo1.jpeg";
import { Button } from "@/components/ui/button";
import LanguageSelector from "@/components/language-selector";

function HeaderSection({
  setMobileMenuOpen,
}: {
  setMobileMenuOpen: (open: boolean) => void;
}) {
  const { t } = useTranslation();
  return (
    <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <a href="#hero" className="flex items-center gap-2">
          <div className="relative h-12 w-12 overflow-hidden rounded-full">
            <Image
              src={LOGO}
              alt="Ali Nails Logo"
              fill
              className="object-cover"
              priority
            />
          </div>
          <h1 className="text-xl font-bold text-pink-400 sm:text-2xl">
            {SITE_NAME}
          </h1>
        </a>
        <nav
          className="hidden md:block"
          role="navigation"
          aria-label="Main navigation"
        >
          <ul className="flex gap-8">
            <li>
              <a
                href="#services"
                className="text-sm font-medium text-gray-700 transition-colors hover:text-pink-400"
              >
                {t("nav.services")}
              </a>
            </li>
            <li>
              <a
                href="#gallery"
                className="text-sm font-medium text-gray-700 transition-colors hover:text-pink-400"
              >
                {t("nav.gallery")}
              </a>
            </li>
            <li>
              <a
                href="#testimonials"
                className="text-sm font-medium text-gray-700 transition-colors hover:text-pink-400"
              >
                {t("nav.testimonials")}
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="text-sm font-medium text-gray-700 transition-colors hover:text-pink-400"
              >
                {t("nav.about")}
              </a>
            </li>
            <li>
              <a
                href="#location"
                className="text-sm font-medium text-gray-700 transition-colors hover:text-pink-400"
              >
                {t("nav.location")}
              </a>
            </li>
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSelector />
          <Button
            className="hidden bg-pink-400 text-white hover:bg-pink-500 md:block"
            onClick={() => {
              const bookingForm = document.getElementById("booking-form");
              if (bookingForm) {
                bookingForm.scrollIntoView({ behavior: "smooth" });
              }
            }}
          >
            {t("nav.bookNow")}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Menu"
            onClick={() => setMobileMenuOpen(true)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </Button>
        </div>
      </div>
    </header>
  );
}

export { HeaderSection };
