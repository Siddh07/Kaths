import React from "react";
import { IProductPreview } from "@/interfaces";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import ProductCard from "../product-card";
import PageTextHeading from "../website/page-text-heading";

const dummyProducts: IProductPreview[] = [
  { id: "1", name: "Product 1", slug: "product-1", thumbnail1: "/screen.png", category_name: "Cashmere", new_arrival: false, created_at: new Date(), updated_at: new Date() },
  { id: "2", name: "Product 2", slug: "product-2", thumbnail1: "/screen.png", category_name: "Cashmere", new_arrival: false, created_at: new Date(), updated_at: new Date() },
  { id: "3", name: "Product 3", slug: "product-3", thumbnail1: "/screen.png", category_name: "Pashmina", new_arrival: true, created_at: new Date(), updated_at: new Date() },
  { id: "4", name: "Product 4", slug: "product-4", thumbnail1: "/screen.png", category_name: "Pashmina", new_arrival: false, created_at: new Date(), updated_at: new Date() },
];

export default function ProductSection() {
  return (
    <div className="container mx-auto px-4 md:px-6 pt-8">
      <PageTextHeading
        title="Explore Products (Most Selling Products)"
        description="Explore our wide range of products and own your way."
        className="text-center"
      />
      <div data-aos="fade-up">




        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
          {dummyProducts.map((product) => (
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
    </div>
  );
}
