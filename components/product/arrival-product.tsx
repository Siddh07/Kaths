"use client";

import { useState } from "react";
import Image from "next/image";
import PageTextHeading from "../website/page-text-heading";

export default function SampleGrid({ images }: { images: any[] }) {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="container mx-auto mb-6 md:mb-12 px-4 md:px-6">
      <PageTextHeading
        title="New Arrivals"
        description={`Introducing our latest product samples for ${new Date().getFullYear()}. Browse through the newest designs and variations to see what’s new and trending in our collection.`}
        className="text-center"
      />
      <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {images.map((image, index) => (
          <div
            key={index}
            className="bg-white rounded-xl border border-primary/10 shadow-sm hover:shadow-lg transition-all duration-300 p-1 cursor-pointer"
            onClick={() => setSelected(image.sample)}
          >
            <div className="w-full aspect-square overflow-hidden rounded-lg">
              <Image
                src={image.sample}
                alt={`Sample ${index + 1}`}
                width={500}
                height={500}
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <button
            onClick={() => setSelected(null)}
            className="absolute top-4 right-4 bg-white text-black rounded-full w-10 h-10 shadow-lg flex items-center justify-center text-xl hover:bg-gray-200 transition"
          >
            ✕
          </button>

          {/* Large Image */}
          <div className="max-w-3xl w-full h-[90vh] overflow-hidden rounded-xl shadow-xl">
            <Image
              src={selected}
              alt="Selected Sample"
              width={100}
              height={100}
              className="w-full h-full rounded-lg object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
