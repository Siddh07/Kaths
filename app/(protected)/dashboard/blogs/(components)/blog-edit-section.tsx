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
import { Blogs } from "@/lib/db/schema";
import { useImageUpload } from "@/hooks/useImageUpload";
import { BlogFormValues } from "@/form-schemas/blog";
import { blogFormSchema } from "@/form-schemas/blog";
import { useFileChangeHandler } from "@/hooks/useFileChangeHandler";
import slugify from "react-slugify";
import { updateBlog } from "@/actions/blog";
import JoditRichTextEditor from "@/components/jodit-rich-text-editor";
import FileUploadIcon from "@/components/common/file-upload-icon";
import { Label } from "@/components/ui/label";
import Cropper from "react-easy-crop";
import FileRemoveIcon from "@/components/common/file-remove-icon";
import { Textarea } from "@/components/ui/textarea";
import { useRouter } from "next/navigation";

interface BlogEditSectionProps {
  blog: Blogs;
}

export default function BlogEditSection({ blog }: BlogEditSectionProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Image upload hook for cropping and uploading images
  const { imageSrc, resetUpload, setImageSrc, setCroppedImage, crop, zoom, isCropping, setIsCropping, croppedImage, onCropComplete, uploadImage, setCrop, setZoom } = useImageUpload({
    width: 1200,
    height: 700,
  });

  const [content, setContent] = useState<string>(blog.description || "");

  const form = useForm<BlogFormValues>({
    resolver: zodResolver(blogFormSchema),
    defaultValues: {
      title: blog.title || "",
      description: blog.description || "",
      thumbnail: blog.thumbnail || "",
      short_description: blog.short_description || "",
      time_to_read: blog.time_to_read || 0,
      author_name: blog.author_name || "",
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
  const onSubmit = async (values: BlogFormValues) => {
    startTransition(async () => {
      let imageUrl = values.thumbnail;
      if (croppedImage) {
        const uploadedUrl = await uploadImage(slugify(values.title), "blogs");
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
        blog?.thumbnail && (await useDeleteImagesFromSupabase([blog?.thumbnail]));
      }

      // Ensure we're passing a proper Date object

      const result = await updateBlog(blog.id, {
        ...values,
        thumbnail: imageUrl,
        description: content,
      });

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
      router.push("/dashboard/blogs");
    });
  };

  return (
    <Card className=" overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center">
         Update Blog Information
        </CardTitle>
        <CardDescription>Update the blog information to showcase your blog. You can also add multiple images to your blog.</CardDescription>
      </CardHeader>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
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

            <div className="space-y-2">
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
                        <Label htmlFor="dropzone-file" className="relative group flex flex-col items-center justify-center w-full h-52 border cursor-pointer ">
                          {blog?.thumbnail && <Image priority src={blog.thumbnail} alt="Blog thumbnail" fill className="object-cover" />}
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
                    <Input placeholder="Eg. Author Name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>

          <CardFooter className="flex justify-end mt-4">
            <Button size="sm" disabled={isPending} className="float-end" type="submit">
              {isPending ? <LoaderCircle size={16} className="animate-spin" /> : <FilePenLine size={16} />}
              Save changes
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
