import { X } from "lucide-react";
import React from "react";

export default function FileRemoveIcon() {
  return (
    <button
      type="button"
      title="Remove image"
      className="absolute top-1 right-1 bg-red-300 text-white rounded-full p-1 hover:bg-red-400 duration-300">
      <X size={16} />
    </button>
  );
}