"use client";

import Image from "next/image";
import Link from "next/link";

export default function DarazButton1() {
  return (
    <Link
      href="https://s.daraz.com.np/s.MzQH"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-16 right-6 z-50 w-16 h-16"
    >
      <Image src="/daraz-seeklogo.webp" alt="img" fill/>
    </Link>
  );
}