"use client";

import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Banners } from "@/lib/db/schema";

interface HeroSectionProps {
  banners: Banners[];
}

export function HeroSection({ banners }: HeroSectionProps) {
  return (
    <section
    id="home"
    className="container mx-auto relative"
  >
      <Carousel
        plugins={[
          Autoplay({
            delay: 4000,
          }),
        ]}
        className=" overflow-hidden rounded-none"
      >
        <CarouselContent className="h-full">
          {banners?.map((banner, index) => (
            <CarouselItem key={index} className=" h-full w-full">
              <Image
                src={banner.thumbnail}
                alt={`banner-${index}`}
                height={700}
                width={1905}
                className=" h-full w-full"
                priority={index === 0}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="h-6 w-6 md:h-8 md:w-8 absolute top-1/2 left-4 bg-primary hover:bg-primary text-white p-2 rounded-full hover:text-white" />
        <CarouselNext className="h-6 w-6 md:h-8 md:w-8 absolute top-1/2 right-4 bg-primary hover:bg-primary text-white p-2 rounded-full hover:text-white" />
      </Carousel>
    </section>
  );
}
