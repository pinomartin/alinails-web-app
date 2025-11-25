import ServiceCard from "@/components/service-card";
import { useTranslation } from "@/hooks/use-translation";

function ServicesSection() {
  const { t } = useTranslation();

  const services = [
    {
      title: t("services.items.manicure.title"),
      description: t("services.items.manicure.description"),
      price: t("services.items.manicure.price"),
      icon: "💅",
    },
    {
      title: t("services.items.gelPolish.title"),
      description: t("services.items.gelPolish.description"),
      price: t("services.items.gelPolish.price"),
      icon: "✨",
    },
    {
      title: t("services.items.acrylicNails.title"),
      description: t("services.items.acrylicNails.description"),
      price: t("services.items.acrylicNails.price"),
      icon: "💎",
    },
    {
      title: t("services.items.eyelashExtensions.title"),
      description: t("services.items.eyelashExtensions.description"),
      price: t("services.items.eyelashExtensions.price"),
      icon: "👁️",
    },
    {
      title: t("services.items.nailRemoval.title"),
      description: t("services.items.nailRemoval.description"),
      price: t("services.items.nailRemoval.price"),
      icon: "🌟",
    },
    {
      title: t("services.items.laminadoCejas.title"),
      description: t("services.items.laminadoCejas.description"),
      price: t("services.items.laminadoCejas.price"),
      icon: "👁️‍🗨️",
    },
    {
      title: t("services.items.micropigmentacionCejas.title"),
      description: t("services.items.micropigmentacionCejas.description"),
      price: t("services.items.micropigmentacionCejas.price"),
      icon: "✨",
    },
    {
      title: t("services.items.micropigmentacionLabios.title"),
      description: t("services.items.micropigmentacionLabios.description"),
      price: t("services.items.micropigmentacionLabios.price"),
      icon: "💋",
    },
  ];

  return (
    <section id="services" className="bg-blue-50 py-16 md:py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-800">
            {t("services.title")}
          </h2>
          <p className="mx-auto max-w-2xl text-gray-600">
            {t("services.subtitle")}
          </p>
          <div className="mx-auto mt-4 h-1 w-20 bg-pink-400" />
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

export { ServicesSection };
