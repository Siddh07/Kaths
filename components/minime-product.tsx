// "use client";
// import Link from "next/link";
// import Image from "next/image";
// import { motion } from "framer-motion";
// import type { IProductPreview } from "@/interfaces";

// export default function ProductCard({ product }: { product: IProductPreview }) {
//   return (
//     <div className="relative overflow-hidden rounded-md bg-gradient-to-r from-pink-100 to-purple-100 border border-primary/10 hover:border-pink-200 group transition-all duration-300">
//       <Link
//         prefetch={true}
//         href={`/products/${product.slug}`}
//         className="block relative">
//         <div className="relative h-24 md:h-64 overflow-hidden m-1.5 md:m-3 rounded-md bg-white">
//           <Image
//             src={product.thumbnail1 || "/placeholder.svg"}
//             alt={product.name}
//             fill
//             priority
//             quality={80}
//             className="object-contain transition-transform duration-300 ease-in-out group-hover:scale-110"
//           />
//         </div>

//         <div className="px-2.5 md:px-5 py-1.5 md:py-3 space-y-1 ">
//           <p className=" uppercase text-[10px] md:text-xs font-medium text-primary ">{product.category_name}</p>
//           <motion.h2 className="text-sm md:text-lg font-semibold transition-transform duration-300 group-hover:translate-x-2 text-gray-700 text-center md:text-left line-clamp-2">{product.name}</motion.h2>
//         </div>

//         <motion.div
//           whileHover={{ opacity: 0.7 }}
//           className="absolute inset-0 bg-gradient-to-t from-purple-500/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-50"
//         />
//       </Link>

//       <Link href={`${product.daraz_link}`}>

//       Buy Now
//       </Link>

    
//     </div>
//   );
// }


"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { IProductPreview } from "@/interfaces";

export default function MinimeProductCard({ product }: { product: IProductPreview }) {
  return (
    <div className="relative flex flex-col overflow-hidden rounded-md bg-[#c3d4c6] border border-primary/10 hover:border-[#b3c9b8] group transition-all duration-300">
      <Link
        prefetch={true}
        href={`/products/${product.slug}`}
        className="block relative"
      >
        <div className="relative h-24 md:h-64 overflow-hidden m-1.5 md:m-3 rounded-md bg-white">
          <Image
            src={product.thumbnail1 || "/placeholder.svg"}
            alt={product.name}
            fill
            priority
            quality={80}
            className="object-contain transition-transform duration-300 ease-in-out group-hover:scale-110"
          />
        </div>

        <div className="px-2.5 md:px-5 py-1.5 md:py-3 space-y-1">
          <p className="uppercase text-[10px] md:text-xs font-medium text-[#7CAB86]">
            {product.category_name}
          </p>
          <motion.h2 className="text-sm md:text-lg font-semibold transition-transform duration-300 group-hover:translate-x-2 text-gray-700 text-center md:text-left line-clamp-2">
            {product.name}
          </motion.h2>
        </div>

        <motion.div
          whileHover={{ opacity: 0.7 }}
          className="absolute inset-0 bg-gradient-to-t from-purple-500/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-50"
        />
      </Link>

      {/* Buy Now Button */}
      <div className="px-3 pb-3">
        <Link
          href={`${product.daraz_link}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-block text-center cursor-pointer bg-[#7CAB86] text-white font-medium py-2 rounded-md hover:bg-[#b3c9b8] transition-colors duration-300"
        >
          Buy Now
        </Link>
      </div>
    </div>
  );
}
