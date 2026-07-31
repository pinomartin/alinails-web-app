import ImageCarousel from "@/components/image-carousel";
import { useTranslation } from "@/hooks/use-translation";
import { Button } from "@/components/ui/button";
import NAIL1 from "@/public/img/nails/08.jpg";
import NAIL2 from "@/public/img/nails/01.jpg";
import NAIL3 from "@/public/img/nails/02.jpg";
import NAIL4 from "@/public/img/nails/03.jpg";
import NAIL5 from "@/public/img/nails/04.jpg";
import NAIL6 from "@/public/img/nails/05.jpg";
import NAIL7 from "@/public/img/nails/06.jpg";
import NAIL8 from "@/public/img/nails/07.jpg";
import NAIL9 from "@/public/img/nails/09.jpg";
import NAIL10 from "@/public/img/nails/10.jpg";
import NAIL11 from "@/public/img/nails/11.jpg";
import NAIL12 from "@/public/img/nails/12.jpg";
import LABIOS1 from "@/public/img/labios/01.jpg";
import LABIOS2 from "@/public/img/labios/02.jpg";
import LABIOS3 from "@/public/img/labios/03.jpg";
import LABIOS4 from "@/public/img/labios/04.jpg";
import LABIOS5 from "@/public/img/labios/05.png";
import LABIOS6 from "@/public/img/labios/06.png";
import LABIOS7 from "@/public/img/labios/07.png";
import LABIOS8 from "@/public/img/labios/08.png";
import PESTANAS1 from "@/public/img/pestanas/01.png";
import PESTANAS2 from "@/public/img/pestanas/02.png";
import CEJAS1 from "@/public/img/cejas/00.jpg";
import CEJAS2 from "@/public/img/cejas/01.jpg";
import CEJAS3 from "@/public/img/cejas/02.jpg";
import CEJAS4 from "@/public/img/cejas/03.jpg";
import CEJAS5 from "@/public/img/cejas/04.png";
import CEJAS6 from "@/public/img/cejas/05.png";
import CEJAS7 from "@/public/img/cejas/06.png";
import CEJAS8 from "@/public/img/cejas/07.png";

function ServicesSection() {
  const { t } = useTranslation();

  const serviceImages = {
    nails: [
      NAIL12,
      NAIL9,
      NAIL10,
      NAIL11,
      NAIL2,
      NAIL8,
      NAIL1,
      NAIL4,
      NAIL5,
      NAIL6,
      NAIL7,
      NAIL3,
    ],
    microblading: [
      CEJAS1,
      CEJAS2,
      CEJAS3,
      CEJAS4,
      CEJAS5,
      CEJAS6,
      CEJAS7,
      CEJAS8,
    ],
    lips: [
      LABIOS1,
      LABIOS2,
      LABIOS3,
      LABIOS4,
      LABIOS5,
      LABIOS6,
      LABIOS7,
      LABIOS8,
    ],
    lashes: [PESTANAS1, PESTANAS2],
  };

  const serviceBlocks = [
    {
      key: "nails",
      title: t("services.blocks.nails.title"),
      description: t("services.blocks.nails.description"),
      images: serviceImages.nails,
    },
    {
      key: "microblading",
      title: t("services.blocks.microblading.title"),
      description: t("services.blocks.microblading.description"),
      images: serviceImages.microblading,
    },
    {
      key: "lips",
      title: t("services.blocks.lips.title"),
      description: t("services.blocks.lips.description"),
      images: serviceImages.lips,
    },
    {
      key: "lashes",
      title: t("services.blocks.lashes.title"),
      description: t("services.blocks.lashes.description"),
      images: serviceImages.lashes,
    },
  ];

  const handleReserveClick = () => {
    const bookingForm = document.getElementById("booking-form");
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="bg-[#0A0A0A] py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white">
              {t("services.title")}
            </h2>
            <p className="mx-auto max-w-2xl text-gray-300">
              {t("services.subtitle")}
            </p>
            <div className="mx-auto mt-4 h-1 w-20 bg-[#B28405]"></div>
          </div>
          <div className="grid gap-12 md:grid-cols-2 md:items-stretch">
            {serviceBlocks.map((service) => (
              <div
                key={service.key}
                className="flex h-full flex-col rounded-2xl border border-primary bg-[#131313] p-8 shadow-lg"
              >
                <div className="mb-3 flex min-h-[4rem] items-start gap-3">
                  <h3 className="text-2xl font-semibold text-white">
                    {service.title}
                  </h3>
                </div>
                <p className="mb-2 min-h-[4.5rem] text-gray-300">
                  {service.description}
                </p>
                {service.images?.length && (
                  <div className="rounded-xl">
                    <ImageCarousel images={service.images} />
                  </div>
                )}
                <Button className="mt-4 w-full" onClick={handleReserveClick}>
                  {t("services.bookNow")}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export { ServicesSection };
