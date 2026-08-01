import { FEATURE_FLAGS } from "@/config/feature-flags";
import { SITE_NAME } from "@/constants";
import { useTranslation } from "@/hooks/use-translation";
import Image from "next/image";
import LOGO from "@/public/newLogo.png";
import { Button } from "@/components/ui/button";
import LanguageSelector from "@/components/language-selector";

function HeaderSection({
  setMobileMenuOpen,
  onWorkWithUsOpen,
}: {
  setMobileMenuOpen: (open: boolean) => void;
  onWorkWithUsOpen: () => void;
}) {
  const { t } = useTranslation();
  return (
    <header className="sticky top-0 z-40 border-b border-[#3E201E]/40 bg-[#0A0A0A]/90 backdrop-blur-md">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <button
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2 cursor-pointer transition-opacity hover:opacity-80"
          aria-label="Scroll to top"
        >
          <div className="relative h-12 w-12 overflow-hidden rounded-full">
            <Image
              src={LOGO}
              alt="Ali Nails Logo"
              fill
              className="object-cover"
              priority
            />
          </div>
          <h1 className="text-xl font-bold text-[#B28405] sm:text-2xl transition-colors hover:text-[#EFB810]">
            {SITE_NAME}
          </h1>
        </button>
        <nav
          className="hidden min-[1000px]:block"
          role="navigation"
          aria-label="Main navigation"
        >
          <ul className="flex gap-8">
            <li>
              <a
                href="#services"
                className="text-sm font-medium text-gray-200 transition-colors hover:text-[#B28405]"
              >
                {t("nav.services")}
              </a>
            </li>
            <li>
              <a
                href="#testimonials"
                className="text-sm font-medium text-gray-200 transition-colors hover:text-[#B28405]"
              >
                {t("nav.testimonials")}
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="text-sm font-medium text-gray-200 transition-colors hover:text-[#B28405]"
              >
                {t("nav.about")}
              </a>
            </li>
            <li>
              <a
                href="#location"
                className="text-sm font-medium text-gray-200 transition-colors hover:text-[#B28405]"
              >
                {t("nav.location")}
              </a>
            </li>
            {FEATURE_FLAGS.WORK_WITH_US_MODAL_ENABLED && (
              <li>
                <a
                  role="button"
                  onClick={onWorkWithUsOpen}
                  className="text-sm font-medium text-gray-200 transition-colors hover:text-[#B28405]"
                >
                  {t("workWithUs.nav")}
                </a>
              </li>
            )}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSelector />
          <Button
            className="hidden min-[1000px]:block"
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
            className="min-[1000px]:hidden"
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
