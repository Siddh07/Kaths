"use client";
import { useTransition, useState, useCallback } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useDeleteImagesFromSupabase } from "./useDeleteImagesFromSupabase";
import { createDirector, deleteDirector } from "@/actions/director";
import { DirectorFormValues } from "@/form-schemas/director";

export function useDirectorActions() {
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isDeleting, startDeletingTransition] = useTransition();
  const router = useRouter();

  const handleDirectorDelete = useCallback((id: string) => {
    setDeletingId(id);
    startDeletingTransition(async () => {
      const result = await deleteDirector(id);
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

      if (result.data?.image) {
        await useDeleteImagesFromSupabase([result.data.image]);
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
  }, []);

  const [isCreating, startCreatingTransition] = useTransition();
  const handleDirectorCreate = useCallback( 
    async (
      values: DirectorFormValues,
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
          uploadedUrl = await uploadImage(slugify(values.name), "directors");  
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

        // Save the blog to the database 
        const result = await createDirector({ ...values, image: uploadedUrl ?? "" });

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
        router.push("/dashboard/directors");
      });
    },
    []
  );

  return {
    deletingId,
    isDeleting,
    handleDirectorDelete,
    isCreating,
    handleDirectorCreate,
  };
}