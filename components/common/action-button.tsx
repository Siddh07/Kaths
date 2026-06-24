import { cn } from "@/lib/utils";
import { FilePenLine } from "lucide-react";
import React from "react";

interface ActionButtonProps {
  icon?: React.ReactNode;
  title: string;
  onClick?: () => void;
  className?: string;
}

export default function ActionButton({ icon = <FilePenLine size={16} />, title, onClick, className }: ActionButtonProps) {
  return (
    <span
      onClick={onClick}
      className={cn("flex cursor-default select-none items-center gap-1 px-2 py-1.5 text-sm outline-none transition-colors hover:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className)}>
      {icon}
      <p>{title}</p>
    </span>
  );
}