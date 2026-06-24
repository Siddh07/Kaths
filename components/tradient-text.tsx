import { cn } from "@/lib/utils";
import React from "react";

interface GradientTextProps {
  text: string;
  className?: string;
}

export default function GradientText({ text, className }: GradientTextProps) {
  return <span className={cn(" bg-gradient-to-r from-primary via-pink-500   to-primary  bg-clip-text text-transparent", className )}>{text}</span>;
}
