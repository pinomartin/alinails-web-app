import BookingForm from "@/components/booking-form";
import { useTranslation } from "@/hooks/use-translation";

function BookingSection() {
  const { t } = useTranslation();
  return (
    <section id="booking" className="py-16 bg-pink-50 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-800">
              {t("form.title")}
            </h2>
            <p className="mx-auto max-w-2xl text-gray-600">
              {t("form.subtitle")}
            </p>
            <div className="mx-auto mt-4 h-1 w-20 bg-pink-400" />
          </div>
          <BookingForm />
        </div>
      </div>
    </section>
  );
}

export { BookingSection };
