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
import { Categories } from "@/lib/db/schema";
import AutoPlay from "embla-carousel-autoplay";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CategoryCarouselProps {
  categories: Categories[] | null;
}

const dummyCategories = [
  {
    id: "1",
    name: "Cashmere",
    slug: "cashmere",
    thumbnail: "/category/category1.png",
    description: "Experience the ultimate softness and warmth with our handwoven pure cashmere accessories."
  },
  {
    id: "2",
    name: "Pashmina",
    slug: "pashmina",
    thumbnail: "/category/category2.png",
    description: "Timeless elegance crafted from premium fine-grade pashmina wool, perfect for any occasion."
  },
  {
    id: "3",
    name: "Wool",
    slug: "wool",
    thumbnail: "/category/category3.png",
    description: "Durable, cozy, and breathable virgin wool accessories for every day comfort."
  },
  {
    id: "4",
    name: "Silk",
    slug: "silk",
    thumbnail: "/category/category4.png",
    description: "Luxuriously smooth and lightweight silk blends designed with premium refined finish."
  },

];

export function CategoryCarousel({ categories }: CategoryCarouselProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  const displayCategories = categories && categories.length > 0
    ? categories
    : (dummyCategories as any);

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
    <div className="max-w-7xl mx-auto px-4 py-16">
      {/* Premium Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">

        <h2 className="text-4xl md:text-5xl font-bold font-serif text-[#2C2C2A] tracking-tight">
          Curated Collections
        </h2>
        <div className="w-16 h-[1.5px] bg-[#2C2C2A]/30 mx-auto my-4" />
        <p className="text-stone-500 font-sans text-sm md:text-base leading-relaxed max-w-xl mx-auto">
          Discover authentic Himalayan luxury, handwoven from the world's finest natural fibers with heritage craftsmanship.
        </p>
      </div>

      {/* Multi-Item Carousel */}
      <div className="w-full relative">
        <Carousel
          setApi={setApi}
          className="w-full"
          opts={{ align: "start", loop: true }}
          plugins={[AutoPlay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true })]}
        >
          <CarouselContent className="-ml-4">
            {displayCategories.map((category: any) => (
              <CarouselItem
                key={category.id}
                className="basis-[85%] sm:basis-1/2 lg:basis-1/3 p-4 pl-4"
              >
                <Link href='/' className="block group">
                  <div className="relative overflow-hidden aspect-[3/4] w-full rounded-none bg-stone-100 shadow-sm border border-stone-200/30">
                    {category.thumbnail && (
                      <Image
                        fill
                        sizes="(max-w-768px) 85vw, (max-w-1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        src={category.thumbnail}
                        alt={category.name}
                        priority
                      />
                    )}
                    {/* Dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent transition-opacity duration-500" />

                    {/* Content overlay */}
                    <div className="absolute inset-0 flex flex-col justify-end p-6 text-white z-10">
                      <h3 className="text-xl md:text-2xl font-serif tracking-wide mb-2 transition-transform duration-300 group-hover:-translate-y-1">
                        {category.name}
                      </h3>

                      <p className="text-xs text-stone-200/90 leading-relaxed max-w-[260px] line-clamp-2 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out">
                        {category.description || `Explore our high quality selection of premium ${category.name?.toLowerCase()}.`}
                      </p>

                      <div className="flex items-center gap-1.5 mt-4 text-[11px] font-sans tracking-widest uppercase text-stone-300 font-semibold group-hover:text-white transition-colors duration-300">
                        Explore Collection
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                      </div>
                    </div>
                  </div>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Controls & Indicators */}
          <div className="flex items-center justify-between mt-8 max-w-6xl mx-auto px-4">
            {/* Arrows */}
            <div className="flex gap-3">
              <CarouselPrevious className="static translate-y-0 border border-stone-300 hover:border-stone-800 bg-transparent text-stone-700 hover:text-stone-900 transition-colors h-10 w-10" />
              <CarouselNext className="static translate-y-0 border border-stone-300 hover:border-stone-800 bg-transparent text-stone-700 hover:text-stone-900 transition-colors h-10 w-10" />
            </div>
          </div>
        </Carousel>
      </div>
    </div>
  );
}
