"use client";
import { UserProfile } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { useTheme } from "next-themes";
import React from "react";

export default function Page() {
  const { theme, systemTheme } = useTheme();

  // Helper function to determine if dark mode is active
  const isDarkMode = () => {
    if (theme === "system") {
      return systemTheme === "dark";
    }
    return theme === "dark";
  };

  return (
    <div className="w-full flex items-center justify-center">
      <UserProfile
        appearance={{
          elements: {},

          baseTheme: isDarkMode() ? dark : undefined,
        }}
        routing="hash"
      />
    </div>
  );
}