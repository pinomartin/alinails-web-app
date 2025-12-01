import { SITE_NAME } from "@/constants";
import { useTranslation } from "@/hooks/use-translation";
import Image from "next/image";
import LOGO from "@/public/newLogo.jpeg";
import { Button } from "@/components/ui/button";
import LanguageSelector from "@/components/language-selector";

function HeaderSection({
  setMobileMenuOpen,
}: {
  setMobileMenuOpen: (open: boolean) => void;
}) {
  const { t } = useTranslation();
  return (
    <header className="sticky top-0 z-40 border-b border-[#3E201E]/40 bg-[#0A0A0A]/90 backdrop-blur-md">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="relative h-12 w-12 overflow-hidden rounded-full">
            <Image
              src={LOGO}
              alt="Ali Nails Logo"
              fill
              className="object-cover"
              priority
            />
          </div>
          <h1 className="text-xl font-bold text-[#FF8F8F] sm:text-2xl">
            {SITE_NAME}
          </h1>
        </div>
        <nav
          className="hidden md:block"
          role="navigation"
          aria-label="Main navigation"
        >
          <ul className="flex gap-8">
            <li>
              <a
                href="#services"
                className="text-sm font-medium text-gray-200 transition-colors hover:text-[#FF8F8F]"
              >
                {t("nav.services")}
              </a>
            </li>
            <li>
              <a
                href="#testimonials"
                className="text-sm font-medium text-gray-200 transition-colors hover:text-[#FF8F8F]"
              >
                {t("nav.testimonials")}
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="text-sm font-medium text-gray-200 transition-colors hover:text-[#FF8F8F]"
              >
                {t("nav.about")}
              </a>
            </li>
            <li>
              <a
                href="#location"
                className="text-sm font-medium text-gray-200 transition-colors hover:text-[#FF8F8F]"
              >
                {t("nav.location")}
              </a>
            </li>
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSelector />
          <Button
            className="hidden bg-[#FF8F8F] text-[#0A0A0A] hover:bg-[#eb8686] md:block"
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
