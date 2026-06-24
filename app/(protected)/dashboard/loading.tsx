import { Loader } from "lucide-react";
import React from "react";

export default function Loading() {
  return (
    <div className="flex items-center justify-center z-10  h-[50vh]">
      <div className=" flex items-center gap-2">
        <Loader
          size={16}
          className=" animate-spin"
        />
        <p>Page Loading...</p>
      </div>
    </div>
  );
}
