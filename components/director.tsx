"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

interface DirectorCardProps {
  name: string;
  position: string;
  imageUrl: string;
}

export default function DirectorCard({ name, position, imageUrl }: DirectorCardProps) {
  return (
    <Card className="max-w-xs w-full shadow-lg rounded-xl overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-48 w-full">
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover"
        />
      </div>
      <CardContent className="p-4 text-center">
        <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
        <p className="text-sm text-gray-500">{position}</p>
      </CardContent>
    </Card>
  );
}
