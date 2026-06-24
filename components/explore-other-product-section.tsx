"use client";
import { getProductsPreview } from "@/actions/product";
import { IProductPreview } from "@/interfaces";
import React, { useEffect, useState, useTransition } from "react";
import ProductCard from "./product-card";
import PageTextHeading from "./website/page-text-heading";

export default function ExploreOtherProductSection() {
  const [products, setProducts] = useState<IProductPreview[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    startTransition(async () => {
      const response = await getProductsPreview();
      if (response.error || !response.data) {
        setError("Failed to fetch products");
        return;
      }
      setProducts(response.data);
    });
  }, []);

  return (
    <div className="container  mx-auto px-4 md:px-6 mb-6 md:mb-12   ">
      <PageTextHeading
        title="Explore Other Products"
        description="Explore our wide range of products and find the perfect one for your needs"
        className="text-center"
      />
      <div className="  grid grid-cols-2 md:grid-cols-4 sm:grid-cols-2  gap-2 md:gap-4 ">
        {products?.map((product: IProductPreview) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
}
