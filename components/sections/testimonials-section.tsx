"use client";
import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import AutoPlay from "embla-carousel-autoplay";
import { Star } from "lucide-react";
import PageTextHeading from "../website/page-text-heading";

// Optional: Define your prop interface if you plan to pass data dynamically
interface TestimonialCarouselProps {
  testimonials?: typeof dummyTestimonials;
}

const dummyTestimonials = [
  {
    id: "1",
    name: "Sarah Johnson",
    role: "Aviation Company",
    avatar: "/page-picture/testimonal1.webp",
    rating: 5,
    text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
  },
  {
    id: "2",
    name: "Sarah Johnson",
    role: "Aviation Company",
    avatar: "/page-picture/testimonal3.webp",
    rating: 4,
    text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
  },
  {
    id: "3",
    name: "Sarah Johnson",
    role: "Aviation Company",
    avatar: "/page-picture/testimonal2.webp",
    rating: 5,
    text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
  },
  {
    id: "4",
    name: "Sarah Johnson",
    role: "Aviation Company",
    avatar: "/page-picture/testimonal2.webp",
    rating: 5,
    text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
  }
];

export default function TestimonialsSection({ testimonials = dummyTestimonials }: TestimonialCarouselProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  const displayData = testimonials && testimonials.length > 0 ? testimonials : dummyTestimonials;

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 flex flex-col items-center gap-8">

      <div className="w-full relative transition-all duration-1000">
        <PageTextHeading
          title="Our Happy Customers"
          description="What our customers say about us."
        />
        <Carousel
          setApi={setApi}
          className="w-full"
          opts={{ align: "start", loop: true }}
          plugins={[AutoPlay({ delay: 4000 })]}
        >
          <CarouselContent className="-ml-4">
            {displayData.map((testimonial) => (
              <CarouselItem key={testimonial.id} className="pl-4 basis-full md:basis-1/2 lg:basis-1/3 pb-2">
                <Card className=" bg-white border border-gray-200 shadow-sm rounded-xl h-full">
                  <CardContent className="p-6 flex flex-col gap-4">

                    {/* Header: Avatar and Info */}
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12 bg-gray-100">
                        <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                        <AvatarFallback className="text-gray-600 font-medium">
                          {testimonial.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="text-base font-semibold text-gray-900">{testimonial.name}</span>
                        <span className="text-sm text-gray-500">
                          {testimonial.role}  <span className="font-bold text-gray-900"></span>
                        </span>
                      </div>
                    </div>

                    {/* Star Ratings */}
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${i < testimonial.rating
                            ? "fill-[#f97316] text-[#f97316]" // Tailwind Orange-500
                            : "fill-[#ffedd5] text-[#ffedd5]" // Tailwind Orange-100 for empty stars
                            }`}
                        />
                      ))}
                    </div>

                    {/* Testimonial Text */}
                    <p className="text-gray-700 leading-relaxed">
                      {testimonial.text}
                    </p>

                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Controls & Indicators */}
          <div className="flex items-center justify-between mt-8">

            <div className="flex gap-2 relative">
              <CarouselPrevious className="static translate-y-0 hover:bg-gray-100" />
              <CarouselNext className="static translate-y-0 hover:bg-gray-100" />
            </div>
          </div>
        </Carousel>
      </div>

    </div>
  );
}