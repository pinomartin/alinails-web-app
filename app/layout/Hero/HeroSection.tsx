import Image from "next/image";
import { useTranslation } from "@/hooks/use-translation";
import HERO from "@/public/img/hero/hero.png";

function HeroSection() {
  const { t } = useTranslation();
  return (
    <section className="relative h-[90vh] w-full overflow-hidden">
      <div className="absolute inset-0 bg-black/40"></div>
      <Image
        src={HERO}
        alt="https://unsplash.com/photos/persons-hand-on-white-textile-SyCC0GQi5S4?utm_content=creditShareLink&utm_medium=referral&utm_source=unsplash"
        fill
        className="object-cover brightness-50"
        priority
        sizes="100vw"
      />
      <div className="container relative mx-auto flex h-full flex-col items-center justify-center px-4 text-center">
        <h1 className="mb-4 text-4xl font-bold text-white md:text-6xl">
          {t("hero.title")}
        </h1>
        <p className="mb-8 max-w-2xl text-lg text-white">
          {t("hero.subtitle")}
        </p>
      </div>
    </section>
  );
}

export { HeroSection };
