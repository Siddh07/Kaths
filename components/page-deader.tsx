"use client";
import React from "react";

export default function DashBoardPageHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div>
      <h1 className=" text-lg font-medium">{title}</h1>
      <p className=" text-sm text-muted-foreground ">{description}</p>
    </div>
  );
}