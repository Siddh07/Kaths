"use client";
import React from "react";
import InnerImageZoom from "react-inner-image-zoom";

export default function Imagezoom({ src }: { src: string }) {
  return (
    <InnerImageZoom
      className="h-auto w-auto max-w-full max-h-full"
      src={src}
      width={500}
      height={500}
    />
  );
}
