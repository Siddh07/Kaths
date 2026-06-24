"use client";
import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Categories } from "@/lib/db/schema";
import PageTextHeading from "./website/page-text-heading";
import CategoryCard from "./category-card";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CategoryCarouselProps {
  categories: Categories[] | null;
}


const categories = [{
  id: "1",
  name: "Cashmere",
  image: "/screen.png",
}, {
  id: "2",
  name: "Pashmina",
  image: "/screen.png",
}, {
  id: "3",
  name: "Wool",
  image: "/screen.png",
}, {
  id: "4",
  name: "Silk",
  image: "/screen.png",
}, {
  id: "5",
  name: "Cotton",
  image: "/screen.png",
}, {
  id: "6",
  name: "Accessories",
  image: "/screen.png",
},]

export function CategoryCarousel({ categories }: CategoryCarouselProps) {
  return (
    <section className="py-6 md:py-8 bg-white relative ">
      <div className="container mx-auto px-4">
        <PageTextHeading
          title="Explore Our Categories"
          description="Discover our exquisite collection of premium cashmere scarves and accessories, crafted for timeless elegance and everyday comfort."
          className="text-center"
        />

        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full "
        >
          <CarouselContent>
            {categories?.map((category: Categories) => (
              <CarouselItem
                key={category.id}
                className="basis-1/2 md:basis-1/4 lg:basis-1/4 gap-2"
              >
                <CategoryCard key={category.id} category={category} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="h-6 w-6 md:h-8 md:w-8 absolute top-1/2 left-0 bg-primary hover:bg-primary text-white p-2 rounded-full hover:text-white" />
          <CarouselNext className="h-6 w-6 md:h-8 md:w-8 absolute top-1/2 right-0 bg-primary hover:bg-primary text-white p-2 rounded-full hover:text-white" />
        </Carousel>
      </div>

      <div className="mt-6 flex items-center justify-center gap-1 text-lg">
        <Link
          href="/categories"
          className="flex items-center gap-1 text-primary font-medium hover:underline group"
        >
          <p className="underline cursor-pointer">View all</p>
          <ArrowRight className="h-4 w-4 mt-1 group-hover:translate-x-2 ease-in-out duration-700" />
        </Link>
      </div>
    </section>
  );
}
