"use client";

import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import PageTextHeading from "../website/page-text-heading";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    rating: 5,
    title: "Soft and Perfect for Our Team",
    content:
      "We ordered these scarves for our crew — super soft, comfy, and stylish. Still look new after many washes!",
    author: "NICEAR",
    role: "Aviation Company",
    picture: "/page-picture/testimonal1.webp",
  },
  // {
  //   id: 2,
  //   rating: 5,
  //   title: "Sold Out Fast!",
  //   content:
  //     "Our boutique stock sold out quickly! Customers loved the softness, colors, and quality.",
  //   author: "Marcia",
  //   role: "Production Manager",
  //   picture: "/page-picture/testimonal2.webp",
  // },
  // {
  //   id: 3,
  //   rating: 5,
  //   title: "Beautiful and Personal Gift",
  //   content:
  //     "Had a scarf made with my kids’ drawings — the print was clear, colors vibrant, and fabric super soft.",
  //   author: "Bolette Ardahl",
  //   role: "Digital Consultant",
  //   picture: "/page-picture/testimonal3.webp",
  // },
  // {
  //   id: 4,
  //   rating: 5,
  //   title: "Top-Quality Craftsmanship",
  //   content:
  //     "Alin’s team delivered high-quality scarves with luxurious feel and stunning detail. Exceeded my expectations!",
  //   author: "Cecelia",
  //   role: "Designer",
  //   picture: "/page-picture/testimonal7.webp",
  // },
  // {
  //   id: 5,
  //   rating: 5,
  //   title: "Luxurious and Worth It",
  //   content:
  //     "Soft, light, and warm — the best cashmere I’ve owned. Great packaging and fast delivery too!",
  //   author: "Rita",
  //   role: "Fashion Retailer",
  //   picture: "/page-picture/testimonal5.webp",
  // },
];

export default function TestimonialsSection() {
  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false })
  );

  return (
    <section className="container mx-auto px-4 md:px-6 pb-12">
      <PageTextHeading
        title="Our Happy Customers"
        description="What our customers say about us."
      />
      <Carousel
        plugins={[plugin.current]}
        className="w-full mx-auto"
        opts={{
          align: "start",
          loop: true,
        }}
      >
        <CarouselContent>
          {testimonials.map((testimonial) => (
            <CarouselItem
              key={testimonial.id}
              className="md:basis-1/2 lg:basis-1/3"
            >
              <div className="bg-white border border-primary rounded-lg p-6 h-full flex flex-col justify-between">
                <div className="flex gap-2 border-b border-border pb-3">
                  <Image
                    src={testimonial.picture}
                    alt="personimage"
                    height={100}
                    width={100}
                    className="h-12 w-12 rounded-full"
                  />
                  <div>
                    <p className="font-bold font-twcen">{testimonial.author}</p>
                    <p className="text-gray-700 font-twcen">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mt-2">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <span key={i} className="text-yellow-600 text-lg">
                      ★
                    </span>
                  ))}
                </div>
                <h3 className="font-bold font-twcen text-xl mb-2">
                  {testimonial.title}
                </h3>
                <p className="text-gray-700 font-twcen text-xl leading-relaxed mb-4">
                  {testimonial.content}
                </p>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="h-6 w-6 md:h-8 md:w-8 absolute top-1/2 -left-8 bg-primary text-white p-2 rounded-full" />
        <CarouselNext className="h-6 w-6 md:h-8 md:w-8 absolute top-1/2 -right-8 bg-primary text-white p-2 rounded-full" />
      </Carousel>
    </section>
  );
}
