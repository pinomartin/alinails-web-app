import Image from "next/image";
import { useTranslation } from "@/hooks/use-translation";
import HERO from "@/public/img/hero/hero.png";

function HeroSection() {
  const { t } = useTranslation();

  return (
    <section className="relative flex min-h-[90vh] w-full items-center overflow-hidden">
      <div className="absolute inset-0 bg-black/65"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/55 to-black/80"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,rgba(0,0,0,0.45)_75%)]"></div>
      <Image
        src={HERO}
        alt={t("hero.imageAlt")}
        fill
        className="object-cover brightness-[0.72] contrast-[1.05] saturate-[0.9]"
        priority
        sizes="100vw"
      />

      <div className="container relative z-10 mx-auto flex w-full justify-center px-4 py-16 text-center">
        <div className="max-w-[42rem] rounded-[2rem] border border-white/10 bg-black/25 px-6 py-8 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-[2px] [text-shadow:0_4px_24px_rgba(0,0,0,0.75)] sm:px-8 md:px-10 md:py-10">
          <h1 className="text-3xl leading-[0.95] text-white sm:text-4xl md:text-5xl">
            <span className="block">{t("hero.titleLine1")}</span>
            <span className="block">{t("hero.titleLine2")}</span>
            <span className="mt-3 block text-3xl font-medium italic text-[#D4A547] sm:text-4xl md:text-5xl">
              {t("hero.highlight")}
            </span>
          </h1>

          <div className="mx-auto mt-8 flex max-w-md items-center gap-4 text-[#D4A547]">
            <span className="h-px flex-1 bg-[#D4A547]/40"></span>
            <span className="text-lg">✦</span>
            <span className="h-px flex-1 bg-[#D4A547]/40"></span>
          </div>

          <div className="mx-auto mt-8 max-w-2xl space-y-2 text-xl font-light leading-relaxed text-white sm:text-2xl">
            <span className="block">{t("hero.descriptionLine1")}</span>
            <span className="text-[#D4A547]">{t("hero.descriptionLine2")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export { HeroSection };
