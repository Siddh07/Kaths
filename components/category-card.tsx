"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { ICategory } from "@/interfaces";
import { ArrowRight } from "lucide-react";

export default function CategoryCard({ category }: { category: ICategory }) {
  return (
    <div className="relative overflow-hidden group">
      <Link
        prefetch={true}
        href={`/categories/${category.slug}`}
        className="block relative"
      >
        <Image
          src={category.thumbnail || "/placeholder.svg"}
          alt={category.name}
          height={100}
          width={100}
          priority
          quality={100}
          unoptimized={true}
          className="h-48 md:h-[400px] w-full"
        />

        <div className="px-2.5 flex flex-col items-center justify-center md:px-5 py-1.5 md:py-3 space-y-1">
          <motion.h2 className="text-sm md:text-lg font-semibold transition-transform duration-300 group-hover:translate-x-2 text-gray-700 line-clamp-2">
            {category.name}
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex items-center text-sm font-semibold group-hover:text-primary"
          >
            <span className="mr-2 text-gray-600 text-xs underline md:text-sm group-hover:text-primary">
              View Category
            </span>
          </motion.div>
        </div>
      </Link>
    </div>
  );
}
