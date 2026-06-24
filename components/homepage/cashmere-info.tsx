"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const CASHMERE_IMAGES = [
  { src: "/screen.png", alt: "Pink cashmere shawl with CH Nepal branding" },
  { src: "/screen4.png", alt: "Beige cashmere scarf" },
  { src: "/screen3.png", alt: "Beige cashmere scarf" },
];

interface LegacySectionProps {
  heading?: string;
  body?: string;
  linkLabel?: string;
  linkHref?: string;
  images?: { src: string; alt: string }[];
}

export function LegacySection({
  heading = "A Legacy of Weaving",
  body = "For generations, the art of crafting true Pashmina has been a closely guarded secret, passed down through artisan families. Each thread tells a story of dedication, patience, and an uncompromising commitment to quality. Our heritage is not just in the fabric, but in the hands that meticulously weave it.",
  linkLabel = "Discover Our Story",
  linkHref = "/about",
  images = CASHMERE_IMAGES,
}: LegacySectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="bg-[#fcf9f8] px-8 md:px-16 lg:px-24 py-16 md:py-24">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 lg:gap-20">

        {/* Left — text */}
        <div className="flex-1 flex flex-col justify-center">
          <h2 className="font-serif font-light italic text-4xl lg:text-5xl leading-tight tracking-tight text-neutral-900 mb-7">
            {heading}
          </h2>
          <p className="text-sm leading-relaxed text-neutral-500 mb-8 max-w-sm text-justify">
            {body}
          </p>
          <Link
            href={linkHref}
            className="inline-flex  items-center gap-2 
            
            text-[11px] uppercase tracking-[0.12em] text-neutral-600 hover:text-neutral-900 transition-colors duration-200 group w-fit"
          >

            <div className="underline underline-offset-4">
              {linkLabel}
            </div>
            <span className="group-hover:translate-x-1 transition-transform duration-200">
              →
            </span>
          </Link>
        </div>

        {/* Right — auto-playing slideshow */}
        <div className="flex-1 w-full flex flex-col gap-4">
          <div className="relative w-full aspect-[1/1] overflow-hidden rounded-sm">
            {images.map((img, i) => (
              <Image
                key={img.src}
                src={img.src}
                alt={img.alt}
                fill
                className={`object-cover transition-opacity duration-700 ease-in-out ${i === currentIndex ? "opacity-100" : "opacity-0"
                  }`}
                priority={i === 0}
                sizes="(max-width: 1024px) and (max-height: 200px) 60vw"
              />
            ))}
          </div>

          {/* Dot indicators */}
          {images.length > 1 && (
            <div className="flex justify-center gap-2">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  aria-label={`Go to image ${i + 1}`}
                  className={`h-1 rounded-full transition-all duration-300 ${i === currentIndex
                    ? "w-6 bg-neutral-700"
                    : "w-2 bg-neutral-300"
                    }`}
                />
              ))}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}