"use client";
import { useTransition, useState, useCallback } from "react";
import { createProductSample, deleteProductSample } from "@/actions/sample-product";
import { toast } from "sonner";
import { ProductSampleFormValues } from "@/form-schemas/product-sample";    
import { useDeleteImagesFromSupabase } from "./useDeleteImagesFromSupabase";

export function useProductSampleActions() {
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isDeleting, startDeletingTransition] = useTransition();
  
  // Call the hook at the top level of your component
  const deleteImagesFromSupabase = useDeleteImagesFromSupabase;

  const handleProductSampleDelete = useCallback((id: string) => {
    setDeletingId(id);
    startDeletingTransition(async () => {
      const result = await deleteProductSample(id);
      if (result.error) {
        toast.error("Error!", {
          description: result.msg,
          action: {
            label: "Close",
            onClick: () => console.log("Undo"),
          },
        });
        return;
      }
      if (result.data?.sample) {
        // Use the function instead of calling the hook directly
        await deleteImagesFromSupabase([result.data.sample]);
      }
      toast.success("Success!", {
        description: result.msg,
        action: {
          label: "Close",
          onClick: () => console.log("Undo"),
        },
      });
      setDeletingId(null);
    });
  }, [deleteImagesFromSupabase]);

  const [isCreating, startCreatingTransition] = useTransition();
  const handleProductSampleCreate = useCallback(
    async (
      values:ProductSampleFormValues,    
      options: {
        croppedImage?: string | null;
        uploadImage: (name: string, folder: string) => Promise<string | null>;
        slugify: (text: string) => string;
        resetForm: () => void;
        resetUpload: () => void;
        setCroppedImage: (image: string) => void;
      }
    ) => {
      const { croppedImage, uploadImage, slugify, resetForm, resetUpload, setCroppedImage } = options;
      startCreatingTransition(async () => {
        // If image is cropped, then only upload the image
        let uploadedUrl = null;
        if (croppedImage) {
          uploadedUrl = await uploadImage(slugify(values.sample), "productSamples");
          if (!uploadedUrl) {
            toast.error("Error!", {
              description: "Uploading image failed, please try again.",
              action: {
                label: "Close",
                onClick: () => console.log("Undo"),
              },
            });
            return;
          }
        }
        // Save the ProductSample to the database
        const result = await createProductSample({ ...values, sample: uploadedUrl ?? "" });
        // If there is an error, then show the error and stop the process
        if (result.error) {
          toast.error("Error!", {
            description: result.msg,
            action: {
              label: "Close",
              onClick: () => console.log("Undo"),
            },
          });
          return;
        }
        // If there is no error, then show the success message and reset the form
        toast.success("Success!", {
          description: result.msg,
          action: {
            label: "Close",
            onClick: () => console.log("Undo"),
          },
        });
        // Reset the form and close modal
        resetForm();
        resetUpload();
        setCroppedImage("");
      });
    },
    []
  );

  return {
    deletingId,
    isDeleting,
    handleProductSampleDelete,
    isCreating,
    handleProductSampleCreate,
  };
}