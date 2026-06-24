"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LoaderCircle, Save } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import {
  Card,
  CardTitle,
  CardHeader,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

import { useImageUpload } from "@/hooks/useImageUpload";
import { useFileChangeHandler } from "@/hooks/useFileChangeHandler";
import { Label } from "@/components/ui/label";
import Cropper from "react-easy-crop";

import slugify from "react-slugify";
import { DirectorFormValues, directorSchema } from "@/form-schemas/director";
import FileUploadIcon from "@/components/common/file-upload-icon";
import FileRemoveIcon from "@/components/common/file-remove-icon";
import { useDirectorActions } from "@/hooks/useDirectorHandler";

export default function DirectorCreateSection() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const form = useForm<DirectorFormValues>({
    resolver: zodResolver(directorSchema),
    defaultValues: {
      name: "",
      position: "",
      image: "",
         hierarchy: 0,
    },
  });

  // image upload hook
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
    width: 500,
    height: 500,
  });

  const { isLoading, handleFileChange } = useFileChangeHandler({
    formField: "image",
    setValue: form.setValue,
    onSuccess: (imageSource: string) => {
      setImageSrc(imageSource);
      setIsCropping(true);
    },
  });

  const { isCreating, handleDirectorCreate } = useDirectorActions();

  const onSubmit = async (values: DirectorFormValues) => {
    const toBeCreatedDirector = {
      ...values,
      image: imageSrc ?? "",
    };

    await handleDirectorCreate(toBeCreatedDirector, {
      croppedImage,
      uploadImage,
      slugify,
      resetForm: form.reset,
      resetUpload,
      setCroppedImage,
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>Director Information</CardTitle>
            <CardDescription>
              Add a director’s details including name, position, and image.
            </CardDescription>
          </CardHeader>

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

            {/* Position */}
            <FormField
              control={form.control}
              name="position"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Position</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Eg. Managing Director"
                      {...field}
                      value={field.value ?? ""}
                    />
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
              render={() => (
                <FormItem>
                  <FormLabel>Director Image</FormLabel>
                  <FormControl>
                    <div className="flex flex-col items-center justify-center w-full">
                      {!isCropping && !isLoading && (
                        <Label
                          htmlFor="director-upload"
                          className="flex flex-col group items-center justify-center w-full h-52 border cursor-pointer"
                        >
                          <FileUploadIcon />
                          {isLoading && (
                            <LoaderCircle
                              size={16}
                              className="animate-spin"
                            />
                          )}
                          <Input
                            id="director-upload"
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
                        aspect={1 / 1}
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
                    Recommended size: 500x500px
                  </FormDescription>
                </FormItem>
              )}
            />
          </CardContent>

          <CardFooter className="flex justify-end">
            <Button
              size="sm"
              disabled={isCreating}
              className="float-end"
              type="submit"
            >
              {isCreating ? (
                <LoaderCircle size={16} className="animate-spin" />
              ) : (
                <Save size={16} />
              )}
              Create Director
            </Button>
          </CardFooter>
        </Card>
      </form>
    </Form>
  );
}
