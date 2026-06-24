"use client";
import { useRef } from "react";
import type React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CirclePlus, LoaderCircle, Save } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import Cropper from "react-easy-crop";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import slugify from "react-slugify";
import { Label } from "@/components/ui/label";
import { productSampleFormSchema, ProductSampleFormValues } from "@/form-schemas/product-sample";
import { useFileChangeHandler } from "@/hooks/useFileChangeHandler";
import { useProductSampleActions } from "@/hooks/useProductSampleHandler";
import FileUploadIcon from "@/components/file-upload-icon";
import FileRemoveIcon from "@/components/file-remove-icon";
import { useImageUpload } from "@/hooks/useImageUpload";

export default function ProductSampleCreateSheet() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const form = useForm<ProductSampleFormValues>({
    resolver: zodResolver(productSampleFormSchema),
    defaultValues: {
      sample: "",
    },
  });

 // Image upload hook for cropping and uploading images
 const { imageSrc, resetUpload, setImageSrc, setCroppedImage, crop, zoom, isCropping, setIsCropping, croppedImage, onCropComplete, uploadImage, setCrop, setZoom } = useImageUpload({ 
  width: 1080,
  height: 1080,
});

const { isLoading, handleFileChange } = useFileChangeHandler({
  formField: "sample",
  setValue: form.setValue,
  onSuccess: (imageSource: string) => {
    setImageSrc(imageSource);
    setIsCropping(true);
  },
});

  const { isCreating, handleProductSampleCreate } = useProductSampleActions();
  const onSubmit = async (values: ProductSampleFormValues) => {
    await handleProductSampleCreate(values, {
      croppedImage,
      uploadImage,
      slugify,
      resetForm: form.reset,
      resetUpload,
      setCroppedImage,
    });
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button size={"sm"} className="text-white">
          <CirclePlus size={16} />
          Add Product Sample
        </Button>
      </SheetTrigger>

      <SheetContent className=" border-none bg-white">
        <SheetHeader className="mb-4">
          <SheetTitle>New Product Sample</SheetTitle>
        </SheetHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4">
          <FormField
              control={form.control}
              name="sample"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Sample</FormLabel>
                  <FormControl>
                    <div className="flex flex-col items-center justify-center w-full">
                      {!isCropping && !isLoading && (
                        <Label htmlFor="dropzone-file" className="flex flex-col  group items-center justify-center w-full h-52 border  cursor-pointer">
                          <FileUploadIcon />
                          {isLoading && <LoaderCircle size={16} className="animate-spin" />}
                          <Input id="dropzone-file" type="file" className="hidden" onChange={handleFileChange} accept="image/*" ref={fileInputRef} />
                        </Label>
                      )}
                    </div>
                  </FormControl>

                  {/* test */}

                  {isCropping && imageSrc && (
                    <div className="group relative h-52 w-full mx-auto border -top-2 ">
                      <Cropper
                        image={imageSrc}
                        crop={crop}
                        zoom={zoom}
                        maxZoom={10}
                        minZoom={1} 
                        aspect={1080 / 1080} 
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
                  <FormDescription>Recommended size: 1080px x 1080px</FormDescription> 
                </FormItem>
              )}
            />

            <Button
              size={"sm"}
              disabled={isCreating || isLoading}
              className="float-end text-white"
              type="submit">
              {isCreating ? (
                <LoaderCircle
                  size={16}
                  className="animate-spin"
                />
              ) : (
                <Save size={16} />
              )}
              Create Product Sample
            </Button>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
}
