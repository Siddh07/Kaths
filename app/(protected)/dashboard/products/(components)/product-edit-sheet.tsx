"use client";
import React, { useEffect, useRef, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { FilePenLine, Loader, LoaderCircle } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { productFormSchema } from "@/form-schemas/product";
import slugify from "react-slugify";
import { useImageUpload } from "@/hooks/useImageUpload";
import Cropper from "react-easy-crop";
import { Label } from "@/components/ui/label";
import { getProductById, updateProduct } from "@/actions/product";
import Image from "next/image";
import { getCategories } from "@/actions/category";
import dynamic from "next/dynamic";

const RichTextEditor = dynamic(() => import("@/components/RichTextEditor"), {
  ssr: false,
});

import { useFileChangeHandler } from "@/hooks/useFileChangeHandler";
import FileUploadIcon from "@/components/file-upload-icon";
import FileRemoveIcon from "@/components/file-remove-icon";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";

// Define the RichTextEditorHandle type
type RichTextEditorHandle = {
  getContent: () => string;
};

interface IProductEditSheetProps {
  id: string;
}

interface ICategory {
  id: string;
  name: string;
  thumbnail: string;
  slug: string;
}

export default function ProductEditSheet({ id }: IProductEditSheetProps) {
  const topEditorRef = useRef<RichTextEditorHandle>(null);
  const leftEditorRef = useRef<RichTextEditorHandle>(null);
  const bottomEditorRef = useRef<RichTextEditorHandle>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [product, setProduct] = useState<any | undefined>(undefined);
  const fileInputRef1 = useRef<HTMLInputElement | null>(null);
  const fileInputRef2 = useRef<HTMLInputElement | null>(null);
  const fileInputRef3 = useRef<HTMLInputElement | null>(null);

  const [categories, setCategories] = useState<ICategory[]>([]);

  useEffect(() => {
    const fetchProduct = async () => {
      startTransition(async () => {
        const response = await getProductById(id);
        if (response.data) {
          form.reset({
            name: response.data.name,
            thumbnail1: response.data.thumbnail1,
            thumbnail2: response.data.thumbnail2 || "",
            thumbnail3: response.data.thumbnail3 || "",
            top_description: response.data.top_description || "",
            left_description: response.data.left_description || "",
            bottom_description: response.data.bottom_description || "",
            design_number: response.data.design_number || "",
            category_id: response.data.category_id || "",
            new_arrival: response.data.new_arrival || false,
          });
          setProduct(response.data);
        }
      });
    };

    const fetchCategories = async () => {
      const response = await getCategories();
      if (response.error) {
        return;
      }
      setCategories(response.data as ICategory[]);
    };

    fetchProduct();
    fetchCategories();
  }, [id]);

  const {
    imageSrc: thumbnail1_imageSrc,
    resetUpload: thumbnail1_resetUpload,
    setImageSrc: thumbnail1_setImageSrc,
    setCroppedImage: thumbnail1_setCroppedImage,
    crop: thumbnail1_crop,
    zoom: thumbnail1_zoom,
    isCropping: thumbnail1_isCropping,
    setIsCropping: thumbnail1_setIsCropping,
    croppedImage: thumbnail1_croppedImage,
    onCropComplete: thumbnail1_onCropComplete,
    uploadImage: thumbnail1_uploadImage,
    setCrop: thumbnail1_setCrop,
    setZoom: thumbnail1_setZoom,
  } = useImageUpload({
    width: 1333,
    height: 1600,
  });

  const {
    imageSrc: thumbnail2_imageSrc,
    resetUpload: thumbnail2_resetUpload,
    setImageSrc: thumbnail2_setImageSrc,
    setCroppedImage: thumbnail2_setCroppedImage,
    crop: thumbnail2_crop,
    zoom: thumbnail2_zoom,
    isCropping: thumbnail2_isCropping,
    setIsCropping: thumbnail2_setIsCropping,
    croppedImage: thumbnail2_croppedImage,
    onCropComplete: thumbnail2_onCropComplete,
    uploadImage: thumbnail2_uploadImage,
    setCrop: thumbnail2_setCrop,
    setZoom: thumbnail2_setZoom,
  } = useImageUpload({
    width: 1333,
    height: 1600,
  });

  const {
    imageSrc: thumbnail3_imageSrc,
    resetUpload: thumbnail3_resetUpload,
    setImageSrc: thumbnail3_setImageSrc,
    setCroppedImage: thumbnail3_setCroppedImage,
    crop: thumbnail3_crop,
    zoom: thumbnail3_zoom,
    isCropping: thumbnail3_isCropping,
    setIsCropping: thumbnail3_setIsCropping,
    croppedImage: thumbnail3_croppedImage,
    onCropComplete: thumbnail3_onCropComplete,
    uploadImage: thumbnail3_uploadImage,
    setCrop: thumbnail3_setCrop,
    setZoom: thumbnail3_setZoom,
  } = useImageUpload({
    width: 1333,
    height: 1600,
  });

  const form = useForm<z.infer<typeof productFormSchema>>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      name: "",
      thumbnail1: "",
      thumbnail2: "",
      thumbnail3: "",
      top_description: "",
      left_description: "",
      bottom_description: "",
      design_number: "",
      category_id: "",
    },
  });

  const {
    isLoading: thumbnail1_isLoading,
    handleFileChange: thumbnail1_handleFileChange,
  } = useFileChangeHandler({
    formField: "thumbnail1",
    setValue: form.setValue,
    onSuccess: (imageSource: string) => {
      thumbnail1_setImageSrc(imageSource);
      thumbnail1_setIsCropping(true);
    },
  });

  const {
    isLoading: thumbnail2_isLoading,
    handleFileChange: thumbnail2_handleFileChange,
  } = useFileChangeHandler({
    formField: "thumbnail2",
    setValue: form.setValue,
    onSuccess: (imageSource: string) => {
      thumbnail2_setImageSrc(imageSource);
      thumbnail2_setIsCropping(true);
    },
  });

  const {
    isLoading: thumbnail3_isLoading,
    handleFileChange: thumbnail3_handleFileChange,
  } = useFileChangeHandler({
    formField: "thumbnail3",
    setValue: form.setValue,
    onSuccess: (imageSource: string) => {
      thumbnail3_setImageSrc(imageSource);
      thumbnail3_setIsCropping(true);
    },
  });

  const onSubmit = async (values: z.infer<typeof productFormSchema>) => {
   
    
    startTransition(async () => {
      const topDesc = topEditorRef.current?.getContent() || "";
      const leftDesc = leftEditorRef.current?.getContent() || "";
      const bottomDesc = bottomEditorRef.current?.getContent() || "";

   

      if (!topDesc || !leftDesc || !bottomDesc) {
        toast.error("Please fill in all product descriptions.");
        return;
      }

      let imageUrl1 = values.thumbnail1;
      let imageUrl2 = values.thumbnail2 || null;
      let imageUrl3 = values.thumbnail3 || null;

      if (thumbnail1_croppedImage) {
        const uploadedUrl = await thumbnail1_uploadImage(
          slugify(values.name),
          "products"
        );
        if (!uploadedUrl) {
          toast.error("Failed to upload primary image");
          return;
        }
        imageUrl1 = uploadedUrl;
      }

      if (thumbnail2_croppedImage) {
        const uploadedUrl = await thumbnail2_uploadImage(
          slugify(values.name),
          "products"
        );
        if (!uploadedUrl) {
          toast.error("Failed to upload secondary image");
          return;
        }
        imageUrl2 = uploadedUrl;
      }

      if (thumbnail3_croppedImage) {
        const uploadedUrl = await thumbnail3_uploadImage(
          slugify(values.name),
          "products"
        );
        if (!uploadedUrl) {
          toast.error("Failed to upload tertiary image");
          return;
        }
        imageUrl3 = uploadedUrl;
      }

      const result = await updateProduct(id, {
        ...values,
        thumbnail1: imageUrl1,
        thumbnail2: imageUrl2,
        thumbnail3: imageUrl3,
        top_description: topDesc,
        left_description: leftDesc,
        bottom_description: bottomDesc,
      });

      if (result.error) {
        toast.error(result.error);
        return;
      }

      toast.success(result.msg);

      setIsOpen(false);
      thumbnail1_setImageSrc(null);
      thumbnail1_setCroppedImage(null);
      thumbnail2_setImageSrc(null);
      thumbnail2_setCroppedImage(null);
      thumbnail3_setImageSrc(null);
      thumbnail3_setCroppedImage(null);
    });
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <span className="flex cursor-default select-none items-center gap-1 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50">
          <FilePenLine size={16} />
          <p>Update</p>
        </span>
      </SheetTrigger>

      <SheetContent className="min-h-screen overflow-y-scroll pb-16 bg-white">
        <SheetHeader className="mb-4">
          <SheetTitle>Update product</SheetTitle>
        </SheetHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Eg. Scarf"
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
              name="thumbnail1"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Thumbnail (Primary)*</FormLabel>
                  <FormControl>
                    <div className="flex flex-col items-center justify-center w-full">
                      {!thumbnail1_isCropping && !thumbnail1_isLoading && (
                        <Label
                          htmlFor="dropzone-file-1"
                          className="relative group flex flex-col items-center justify-center w-full h-52 border cursor-pointer"
                        >
                          {product?.thumbnail1 && (
                            <Image
                              priority
                              src={product.thumbnail1}
                              alt="Product thumbnail"
                              fill
                              className="object-cover"
                            />
                          )}
                          <FileUploadIcon />
                          {thumbnail1_isLoading && (
                            <LoaderCircle size={16} className="animate-spin" />
                          )}

                          <Input
                            id="dropzone-file-1"
                            type="file"
                            className="hidden"
                            onChange={thumbnail1_handleFileChange}
                            accept="image/*"
                            ref={fileInputRef1}
                          />
                        </Label>
                      )}
                    </div>
                  </FormControl>

                  {thumbnail1_isCropping && thumbnail1_imageSrc && (
                    <div className="group relative h-52 w-full mx-auto border -top-2">
                      <Cropper
                        image={thumbnail1_imageSrc}
                        crop={thumbnail1_crop}
                        zoom={thumbnail1_zoom}
                        maxZoom={10}
                        minZoom={1}
                        aspect={1333 / 1600}
                        cropShape="rect"
                        showGrid={false}
                        onCropChange={thumbnail1_setCrop}
                        onZoomChange={thumbnail1_setZoom}
                        onCropComplete={thumbnail1_onCropComplete}
                      />

                      <div onClick={thumbnail1_resetUpload}>
                        <FileRemoveIcon />
                      </div>
                    </div>
                  )}
                  <FormMessage />
                  <FormDescription>Recommended size: 1333x1600px</FormDescription>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="thumbnail2"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Thumbnail</FormLabel>
                  <FormControl>
                    <div className="flex flex-col items-center justify-center w-full">
                      {!thumbnail2_isCropping && !thumbnail2_isLoading && (
                        <Label
                          htmlFor="dropzone-file-2"
                          className="relative group flex flex-col items-center justify-center w-full h-52 border cursor-pointer"
                        >
                          {product?.thumbnail2 && (
                            <Image
                              priority
                              src={product.thumbnail2}
                              alt="Product thumbnail"
                              fill
                              className="object-cover"
                            />
                          )}
                          <FileUploadIcon />
                          {thumbnail2_isLoading && (
                            <LoaderCircle size={16} className="animate-spin" />
                          )}

                          <Input
                            id="dropzone-file-2"
                            type="file"
                            className="hidden"
                            onChange={thumbnail2_handleFileChange}
                            accept="image/*"
                            ref={fileInputRef2}
                          />
                        </Label>
                      )}
                    </div>
                  </FormControl>

                  {thumbnail2_isCropping && thumbnail2_imageSrc && (
                    <div className="group relative h-52 w-full mx-auto border -top-2">
                      <Cropper
                        image={thumbnail2_imageSrc}
                        crop={thumbnail2_crop}
                        zoom={thumbnail2_zoom}
                        maxZoom={10}
                        minZoom={1}
                        aspect={1333 / 1600}
                        cropShape="rect"
                        showGrid={false}
                        onCropChange={thumbnail2_setCrop}
                        onZoomChange={thumbnail2_setZoom}
                        onCropComplete={thumbnail2_onCropComplete}
                      />

                      <div onClick={thumbnail2_resetUpload}>
                        <FileRemoveIcon />
                      </div>
                    </div>
                  )}
                  <FormMessage />
                  <FormDescription>Recommended size: 1333x1600px</FormDescription>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="thumbnail3"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Thumbnail</FormLabel>
                  <FormControl>
                    <div className="flex flex-col items-center justify-center w-full">
                      {!thumbnail3_isCropping && !thumbnail3_isLoading && (
                        <Label
                          htmlFor="dropzone-file-3"
                          className="relative group flex flex-col items-center justify-center w-full h-52 border cursor-pointer"
                        >
                          {product?.thumbnail3 && (
                            <Image
                              priority
                              src={product.thumbnail3}
                              alt="Product thumbnail"
                              fill
                              className="object-cover"
                            />
                          )}
                          <FileUploadIcon />
                          {thumbnail3_isLoading && (
                            <LoaderCircle size={16} className="animate-spin" />
                          )}

                          <Input
                            id="dropzone-file-3"
                            type="file"
                            className="hidden"
                            onChange={thumbnail3_handleFileChange}
                            accept="image/*"
                            ref={fileInputRef3}
                          />
                        </Label>
                      )}
                    </div>
                  </FormControl>

                  {thumbnail3_isCropping && thumbnail3_imageSrc && (
                    <div className="group relative h-52 w-full mx-auto border -top-2">
                      <Cropper
                        image={thumbnail3_imageSrc}
                        crop={thumbnail3_crop}
                        zoom={thumbnail3_zoom}
                        maxZoom={10}
                        minZoom={1}
                        aspect={1333 / 1600}
                        cropShape="rect"
                        showGrid={false}
                        onCropChange={thumbnail3_setCrop}
                        onZoomChange={thumbnail3_setZoom}
                        onCropComplete={thumbnail3_onCropComplete}
                      />

                      <div onClick={thumbnail3_resetUpload}>
                        <FileRemoveIcon />
                      </div>
                    </div>
                  )}
                  <FormMessage />
                  <FormDescription>Recommended size: 1333x1600px</FormDescription>
                </FormItem>
              )}
            />

            <div className="space-y-4">
              <div className="space-y-2">
                <FormLabel>Introduction</FormLabel>
                <RichTextEditor
                  ref={topEditorRef}
                  initialValue={product?.top_description}
                />
              </div>

              <div className="space-y-2">
                <FormLabel>Features</FormLabel>
                <RichTextEditor
                  ref={leftEditorRef}
                  initialValue={product?.left_description}
                />
              </div>

              <div className="space-y-2">
                <FormLabel>Quality</FormLabel>
                <RichTextEditor
                  ref={bottomEditorRef}
                  initialValue={product?.bottom_description}
                />
              </div>
            </div>

            <FormField
              control={form.control}
              name="design_number"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Design Number</FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      placeholder="GSM34AS"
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
              name="category_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent className="bg-white">
                      {categories.length > 0 ? (
                        categories.map((category) => (
                          <SelectItem
                            key={category.id}
                            value={category.id.toString()}
                          >
                            {category.name}
                          </SelectItem>
                        ))
                      ) : (
                        <SelectItem value="no-category" disabled>
                          No categories available
                        </SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="new_arrival"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      className="data-[state=checked]:text-white"
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>New Arrival</FormLabel>
                    <FormDescription>
                      This product will be displayed in the new arrivals section
                    </FormDescription>
                  </div>
                </FormItem>
              )}
            />

            <Button
              size="sm"
              disabled={isPending}
              className="float-end text-white"
              type="submit"
            >
              {isPending ? (
                <Loader size={16} className="animate-spin" />
              ) : (
                <FilePenLine size={16} />
              )}
              Save product
            </Button>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
}