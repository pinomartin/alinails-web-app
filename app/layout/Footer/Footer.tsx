import { SITE_NAME } from "@/constants";
import { useTranslation } from "@/hooks/use-translation";
import LOGO from "@/public/newLogo.png";
import { Instagram } from "lucide-react";
import Image from "next/image";

function Footer() {
  const { t } = useTranslation();
  const currentYear = new Intl.DateTimeFormat("en", {
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date());

  return (
    <footer className="bg-black py-12 text-white">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="flex items-center justify-center gap-4">
              <Image
                src={LOGO}
                alt={SITE_NAME}
                width={100}
                height={100}
                className="rounded-full border-4 border-white shadow-lg"
              />
              <div className="flex flex-col justify-center gap-1">
                <h3 className="mb-2 text-2xl font-bold text-[#B28405]">
                  {SITE_NAME}
                </h3>
                <p className="text-gray-400">{t("footer.slogan")}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/amclinicbeauty_"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1C1C1C] text-white transition-colors hover:bg-[#B28405] hover:text-[#0A0A0A]"
                aria-label={t("footer.instagram")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
          <div className="mt-8 border-t border-gray-800 pt-8 text-center">
            <p className="text-sm text-gray-400">
              © {currentYear} {SITE_NAME}. {t("footer.rights")}
            </p>
            <p className="text-sm text-gray-400 mt-2">
              <a target="_blank" href="https://app.clickfix.work">
                {t("footer.clickfix")}
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export { Footer };
