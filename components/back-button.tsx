import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function Backbutton({ href }: { href: string }) {
  return (
    <Link
      href="/categories"
      className="inline-block rounded-full border border-primary p-3 text-primary hover:bg-primary hover:text-white focus:ring-3 focus:outline-hidden transition-all"
    >

      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
      >
        <path
          fill="currentColor"
          d="m7.825 13l5.6 5.6L12 20l-8-8l8-8l1.425 1.4l-5.6 5.6H20v2z"
        />
      </svg>
    </Link>
  );
}
