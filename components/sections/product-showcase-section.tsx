import * as React from "react";
import Image from "next/image";
import PageTextHeading from "../website/page-text-heading";

// ShadCN Carousel imports
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { getProductSamples } from "@/actions/sample-product";

export default async function ProductShowcaseSection() {
  const sampleProduct = await getProductSamples();
  if (sampleProduct.error || !sampleProduct.data) {
    return <p className="text-red-400">Oops! Something went wrong.</p>;
  }
  const allImages = sampleProduct.data;

  return (
    <section className="py-8 bg-background">
      <div className="container mx-auto px-4 text-center">
        <PageTextHeading
          title="Sample Products"
          description={`New samples launch for ${new Date().getFullYear()}`}
          className="text-center"
        />

        <div className="relative">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full  mx-auto"
          >
            <CarouselContent>
              {allImages.map((image, index) => (
                <CarouselItem
                  key={index}
                  className="basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/3"
                >
                  <div className="p-2">
                    <Image
                      src={image.sample}
                      alt={`Product ${index + 1}`}
                      width={500}
                      height={500}
                      className="rounded-xl w-full border border-primary/10 object-cover  "
                      loading="lazy"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Navigation Buttons */}
            <CarouselPrevious className="h-6 w-6 md:h-8 md:w-8 absolute top-1/2 -left-7 bg-primary hover:bg-primary text-white p-2 rounded-full hover:text-white" />
            <CarouselNext className="h-6 w-6 md:h-8 md:w-8 absolute top-1/2 -right-7 bg-primary hover:bg-primary text-white p-2 rounded-full hover:text-white" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
