


"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { IProductPreview } from "@/interfaces";
import { ArrowRight } from "lucide-react";

export default function ProductCard({ product }: { product: IProductPreview }) {
  return (
    // <div className="relative flex flex-col overflow-hidden rounded-md bg-primary/10 border-primary/10 hover:border-secondary group transition-all duration-300">
    <div>
      <Link
        prefetch={true}
        href={`/products/${product.slug}`}
        className="block relative"
      >
        {/* <div className="relative h-48 md:h-64 overflow-hidden m-1.5  rounded-md bg-white"> */}
          <Image
            src={product.thumbnail1 || "/placeholder.svg"}
            alt={product.name}
            height={100}
            width={100}
            priority
            quality={100}
            unoptimized={true}
            className="w-full h-48 md:h-[400px] transition-transform duration-300 ease-in-out group-hover:scale-110"
          />
        {/* </div> */}

        <div className="px-2.5 flex flex-col items-center justify-center md:px-5 py-1.5 md:py-3 space-y-1">
          <motion.h2 className="text-base md:text-lg font-semibold transition-transform duration-300 group-hover:translate-x-2 text-gray-700 line-clamp-2">
            {product.name}
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex items-center text-sm font-semibold group-hover:text-primary"
          >
            <span className="mr-2 text-gray-600 text-xs underline md:text-sm group-hover:text-primary">
              View Details
            </span>
          </motion.div>
        </div>

        {/* <motion.div
          whileHover={{ opacity: 0.7 }}
          className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-50"
        /> */}
      </Link>
    </div>
  );
}
