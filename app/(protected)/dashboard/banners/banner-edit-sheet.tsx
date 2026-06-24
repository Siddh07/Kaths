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
import { toast } from "sonner";
import slugify from "react-slugify";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import { getBanner, updateBanner } from "@/actions/banner";
import { Banners } from "@/lib/db/schema";
import { bannerFormSchema, BannerFormValues } from "@/form-schemas/banner";
import { useFileChangeHandler } from "@/hooks/useFileChangeHandler";
import { useDeleteImagesFromSupabase } from "@/hooks/useDeleteImagesFromSupabase";
import ActionButton from "@/components/common/action-button";
import FileUploadIcon from "@/components/file-upload-icon";
import FileRemoveIcon from "@/components/file-remove-icon";
import { useImageUpload } from "@/hooks/useImageUpload";
interface BannerEditSheetProps {
  id: string;
}

export default function BannerEditSheet({ id }: BannerEditSheetProps) {
  const [banner, setBanner] = useState<Banners | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

 // Image upload hook for cropping and uploading images
 const { imageSrc, resetUpload, setImageSrc, setCroppedImage, crop, zoom, isCropping, setIsCropping, croppedImage, onCropComplete, uploadImage, setCrop, setZoom } = useImageUpload({ 
  // width: 2020,
  // height: 920,
  width:1905,
  height:700,
});


  useEffect(() => {
    const fetchInstructor = async () => {
      startTransition(async () => {
        const response = await getBanner(id);
        if (response.error) {
          console.log("Error fetching instructor", response.error);
        }
        setBanner(response.data);
        form.reset({
          thumbnail: response.data?.thumbnail || "",
        });
      });
    };
    fetchInstructor();
  }, [id]);

  const form = useForm<BannerFormValues>({
    resolver: zodResolver(bannerFormSchema),
    defaultValues: {
      thumbnail: "",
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


  const [isPending, startTransition] = useTransition();
  const deleteImagesFromSupabase = useDeleteImagesFromSupabase;
  const onSubmit = async (values: z.infer<typeof bannerFormSchema>) => {
    startTransition(async () => {
      let imageUrl = values.thumbnail;
      if (croppedImage) {
        const uploadedUrl = await uploadImage(slugify(values.thumbnail), "banners");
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
        imageUrl = uploadedUrl;
        banner?.thumbnail && (await deleteImagesFromSupabase([banner?.thumbnail]));      
      }
      const result = await updateBanner(id, { ...values, thumbnail: imageUrl });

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

      toast.success("Success!", {
        description: result.msg,
        action: {
          label: "Close",
          onClick: () => console.log("Undo"),
        },
      });

      setImageSrc(null);
      setCroppedImage(null);
      setIsCropping(false);
      resetUpload();
    });
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <ActionButton title="Update" />
      </SheetTrigger>

      <SheetContent className=" bg-white">
        <SheetHeader className="mb-4">
          <SheetTitle>Update banner</SheetTitle>
        </SheetHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
              control={form.control}
              name="thumbnail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Banner thumbnail</FormLabel>
                  <FormControl>
                    <div className="flex flex-col items-center justify-center w-full">
                      {!isCropping && !isLoading && (
                        <Label htmlFor="dropzone-file" className="relative group flex flex-col items-center justify-center w-full h-52 border cursor-pointer ">
                          {banner?.thumbnail && <Image priority src={banner.thumbnail} alt="Banner thumbnail" fill className="object-cover" />}
                          <FileUploadIcon />
                          {isLoading && <LoaderCircle size={16} className="animate-spin" />}

                          <Input id="dropzone-file" type="file" className="hidden" onChange={handleFileChange} accept="image/*" ref={fileInputRef} />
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
                        aspect={1905 / 700} 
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
                  <FormDescription>
                    Recommended size: 1905px x 700px 
                  </FormDescription>
                </FormItem>
              )}
            />

            <Button size="sm" disabled={isPending || isLoading} className="float-end text-white" type="submit">
              {isPending ? <LoaderCircle size={16} className="animate-spin" /> : <FilePenLine size={16} />}
              Save changes
            </Button>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
}
