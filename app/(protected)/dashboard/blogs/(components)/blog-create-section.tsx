"use client";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LoaderCircle, Save } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Card, CardTitle, CardHeader, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
    
import { useImageUpload } from "@/hooks/useImageUpload";
import { useFileChangeHandler } from "@/hooks/useFileChangeHandler";
import { Label } from "@/components/ui/label";
import Cropper from "react-easy-crop";

import slugify from "react-slugify";
import { Textarea } from "@/components/ui/textarea";
import { BlogFormValues } from "@/form-schemas/blog";
import { blogFormSchema } from "@/form-schemas/blog";
import { useBlogActions } from "@/hooks/useBlogHandler";  
import JoditRichTextEditor from "@/components/jodit-rich-text-editor";
import FileUploadIcon from "@/components/common/file-upload-icon";
import FileRemoveIcon from "@/components/common/file-remove-icon";


export default function BlogCreateSection() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [content, setContent] = useState<string>("");

  const form = useForm<BlogFormValues>({
    resolver: zodResolver(blogFormSchema),
    defaultValues: {
      title: "",
      short_description: "",
      author_name: "",
      thumbnail: "",
      time_to_read: 0,
    },
  });

  // Image upload hook for cropping and uploading images
  const { imageSrc, resetUpload, setImageSrc, setCroppedImage, crop, zoom, isCropping, setIsCropping, croppedImage, onCropComplete, uploadImage, setCrop, setZoom } = useImageUpload({
    width: 1200,
    height: 700,
  });

  const { isLoading, handleFileChange } = useFileChangeHandler({
    formField: "thumbnail",
    setValue: form.setValue,
    onSuccess: (imageSource: string) => {
      setImageSrc(imageSource);
      setIsCropping(true);
    },
  });

  const { isCreating, handleBlogCreate } = useBlogActions();
  const onSubmit = async (values: BlogFormValues) => {
    const tobeCreatedBlog = {
      ...values,
      description: content,
      image: imageSrc,
    };
    await handleBlogCreate(tobeCreatedBlog, {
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
        <Card className=" overflow-hidden">
          <CardHeader>
            <CardTitle>
             Blog Information
            </CardTitle>
            <CardDescription>Create a blog to showcase your blog. You can add multiple images to your blog.</CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Blog Title 
                  </FormLabel>
                  <FormControl>
                    <Textarea placeholder="Eg. Blog Title" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="short_description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Short Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Eg. Short Description" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className=" space-y-2">
              <FormLabel>Description</FormLabel>
              <JoditRichTextEditor content={content} setContent={setContent} />
            </div>

            <FormField
              control={form.control}
              name="thumbnail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Blog Thumbnail</FormLabel>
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

                  {isCropping && imageSrc && (
                    <div className="group relative h-52 w-full mx-auto border -top-2 ">
                      <Cropper
                        image={imageSrc}
                        crop={crop}
                        zoom={zoom}
                        maxZoom={10}
                        minZoom={1}
                        aspect={1200 / 700}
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
                    Recommended size: 1200 x 700px
                  </FormDescription>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="time_to_read"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Time to Read</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="Eg. 09:00" {...field} value={field.value as any} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="author_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Author Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Eg. Author Name" {...field} value={field.value || ""} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>

          <CardFooter className="flex justify-end">
            <Button size="sm" disabled={isCreating} className="float-end" type="submit">
              {isCreating ? <LoaderCircle size={16} className="animate-spin" /> : <Save size={16} />}
              Create Blog
            </Button>
          </CardFooter>
        </Card>
      </form>
    </Form>
  );
}
