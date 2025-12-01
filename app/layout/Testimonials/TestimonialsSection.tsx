import { useState } from "react";
import TestimonialCard from "@/components/testimonial-card";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/use-translation";

function TestimonialsSection() {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState(0);

  const testimonials = [
    {
      key: "sarah",
      name: t("testimonials.items.sarah.name"),
      text: t("testimonials.items.sarah.text"),
      profession: t("testimonials.items.sarah.profession"),
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGdpcmwlMjBwcm9maWxlfGVufDB8fDB8fHww",
    },
    {
      key: "jessica",
      name: t("testimonials.items.jessica.name"),
      text: t("testimonials.items.jessica.text"),
      profession: t("testimonials.items.jessica.profession"),
      rating: 5,
      image:
        "https://images.pexels.com/photos/7051/fashion-woman-girl-forest.jpg",
    },
    {
      key: "emma",
      name: t("testimonials.items.emma.name"),
      text: t("testimonials.items.emma.text"),
      profession: t("testimonials.items.emma.profession"),
      rating: 5,
      image:
        "https://plus.unsplash.com/premium_photo-1668485966810-bcaa10f47781?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fGdpcmwlMjBwcm9maWxlfGVufDB8fDB8fHww",
    },
    {
      key: "laura",
      name: t("testimonials.items.laura.name"),
      text: t("testimonials.items.laura.text"),
      profession: t("testimonials.items.laura.profession"),
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGdpcmwlMjBwcm9maWxlfGVufDB8fDB8fHww",
    },
    {
      key: "sofia",
      name: t("testimonials.items.sofia.name"),
      text: t("testimonials.items.sofia.text"),
      profession: t("testimonials.items.sofia.profession"),
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGdpcmwlMjBwcm9maWxlfGVufDB8fDB8fHww",
    },
    {
      key: "ana",
      name: t("testimonials.items.ana.name"),
      text: t("testimonials.items.ana.text"),
      profession: t("testimonials.items.ana.profession"),
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGdpcmwlMjBwcm9maWxlfGVufDB8fDB8fHww",
    },
  ];

  const testimonialsPerPage = 3;
  const totalPages = Math.ceil(testimonials.length / testimonialsPerPage);
  const currentTestimonials = testimonials.slice(
    currentPage * testimonialsPerPage,
    (currentPage + 1) * testimonialsPerPage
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
            <div className="mx-auto mt-4 h-1 w-20 bg-[#FF8F8F]"></div>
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
                className="border-[#FF8F8F] text-[#FF8F8F] hover:bg-[#3E201E]/40"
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
                      i === currentPage ? "bg-[#FF8F8F]" : "bg-gray-500"
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={nextPage}
                className="border-[#FF8F8F] text-[#FF8F8F] hover:bg-[#3E201E]/40"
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
