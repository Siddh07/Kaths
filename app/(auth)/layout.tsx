import React from "react";
import { ClerkProvider } from "@clerk/nextjs";

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  return <ClerkProvider dynamic>{children}</ClerkProvider>;
}
