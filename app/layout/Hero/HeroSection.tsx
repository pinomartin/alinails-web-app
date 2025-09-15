import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/use-translation";
import HERO from "@/public/img/hero/hero1.png";

function HeroSection() {
  const { t } = useTranslation();
  return (
    <section className="relative h-[95vh] w-full overflow-hidden" id="hero">
      <div className="absolute inset-0 bg-black/50" />
      <Image
        src={HERO}
        alt="Ali Nails & Beauty Hero Image"
        fill
        className="object-cover brightness-50"
        priority
        sizes="100vw"
      />
      <div className="container relative mx-auto flex h-full flex-col items-center justify-center px-4 text-center">
        <h1 className="mb-4 text-4xl font-bold text-gray-800 md:text-6xl text-white">
          {t("hero.title")}
        </h1>
        <p className="mb-8 max-w-2xl text-xl text-white">
          {t("hero.subtitle")}
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button
            size={"lg"}
            className="bg-pink-400 text-white hover:bg-pink-500"
            onClick={() => {
              const bookingForm = document.getElementById("booking-form");
              if (bookingForm) {
                bookingForm.scrollIntoView({ behavior: "smooth" });
              }
            }}
          >
            {t("hero.bookAppointment")}
          </Button>
          <Button
            size={"lg"}
            variant="outline"
            className="border-pink-400 text-pink-400 hover:bg-pink-50"
            onClick={() => {
              const servicesSection = document.getElementById("services");
              if (servicesSection) {
                servicesSection.scrollIntoView({ behavior: "smooth" });
              }
            }}
          >
            {t("hero.viewServices")}
          </Button>
        </div>
      </div>
    </section>
  );
}

export { HeroSection };
