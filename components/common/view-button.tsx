import Link from "next/link";
import { Eye } from "lucide-react";
import React from "react";

interface ViewButtonProps {
  href: string;
  title: string;
  icon?: React.ReactNode;
  prefetch?: boolean;
}

export default function ViewButton({ href, title, icon, prefetch = false }: ViewButtonProps) {
  return (
    <Link
      prefetch={prefetch}
      href={href}>
      <span className="flex cursor-default select-none items-center gap-1 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 ">
        {icon || <Eye size={16} />}
        <p>{title}</p>
      </span>
    </Link>
  );
}