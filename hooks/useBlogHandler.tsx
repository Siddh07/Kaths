"use client";
import { useTransition, useState, useCallback } from "react";
import { createBlog, deleteBlog } from "@/actions/blog";
import { toast } from "sonner";
import { BlogFormValues } from "@/form-schemas/blog";
import { useRouter } from "next/navigation";
import { useDeleteImagesFromSupabase } from "./useDeleteImagesFromSupabase";

export function useBlogActions() {
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isDeleting, startDeletingTransition] = useTransition();
  const router = useRouter();

  const handleBlogDelete = useCallback((id: string) => {
    setDeletingId(id);
    startDeletingTransition(async () => {
      const result = await deleteBlog(id);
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
        await useDeleteImagesFromSupabase([result.data.thumbnail]);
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
  const handleBlogCreate = useCallback( 
    async (
      values: BlogFormValues,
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
          uploadedUrl = await uploadImage(slugify(values.title), "blogs");  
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
        const result = await createBlog({ ...values, thumbnail: uploadedUrl ?? "" });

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
        router.push("/dashboard/blogs");
      });
    },
    []
  );

  return {
    deletingId,
    isDeleting,
    handleBlogDelete,
    isCreating,
    handleBlogCreate,
  };
}