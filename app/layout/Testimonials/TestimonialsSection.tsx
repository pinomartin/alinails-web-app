import { useState } from "react";
import TestimonialCard from "@/components/testimonial-card";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/use-translation";
import SOFIA_IMG from "@/public/img/reviews/sofia.png";
import ALBA_IMG from "@/public/img/reviews/alba.png";
import CARMEN_IMG from "@/public/img/reviews/carmen.png";
import IRENE_IMG from "@/public/img/reviews/irene.png";
import SAMIRA_IMG from "@/public/img/reviews/samira.png";

function TestimonialsSection() {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState(0);

  const testimonials = [
    {
      key: "irene",
      name: t("testimonials.items.irene.name"),
      text: t("testimonials.items.irene.text"),
      profession: t("testimonials.items.irene.profession"),
      rating: 5,
      image: IRENE_IMG,
    },
    {
      key: "alba",
      name: t("testimonials.items.alba.name"),
      text: t("testimonials.items.alba.text"),
      profession: t("testimonials.items.alba.profession"),
      rating: 5,
      image: ALBA_IMG,
    },
    {
      key: "samira",
      name: t("testimonials.items.samira.name"),
      text: t("testimonials.items.samira.text"),
      profession: t("testimonials.items.samira.profession"),
      rating: 5,
      image: SAMIRA_IMG,
    },
    {
      key: "greta",
      name: t("testimonials.items.greta.name"),
      text: t("testimonials.items.greta.text"),
      profession: t("testimonials.items.greta.profession"),
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGdpcmwlMjBwcm9maWxlfGVufDB8fDB8fHww",
    },
    {
      key: "sofia",
      name: t("testimonials.items.sofia.name"),
      text: t("testimonials.items.sofia.text"),
      profession: t("testimonials.items.sofia.profession"),
      rating: 5,
      image: SOFIA_IMG,
    },
    {
      key: "carmen",
      name: t("testimonials.items.carmen.name"),
      text: t("testimonials.items.carmen.text"),
      profession: t("testimonials.items.carmen.profession"),
      rating: 5,
      image: CARMEN_IMG,
    },
  ];

  const testimonialsPerPage = 3;
  const totalPages = Math.ceil(testimonials.length / testimonialsPerPage);
  const currentTestimonials = testimonials.slice(
    currentPage * testimonialsPerPage,
    (currentPage + 1) * testimonialsPerPage,
  );

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  return (
    <section id="testimonials" className="bg-[#111111] py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white">
              {t("testimonials.title")}
            </h2>
            <p className="mx-auto max-w-2xl text-gray-300">
              {t("testimonials.subtitle")}
            </p>
            <div className="mx-auto mt-4 h-1 w-20 bg-[#B28405]"></div>
          </div>

          <div className="relative">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {currentTestimonials.map((testimonial, index) => (
                <TestimonialCard key={index} testimonial={testimonial} />
              ))}
            </div>

            {/* Navigation arrows */}
            <div className="mt-8 flex justify-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={prevPage}
                className="border-[#B28405] text-[#B28405] hover:bg-[#3E201E]/40"
                disabled={totalPages <= 1}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="15,18 9,12 15,6"></polyline>
                </svg>
              </Button>

              <div className="flex items-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i)}
                    className={`h-2 w-2 rounded-full transition-colors ${
                      i === currentPage ? "bg-[#B28405]" : "bg-gray-500"
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={nextPage}
                className="border-[#B28405] text-[#B28405] hover:bg-[#3E201E]/40"
                disabled={totalPages <= 1}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="9,18 15,12 9,6"></polyline>
                </svg>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { TestimonialsSection };
