"use client";
import { motion } from "framer-motion";
import React from "react";
import { cn } from "@/lib/utils";

interface PageTextHeadingProps {
  pill?: string;
  title: string;
  description?: string;
  className?: string;
}

export default function PageTextHeading({ title, description, className, pill }: PageTextHeadingProps) {
  return (
    <motion.div
      className={cn("text-center  space-y-1 lg:w-7/12 mx-auto mb-6 md:mb-8", className)}>
      <h6 className="text-primary font-semibold">{pill}</h6>
      <h2 className="text-3xl md:text-4xl font-twcen font-bold text-primary">{title}</h2>
      <p className="text-xl font-normal font-twcen opacity-80 max-w-2xl mx-auto mt-4">{description}</p>
    </motion.div>
  );
}
