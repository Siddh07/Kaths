"use client";
import { useState, useCallback } from "react";
import { toast } from "sonner";
import { UseFormSetValue } from "react-hook-form";

const DEFAULT_MAX_SIZE_IN_MB = 5; // 5MB
const DEFAULT_FORM_FIELD = "thumbnail"; // form field name

export function useFileChangeHandler(options: { maxSizeInMB?: number; formField?: string; setValue?: UseFormSetValue<any>; onSuccess?: (imageSource: string) => void }) {
  const { maxSizeInMB = DEFAULT_MAX_SIZE_IN_MB, formField = DEFAULT_FORM_FIELD, setValue, onSuccess } = options;
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
        setIsLoading(true);

        // Check file size before processing
        const file = e.target.files[0];
        if (file.size > maxSizeInMB * 1024 * 1024) {
          // 1024 * 1024 = 1MB
          toast.error("Image too large", {
            description: `Maximum file size is ${maxSizeInMB}MB. Please select a smaller image.`, // 1024 * 1024 = 1MB
            action: {
              label: "Close",
              onClick: () => console.log("Undo"),
            },
          });
          setIsLoading(false);
          return;
        }

        // Create a file reader to load the image first
        const reader = new FileReader();
        reader.onloadend = () => {
          // Only update the image source once it's fully loaded
          if (typeof reader.result === "string") {
            // Update form field value if setValue is provided
            if (setValue && formField) {
              setValue(formField, e.target.value);
            }

            setIsLoading(false);

            // Call success callback with the image source
            if (onSuccess) {
              onSuccess(reader.result);
            }
          }
        };

        reader.readAsDataURL(file);
      }
    },
    [maxSizeInMB, formField, setValue, onSuccess]
  );

  return {
    isLoading,
    handleFileChange,
  };
}