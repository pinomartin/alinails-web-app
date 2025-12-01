import Image from "next/image";
import { useTranslation } from "@/hooks/use-translation";
import PROFILE from "@/public/img/about/perfil1.png";

function AboutSection() {
  const { t } = useTranslation();
  return (
    <section id="about" className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white">
              {t("about.title")}
            </h2>
            <div className="mx-auto h-1 w-20 bg-[#FF8F8F]"></div>
          </div>
          <div className="flex flex-col items-center gap-8 md:flex-row">
            <div className="flex w-full items-center justify-center md:w-1/2">
              <div className="relative h-[200px] w-[200px] md:h-[400px] md:w-[400px] overflow-hidden rounded-full shadow-lg border hover:border-[#FF8F8F] hover:shadow-[0_0_25px_rgba(212,175,55,0.25)] transition-all duration-300">
                <Image
                  src={PROFILE}
                  alt="Alicia - Professional Nail and Lash Artist with over 10 years of experience"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="mb-4 text-2xl font-semibold text-white">
                {t("about.subtitle")}
              </h3>
              <p className="mb-4 text-gray-300">{t("about.paragraph1")}</p>
              <p className="mb-6 text-gray-300">{t("about.paragraph2")}</p>
              <p className="mb-6 text-gray-300">{t("about.paragraph3")}</p>
              <p className="mb-6 text-gray-300">{t("about.paragraph4")}</p>
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span className="text-2xl font-bold text-[#FF8F8F]">20+</span>
                  <span className="text-sm text-gray-400">
                    {t("about.stats.experience")}
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-2xl font-bold text-[#FF8F8F]">5k+</span>
                  <span className="text-sm text-gray-400">
                    {t("about.stats.clients")}
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-2xl font-bold text-[#FF8F8F]">10+</span>
                  <span className="text-sm text-gray-400">
                    {t("about.stats.services")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { AboutSection };
