import ImageCarousel from "@/components/image-carousel";
import { useTranslation } from "@/hooks/use-translation";
import { galleryImages } from "./constants";

function GallerySection() {
  const { t } = useTranslation();

  return (
    <section id="gallery" className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-800">
              {t("gallery.title")}
            </h2>
            <p className="mx-auto max-w-2xl text-gray-600">
              {t("gallery.subtitle")}
            </p>
            <div className="mx-auto mt-4 h-1 w-20 bg-pink-400"></div>
          </div>
          <ImageCarousel images={galleryImages} />
        </div>
      </div>
    </section>
  );
}

export { GallerySection };
