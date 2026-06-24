import React from "react";
import PageTextHeading from "../website/page-text-heading";
import { IProductPreview } from "@/interfaces";
import ProductCard from "../product-card";

interface NewArrivalShowProps {
  products: IProductPreview[];
}

export default function NewArrivalShow({ products }: NewArrivalShowProps) {
  return (
    <div className="container mx-auto px-4 md:px-6">
      <PageTextHeading
        title="New Arrivals"
        description="Discover our latest collection of new arrivals."
        className="text-center"
      />

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
