"use client";

import React, { useRef, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CirclePlus, LoaderCircle, Save, Upload, X } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import Cropper from "react-easy-crop";
import { z } from "zod";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { createCategory } from "@/actions/category";
import { toast } from "sonner";
import { useImageUpload } from "@/hooks/useImageUpload";
import slugify from "react-slugify";
import { Label } from "@/components/ui/label";
import { categoryFormSchema } from "@/form-schemas/category";
import FileRemoveIcon from "@/components/file-remove-icon";
import FileUploadIcon from "@/components/file-upload-icon";
import { useFileChangeHandler } from "@/hooks/useFileChangeHandler";

export default function CategoryCreateSheet() {
  const [isOpen, setIsOpen] = useState(false);
  const form = useForm<z.infer<typeof categoryFormSchema>>({
    resolver: zodResolver(categoryFormSchema),
    defaultValues: {
      name: "",
      thumbnail: "",
      hierarchy: 0,
    },
  });

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Image upload hook for cropping and uploading images
  const { imageSrc, resetUpload, setImageSrc, setCroppedImage, crop, zoom, isCropping, setIsCropping, croppedImage, onCropComplete, uploadImage, setCrop, setZoom } = useImageUpload({
    width: 500,
    height: 500,
  });

  const { isLoading, handleFileChange } = useFileChangeHandler({
    formField: "thumbnail",
    setValue: form.setValue,
    onSuccess: (imageSource: string) => {
      setImageSrc(imageSource);
      setIsCropping(true);
    },
  });

  const [isPending, startTransition] = useTransition();
  const onSubmit = async (values: z.infer<typeof categoryFormSchema>) => {
    startTransition(async function () {
      if (!croppedImage) {
        toast.error("Please upload and crop a category thumbnail.");
        return;
      }

      const uploadedUrl = await uploadImage(slugify(values.name), "categories");
      if (!uploadedUrl) {
        toast.error("Failed to upload image");
        return;
      }

      const result = await createCategory({ ...values, thumbnail: uploadedUrl });
      if (result.error) {
        toast.error(result.error);
        return;
      }

      toast.success(result.msg);
      form.reset();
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
        <Button size={"sm"} className="text-white">
          <CirclePlus size={16} />
          Add category
        </Button>
      </SheetTrigger>

      <SheetContent className="bg-white">
        <SheetHeader className="mb-4">
          <SheetTitle>New category</SheetTitle>
        </SheetHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className=" space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category name </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Eg. New Scarf "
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
                          className="flex flex-col  group items-center justify-center w-full h-52 border  cursor-pointer">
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
              size={"sm"}
              disabled={isPending}
              className=" float-end text-white"
              type="submit">
              {isPending ? (
                <LoaderCircle
                  size={16}
                  className=" animate-spin"
                />
              ) : (
                <Save size={16} />
              )}
              Create category
            </Button>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
}
