"use client";
import { useTransition, useState, useCallback } from "react";
import { createBanner, deleteBanner } from "@/actions/banner";
import { toast } from "sonner";
import { BannerFormValues } from "@/form-schemas/banner";    
import { useDeleteImagesFromSupabase } from "./useDeleteImagesFromSupabase";

export function useBannerActions() {
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isDeleting, startDeletingTransition] = useTransition();
  
  // Call the hook at the top level of your component
  const deleteImagesFromSupabase = useDeleteImagesFromSupabase;

  const handleBannerDelete = useCallback((id: string) => {
    setDeletingId(id);
    startDeletingTransition(async () => {
      const result = await deleteBanner(id);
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
      if (result.data?.thumbnail) {
        // Use the function instead of calling the hook directly
        await deleteImagesFromSupabase([result.data.thumbnail]);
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
  const handleBannerCreate = useCallback(
    async (
      values: BannerFormValues,    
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
          uploadedUrl = await uploadImage(slugify(values.thumbnail), "banners");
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
        // Save the banner to the database
        const result = await createBanner({ ...values, thumbnail: uploadedUrl ?? "" });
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
    handleBannerDelete,
    isCreating,
    handleBannerCreate,
  };
}