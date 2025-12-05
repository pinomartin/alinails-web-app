import BookingForm from "@/components/booking-form";
import { useTranslation } from "@/hooks/use-translation";
import Image from "next/image";

function BookingSection() {
  const { t } = useTranslation();

  return (
    <section id="booking" className="relative py-16 md:py-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/img/form/backgroundForm.png"
          alt="Booking form background"
          fill
          className="object-cover"
          priority={false}
        />
        {/* Backdrop overlay for text readability */}
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
      </div>

      {/* Content */}
      <div className="container relative mx-auto px-4 z-10">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white drop-shadow-lg">
              {t("form.title")}
            </h2>
            <p className="mx-auto max-w-2xl text-gray-100 drop-shadow-md">
              {t("form.subtitle")}
            </p>
            <div className="mx-auto mt-4 h-1 w-20 bg-[#B28405]"></div>
          </div>
          <BookingForm />
        </div>
      </div>
    </section>
  );
}

export { BookingSection };
