"use client";
import React, { useEffect, useRef, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { FilePenLine, LoaderCircle } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import Cropper from "react-easy-crop";
import { z } from "zod";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { updateCategory, getCategoryById } from "@/actions/category";
import { toast } from "sonner";
import { useImageUpload } from "@/hooks/useImageUpload";
import slugify from "react-slugify";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import FileRemoveIcon from "@/components/file-remove-icon";
import { categoryFormSchema } from "@/form-schemas/category";
import FileUploadIcon from "@/components/file-upload-icon";
import { useFileChangeHandler } from "@/hooks/useFileChangeHandler";

interface ICategoryEditSheetProps {
  id: string;
}

export default function CategoryEditSheet({ id }: ICategoryEditSheetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [category, setCategory] = useState<any | undefined>(undefined);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Image upload hook for cropping and uploading images
  const { imageSrc, resetUpload, setImageSrc, setCroppedImage, crop, zoom, isCropping, setIsCropping, croppedImage, onCropComplete, uploadImage, setCrop, setZoom } = useImageUpload({
    width: 500,
    height: 500,
  });

  const form = useForm<z.infer<typeof categoryFormSchema>>({
    resolver: zodResolver(categoryFormSchema),
    defaultValues: {
      name: "",
      thumbnail: "",
      hierarchy: 0,
    },
  });

  const { isLoading, handleFileChange } = useFileChangeHandler({
    formField: "thumbnail",
    setValue: form.setValue,
    onSuccess: (imageSource: string) => {
      setImageSrc(imageSource);
      setIsCropping(true);
    },
  });

  useEffect(() => {
    const fetchCategory = async () => {
      startTransition(async () => {
        const response = await getCategoryById(id);
        if (response.data) {
          form.reset({
            name: response.data.name,
            thumbnail: response.data.thumbnail,
            hierarchy: response.data?.hierarchy || 0,
          });
          setCategory(response.data);
        }
      });
    };

    if (isOpen) {
      fetchCategory();
    }
  }, [id, isOpen]);

  const [isPending, startTransition] = useTransition();

  const onSubmit = async (values: z.infer<typeof categoryFormSchema>) => {
    startTransition(async () => {
      let imageUrl = values.thumbnail;

      if (croppedImage) {
        const uploadedUrl = await uploadImage(slugify(values.name), "categories");
        if (!uploadedUrl) {
          toast.error("Failed to upload image");
          return;
        }
        imageUrl = uploadedUrl;
      }

      const result = await updateCategory(id, { ...values, thumbnail: imageUrl });

      if (result.error) {
        toast.error(result.error);
        return;
      }

      toast.success(result.msg);
      setIsOpen(false);
      setImageSrc(null);
      setCroppedImage(null);
    });
  };

  return (
    <Sheet
      open={isOpen}
      onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <span className="flex cursor-default select-none items-center gap-1 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50">
          <FilePenLine size={16} />
          <p>Update</p>
        </span>
      </SheetTrigger>

      <SheetContent className="bg-white">
        <SheetHeader className="mb-4">
          <SheetTitle>Update category</SheetTitle>
        </SheetHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Eg. New Scarf"
                      className="placeholder:text-gray-400"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="thumbnail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category Thumbnail</FormLabel>
                  <FormControl>
                    <div className="flex flex-col items-center justify-center w-full">
                      {!isCropping && !isLoading && (
                        <Label
                          htmlFor="dropzone-file"
                          className="relative group flex flex-col items-center justify-center w-full h-52 border cursor-pointer ">
                          {category?.thumbnail && (
                            <Image
                              priority
                              src={category.thumbnail}
                              alt="Category thumbnail"
                              fill
                              className="object-cover"
                            />
                          )}
                          <FileUploadIcon />
                          {isLoading && (
                            <LoaderCircle
                              size={16}
                              className="animate-spin"
                            />
                          )}

                          <Input
                            id="dropzone-file"
                            type="file"
                            className="hidden"
                            onChange={handleFileChange}
                            accept="image/*"
                            ref={fileInputRef}
                          />
                        </Label>
                      )}
                    </div>
                  </FormControl>

                  {isCropping && imageSrc && (
                    <div className="group relative h-52 w-full mx-auto border -top-2 ">
                      <Cropper
                        image={imageSrc}
                        crop={crop}
                        zoom={zoom}
                        maxZoom={10}
                        minZoom={1}
                        aspect={500 / 500}
                        cropShape="rect"
                        showGrid={false}
                        onCropChange={setCrop}
                        onZoomChange={setZoom}
                        onCropComplete={onCropComplete}
                      />

                      <div onClick={resetUpload}>
                        <FileRemoveIcon />
                      </div>
                    </div>
                  )}
                  <FormMessage />
                  <FormDescription>Recommended size: 500x500px</FormDescription>
                </FormItem>
              )}
            />
               <FormField
              control={form.control}
              name="hierarchy"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Hierarchy</FormLabel>
                  <FormControl>
                    <Input placeholder="Eg. 1"  className="placeholder:text-gray-400" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              size="sm"
              disabled={isPending}
              className="float-end text-white"
              type="submit">
              {isPending ? (
                <LoaderCircle
                  size={16}
                  className="animate-spin"
                />
              ) : (
                <FilePenLine size={16} />
              )}
              Update category
            </Button>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
}
