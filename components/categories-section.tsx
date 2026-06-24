import React from "react";
import CategoryCard from "./category-card";
import { ICategory } from "@/interfaces";

export default function CategoriesSection({ categories }: { categories: ICategory[] }) {
  return (
    <div className=" grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-2 md:gap-4  ">
      {categories?.map((category: ICategory, index: number) => (
        <CategoryCard
          key={index}
          category={category}
        />
      ))}
    </div>
  );
}
