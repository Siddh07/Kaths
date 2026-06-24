"use client";
import React, { useState } from "react";
import Imagezoom from "@/components/image-zoom";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import parse from "html-react-parser";

export default function ProductDetailsCard({
  product,
}: {
  product: {
    id: string;
    name: string;
    fabric_quality: string | null;
    dimension: string | null;
    fabric_composition: string | null;
    sheets: number | null;
    thumbnail1: string;
    thumbnail2: string;
    thumbnail3: string;
    extra_feature: string | null;
    category_id: string | null;
    description: string | null;
  };
}) {
  const [activeThumbnail, setActiveThumbnail] = useState(product.thumbnail1);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const handleThumbnailClick = (thumbnail: string) => {
    setActiveThumbnail(thumbnail);
  };


  const details = [
    { label: "Fabric Quality", value: product.fabric_quality },
    { label: "Dimensions", value: product.dimension },
    { label: "Fabric Composition", value: product.fabric_composition, fallback: "See Packaging" },
    { label: "Total Sheets", value: product.sheets },
    { label: "Extra Feature", value: product.extra_feature, fallback: "None" },
  ];


  return (
    <div className="max-w-6xl mx-auto w-full flex flex-col md:flex-row md:gap-x-8 items-start space-y-10 md:space-y-20 mt-8">
      {/* Image Section */}
      <motion.div
        ref={ref}
        className="w-full md:w-1/2"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.6 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeThumbnail}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full">
            <Imagezoom src={activeThumbnail} />
          </motion.div>
        </AnimatePresence>
        <div className="flex space-x-3 mt-2">
          {[product.thumbnail1, product.thumbnail2, product.thumbnail3].filter(Boolean).map((thumbnail, index) => (
            <motion.img
              key={index}
              src={thumbnail}
              alt={`Thumbnail ${index + 1}`}
              className={`h-20 w-20 rounded-lg cursor-pointer ${activeThumbnail === thumbnail ? "border-2 border-secondary" : "border border-gray-300"}`}
              onClick={() => handleThumbnailClick(thumbnail)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300 }}
            />
          ))}
        </div>
      </motion.div>

      {/* Details Section */}
      <motion.div
      className="w-full md:w-1/2 md:mt-0"
      initial={{ opacity: 0, x: -50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <motion.div
        className="space-y-5 text-gray-700 text-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="flex justify-between">
          <span className="font-bold text-2xl md:text-3xl">
            Product <span className="text-primary">Details</span>
          </span>
        </div>

        <div className="space-y-3">
          {details.map((detail, index) => (
            <ProductDetailItem key={index} {...detail} />
          ))}
        </div>
      </motion.div>

      {product.description && (
        <div className="mt-4 text-gray-700">{parse(product.description)}</div>
      )}
    </motion.div>
    </div>
  );
}


const ProductDetailItem = ({ label, value, fallback = "N/A" }:any) => {
  if (!value) return null;

  return (
    <>
      <div className="flex justify-between">
        <span className="font-bold">{label}:</span>
        <span>{value || fallback}</span>
      </div>
      <hr />
    </>
  );
};