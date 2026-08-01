"use client";

import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/use-translation";

interface ImageCarouselProps {
  images: string[] | StaticImageData[];
}

export default function ImageCarousel({ images }: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { t } = useTranslation();

  const goToPrevious = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? images.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
    const isLastSlide = currentIndex === images.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  return (
    <div className="relative mx-auto w-full max-w-4xl px-0">
      <div className="relative h-[280px] w-full overflow-hidden rounded-2xl bg-[#121212] md:h-[360px] lg:h-[420px]">
        <div
          className="absolute h-full w-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          <div className="flex h-full">
            {images.map((image, index) => (
              <div
                key={index}
                className="relative h-full w-full flex-shrink-0 flex items-center justify-center"
              >
                <div className="relative h-full w-full">
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`Gallery image ${
                      index + 1
                    } - Nail and lash work example`}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                    priority={index === 0}
                    quality={100}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Button
        variant="outline"
        size="icon"
        className="absolute left-3 top-1/2 h-9 w-9 -translate-y-1/2 transform rounded-full border border-[#B28405] bg-[#0A0A0A]/70 text-white backdrop-blur-sm hover:bg-[#3E201E]/60"
        onClick={goToPrevious}
        aria-label={t("testimonials.gallery.previous")}
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>

      <Button
        variant="outline"
        size="icon"
        className="absolute right-3 top-1/2 h-9 w-9 -translate-y-1/2 transform rounded-full border border-[#B28405] bg-[#0A0A0A]/70 text-white backdrop-blur-sm hover:bg-[#3E201E]/60"
        onClick={goToNext}
        aria-label={t("testimonials.gallery.next")}
      >
        <ChevronRight className="h-6 w-6" />
      </Button>
    </div>
  );
}
