import React from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info } from "lucide-react";

interface AlertBoxProps {
  variant?: "default" | "destructive";
  title: string;
  description?: string;
}

export default function AlertBox({ variant = "default", title, description }: AlertBoxProps) {
  return (
    <Alert variant={variant}>
      <Info size={20} />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription className=" text-muted-foreground">{description}</AlertDescription>
    </Alert>
  );
}