import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useTranslation } from "@/hooks/use-translation";
import { Clock, Mail, MapPin, Phone, PhoneCall } from "lucide-react";

function LocationSection() {
  const { t } = useTranslation();

  return (
    <section id="location" className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white">
              {t("location.title")}
            </h2>
            <p className="mx-auto max-w-2xl text-gray-300">
              {t("location.subtitle")}
            </p>
            <div className="mx-auto mt-4 h-1 w-20 bg-[#B28405]"></div>
          </div>
          <div className="flex flex-col gap-8 md:flex-row">
            <div className="w-full md:w-1/2">
              <div className="h-80 w-full overflow-hidden rounded-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3206.9576247604544!2d-5.151799224137437!3d36.42772647237425!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd0cdf0f57937883%3A0x2a2c25cc0c522d55!2sAv.%20Espa%C3%B1a%2C%201%2C%2029680%20Estepona%2C%20M%C3%A1laga%2C%20Spain!5e0!3m2!1sen!2s!4v1709835144335!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <Card>
                <CardContent className="p-6">
                  <h3 className="mb-4 text-2xl font-semibold text-white">
                    {t("location.contactInfo")}
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <MapPin className="mr-3 h-5 w-5 text-[#B28405]" />
                      <span className="text-gray-300">
                        {t("location.address")}
                      </span>
                    </div>
                    <a
                      href="tel:+34655719145"
                      className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3 transition-colors hover:border-[#25D366]/40 hover:bg-[#25D366]/10"
                    >
                      <Phone className="h-5 w-5 shrink-0 text-[#25D366]" />
                      <div>
                        <p className="text-xs text-gray-400">WhatsApp</p>
                        <p className="font-semibold text-white">{t("location.phone")}</p>
                      </div>
                    </a>
                    <a
                      href="tel:+34607429870"
                      className="flex items-center gap-3 rounded-lg border border-[#B28405]/40 bg-[#B28405]/10 px-4 py-3 transition-colors hover:border-[#B28405]/70 hover:bg-[#B28405]/20"
                    >
                      <PhoneCall className="h-5 w-5 shrink-0 text-[#B28405]" />
                      <div>
                        <p className="text-xs text-gray-400">
                          {t("location.callPhoneLabel")}
                        </p>
                        <p className="font-semibold text-white">{t("location.callPhone")}</p>
                      </div>
                    </a>
                    <div className="flex items-center">
                      <Mail className="mr-3 h-5 w-5 text-[#B28405]" />
                      <a
                        href="mailto:alicianails.es@gmail.com"
                        className="text-gray-300 transition-colors hover:text-[#B28405]"
                      >
                        {t("location.email")}
                      </a>
                    </div>
                    <div className="flex items-center">
                      <Clock className="mr-3 h-5 w-5 text-[#B28405]" />
                      <div className="text-gray-300">
                        <p>{t("location.hours.weekdays")}</p>
                      </div>
                    </div>
                  </div>
                  <Button
                    className="mt-6 w-full"
                    onClick={() => {
                      const bookingForm =
                        document.getElementById("booking-form");
                      if (bookingForm) {
                        bookingForm.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                  >
                    {t("location.bookAppointment")}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { LocationSection };
