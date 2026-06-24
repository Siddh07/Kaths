"use client";
import React, { useRef, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FilePenLine, LoaderCircle } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { toast } from "sonner";
import Image from "next/image";
import { Card, CardTitle, CardHeader, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { useDeleteImagesFromSupabase } from "@/hooks/useDeleteImagesFromSupabase";
import { Director } from "@/lib/db/schema";
import { useImageUpload } from "@/hooks/useImageUpload";
import {  DirectorFormValues, directorSchema } from "@/form-schemas/director";
import { useFileChangeHandler } from "@/hooks/useFileChangeHandler";
import { updateDirector } from "@/actions/director";
import { Label } from "@/components/ui/label";
import Cropper from "react-easy-crop";
import FileRemoveIcon from "@/components/common/file-remove-icon";
import FileUploadIcon from "@/components/common/file-upload-icon";
import { useRouter } from "next/navigation";

interface DirectorEditSectionProps {
  director: Director;
}

export default function DirectorEditSection({ director }: DirectorEditSectionProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Image upload with crop
  const {
    imageSrc,
    resetUpload,
    setImageSrc,
    setCroppedImage,
    crop,
    zoom,
    isCropping,
    setIsCropping,
    croppedImage,
    onCropComplete,
    uploadImage,
    setCrop,
    setZoom,
  } = useImageUpload({
    width: 400,
    height: 400,
  });

  const form = useForm<DirectorFormValues>({
    resolver: zodResolver(directorSchema),
    defaultValues: {
      name: director.name || "",
      position: director.position || "",
      image: director.image || "",
         hierarchy: director?.hierarchy || 0,
    },
  });

  const { isLoading, handleFileChange } = useFileChangeHandler({
    formField: "image",
    setValue: form.setValue,
    onSuccess: (imageSource: string) => {
      setImageSrc(imageSource);
      setIsCropping(true);
    },
  });

  const [isPending, startTransition] = useTransition();

  const onSubmit = async (values: DirectorFormValues) => {
    startTransition(async () => {
      let imageUrl = values.image;
      if (croppedImage) {
        const uploadedUrl = await uploadImage(values.name, "directors");
        if (!uploadedUrl) {
          toast.error("Error!", {
            description: "Uploading image failed, please try again.",
          });
          return;
        }
        imageUrl = uploadedUrl;
        director?.image && (await useDeleteImagesFromSupabase([director.image]));
      }

      const result = await updateDirector(director.id, {
        ...values,
        image: imageUrl,
      });

      if (result.error) {
        toast.error("Error!", { description: result.msg });
        return;
      }

      toast.success("Success!", { description: result.msg });

      setImageSrc(null);
      setCroppedImage(null);
      setIsCropping(false);
      resetUpload();
      router.push("/dashboard/directors");
    });
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center">Update Director Information</CardTitle>
        <CardDescription>Update the director’s details and profile image.</CardDescription>
      </CardHeader>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            {/* Director Name */}
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Director Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Eg. John Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Director Position */}
            <FormField
              control={form.control}
              name="position"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Position</FormLabel>
                  <FormControl>
                   <Input placeholder="Eg. Managing Director" {...field} value={field.value ?? ""} />

                  </FormControl>
                  <FormMessage />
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
                    <Input placeholder="Eg. 1" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Director Image */}
            <FormField
              control={form.control}
              name="image"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Director Image</FormLabel>
                  <FormControl>
                    <div className="flex flex-col items-center justify-center w-full">
                      {!isCropping && !isLoading && (
                        <Label
                          htmlFor="dropzone-file"
                          className="relative group flex flex-col items-center justify-center w-full h-52 border cursor-pointer"
                        >
                          {director?.image && (
                            <Image
                              priority
                              src={director.image}
                              alt="Director image"
                              fill
                              className="object-cover"
                            />
                          )}
                          <FileUploadIcon />
                          {isLoading && <LoaderCircle size={16} className="animate-spin" />}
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
                    <div className="group relative h-52 w-full mx-auto border -top-2">
                      <Cropper
                        image={imageSrc}
                        crop={crop}
                        zoom={zoom}
                        maxZoom={5}
                        minZoom={1}
                        aspect={1}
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
                  <FormDescription>Recommended size: 400 x 400px</FormDescription>
                </FormItem>
              )}
            />
          </CardContent>

          <CardFooter className="flex justify-end mt-4">
            <Button size="sm" disabled={isPending} type="submit">
              {isPending ? <LoaderCircle size={16} className="animate-spin" /> : <FilePenLine size={16} />}
              Save changes
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
