import React from "react";
import ProductGridShow from "./product-grid-show";
import { IProductPreview } from "@/interfaces";
import { getProductsPreview } from "@/actions/product";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import ProductCard from "../product-card";
import PageTextHeading from "../website/page-text-heading";

export default async function ProductSection() {
  const response = await getProductsPreview();
  if (response.error || !response.data) {
    return (
      <p className="h-screen flex items-center justify-center ">
        OOPS! Something went wrong
      </p>
    );
  }
  const products: IProductPreview[] = response.data;
  return (
    <div className="container mx-auto px-4 md:px-6 pt-8">
      <PageTextHeading
        title="Explore Products (Most Selling Products)"
        description="Explore our wide range of products and own your way."
        className="text-center"
      />
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
        {products.slice(0,4).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="mt-6 flex items-center justify-center gap-1 text-lg">
        <Link
          href="/products"
          className="flex items-center gap-1 text-primary font-medium hover:underline group"
        >
          <p className="underline cursor-pointer">View all</p>
          <ArrowRight className="h-4 w-4 mt-1 group-hover:translate-x-2 ease-in-out duration-700" />
        </Link>
      </div>
    </div>
  );
}
