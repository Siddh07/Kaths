"use client";
import React, { useState } from "react";
import PageHeader from "@/components/page-header";
import Banner from "@/public/page-banner/page-banner2.png";
import "react-inner-image-zoom/lib/InnerImageZoom/styles.css";
import { IProduct } from "@/interfaces";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import parse from "html-react-parser";
import Imagezoom from "@/components/image-zoom";
import PageTextHeading from "./website/page-text-heading";
import Image from "next/image";

export default function ProductDetailSection({
  product,
}: {
  product: IProduct;
}) {
  const details = [
    { label: "Fabric Quality", value: product.design_number || null },
  ];

  const hasDetails = details.some((detail) => detail.value !== null);

  return (
    <>
      <PageHeader image={Banner} />
      <div className="container  mx-auto px-4  mb-12">
        <PageTextHeading title={product.name} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ProductGallery
            thumbnails={[
              product.thumbnail1 || "",
              product.thumbnail2 || "",
              product.thumbnail3 || "",
            ]}
          />
          <div className="space-y-4">
            {hasDetails && (
              <ProductSpecifications specifications={details as any} />
            )}
            {product.top_description && (
              <ProductDescription description={product.top_description || ""} />
            )}

          </div>
        </div>
      </div>
    </>
  );
}

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Specification {
  label: string;
  value: string | null;
  fallback?: string;
}

interface ProductSpecificationsProps {
  specifications: Specification[];
}

function ProductSpecifications({ specifications }: ProductSpecificationsProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-xl">Product Specifications</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3">
          {specifications.map((spec, index) => (
            <div key={index} className="pb-3 last:pb-0">
              {spec.value && (
                <div className="flex justify-between items-center">
                  <span className="font-medium text-muted-foreground">
                    {spec.label}
                  </span>
                  <span className="text-foreground">
                    {spec.value || spec.fallback}
                  </span>
                </div>
              )}
              {index < specifications.length - 1 && spec.value && (
                <hr className="mt-3" />
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

interface ProductDescriptionProps {
  description: string;
}

function ProductDescription({ description }: ProductDescriptionProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-xl">Description</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="prose prose-sm md:prose-base max-w-none prose-p:text-muted-foreground prose-headings:text-foreground text-muted-foreground ">
          {parse(description)}
        </div>
      </CardContent>
    </Card>
  );
}

import { cn } from "@/lib/utils";
interface ProductGalleryProps {
  thumbnails: string[];
}

function ProductGallery({ thumbnails }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  if (!thumbnails.length) {
    return (
      <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
        <p className="text-muted-foreground">No images available</p>
      </div>
    );
  }

  return (
    <div ref={ref} className="w-full">
      <div className="relative overflow-hidden rounded-lg bg-background">
        <AnimatePresence mode="wait">
          <div
            key={activeIndex}
            className="w-full h-full mx-auto p-2 md:p-4 overflow-hidden rounded-md bg-gradient-to-r from-secondary to-secondary border border-primary/10 hover:border-primary group transition-all duration-300 flex items-center justify-center"
          >
            <Imagezoom src={thumbnails[activeIndex] || "/placeholder.svg"} />
          </div>
        </AnimatePresence>
      </div>

      {thumbnails.length > 1 && (
        <div className="flex gap-3 mt-4 justify-center md:justify-start">
          {thumbnails.map((thumbnail, index) => (
            <button
              type="button"
              key={index}
              onClick={() => setActiveIndex(index)}
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
              aria-label={`View image ${index + 1}`}
              aria-current={activeIndex === index ? "true" : "false"}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={cn(
                  "h-16 w-16 md:h-20 md:w-20 rounded-md overflow-hidden",
                  "border-2 transition-colors duration-200",
                  activeIndex === index
                    ? "border-secondary shadow-sm"
                    : " hover:primary"
                )}
              >
                <Image
                  src={thumbnail || "/placeholder.svg"}
                  alt={`Thumbnail ${index + 1}`}
                  height={300}
                  width={300}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
