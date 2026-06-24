"use client";

import { useState, useEffect } from "react";
import Image from "next/image";


const CASHMERE_IMAGES = [
  {
    src: "/1.webp",
    alt: "Pink cashmere shawl with CH Nepal branding",
  },
  { src: "/2.webp", alt: "Beige cashmere scarf" },
  { src: "/3.webp", alt: "Beige cashmere scarf" },
];

export default function CashmerInfo() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? CASHMERE_IMAGES.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setCurrentImageIndex((prev) =>
      prev === CASHMERE_IMAGES.length - 1 ? 0 : prev + 1
    );
  };

  useEffect(() => {
    const interval = setInterval(goToNext, 4000); // 4000ms = 4s
    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  return (
    <section className="container mx-auto grid grid-cols-1 md:grid-cols-9 px-4 md:px-6 gap-4 md:gap-6">
      <div className="md:col-span-4 flex flex-col justify-center">
        <h2 className="text-3xl md:text-4xl font-bold  text-primary mb-4">Cashmere-info</h2>

        <div className="text-gray-700 font-twcen  space-y-4 mb-8 text-xl">
           Fine-quality pure cashmere (pashmina) is among the rarest and most precious natural fibers in the world. It is the “diamond fiber,” obtained from the undercoat of the Capra hircus mountain goat (locally known as Chyangra) found in the Himalayas. Renowned for its remarkable lightness, warmth, and delicately caressing touch,  cashmere (pashmina)  offers one of life’s ultimate luxuries  products. 
Cashmere of exceptional quality delivers unmatched elegance, comfort, and practicality—luxurious yet durable, it stands as a timeless expression of refined craftsmanship
        </div>

        {/* Goats Image */}
        <div className="w-full">
          <Image
            src="/page-picture/goat.png"
            alt="Himalayan goats - source of cashmere"
            width={100}
            height={100}
            className="rounded md:h-[400px] w-full"
          />
        </div>
      </div>

      {/* Right Section - Slideshow */}
      <div className="md:col-span-5 flex flex-col items-center justify-center relative">
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="relative w-full md:h-full h-96">
            <Image
              src={CASHMERE_IMAGES[currentImageIndex].src || "/placeholder.svg"}
              alt={CASHMERE_IMAGES[currentImageIndex].alt}
              fill
              className="object-cover rounded-lg transition-opacity duration-700 ease-in-out"
              priority
            />
          </div>

          {/* Navigation Buttons */}
          {/* <Button
            onClick={goToPrevious}
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-50 rounded-full"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>

          <Button
            onClick={goToNext}
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-50 rounded-full"
            aria-label="Next image"
          >
            <ChevronRight className="h-6 w-6" />
          </Button> */}
        </div>
      </div>
    </section>
  );
}
