import { uploadImage } from "@/actions/upload-image";
import { useState, useCallback } from "react";

const DEFAULT_WIDTH = 1200;
const DEFAULT_HEIGHT = 1200;
const DEFAULT_MAX_SIZE_IN_MB = 5;

export const useImageUpload = (options = { width: DEFAULT_WIDTH, height: DEFAULT_HEIGHT }) => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [croppedImage, setCroppedImage] = useState<string | null>(null);
  const [isCropping, setIsCropping] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);

  const targetWidth = options.width || DEFAULT_WIDTH;
  const targetHeight = options.height || DEFAULT_HEIGHT;

  const onCropComplete = useCallback(
    async (croppedArea: any, croppedAreaPixels: any) => {
      if (!imageSrc) return;

      try {
        // Use PNG for lossless cropping preview
        const croppedImageUrl = await getCroppedImg(imageSrc, croppedAreaPixels, targetWidth, targetHeight);
        setCroppedImage(croppedImageUrl);
        setError(null);
      } catch (error) {
        console.error("Error cropping image:", error);
        setError("Failed to crop image");
      }
    },
    [imageSrc, targetWidth, targetHeight]
  );

  const onFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    setError(null);
    setCroppedImage(null);

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file");
      return;
    }

    if (file.size > DEFAULT_MAX_SIZE_IN_MB * 1024 * 1024) {
      setError(`Image size must be less than ${DEFAULT_MAX_SIZE_IN_MB}MB`);
      return;
    }

    const imageUrl = URL.createObjectURL(file);
    setImageSrc(imageUrl);
    setIsCropping(true);
  }, []);

  const handleImageUpload = useCallback(
    async (fileName: string, folder: string) => {
      if (!croppedImage) {
        setError("No image to upload");
        throw new Error("No image to upload");
      }

      setIsUploading(true);
      setError(null);

      try {
        // Get lossless PNG blob - let server handle WebP conversion
        const imageBlob = await getLosslessBlob(croppedImage);
        const base64 = await blobToBase64(imageBlob);

        const result = await uploadImage(base64, fileName, folder, {
          width: targetWidth,
          height: targetHeight,
        });

        if (result.error) {
          setError(result.error);
          throw new Error(result.error);
        }

        if (imageSrc) URL.revokeObjectURL(imageSrc);
        if (croppedImage) URL.revokeObjectURL(croppedImage);

        return result.url;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Upload failed";
        setError(errorMessage);
        console.error("Error uploading image:", err);
        throw err;
      } finally {
        setIsUploading(false);
      }
    },
    [croppedImage, imageSrc, targetWidth, targetHeight]
  );

  const resetUpload = useCallback(() => {
    if (imageSrc) URL.revokeObjectURL(imageSrc);
    if (croppedImage) URL.revokeObjectURL(croppedImage);

    setImageSrc(null);
    setCroppedImage(null);
    setIsCropping(false);
    setIsUploading(false);
    setError(null);
    setCrop({ x: 0, y: 0 });
    setZoom(1);
  }, [imageSrc, croppedImage]);

  return {
    imageSrc,
    crop,
    zoom,
    isCropping,
    isUploading,
    croppedImage,
    onCropComplete,
    onFileChange,
    uploadImage: handleImageUpload,
    resetUpload,
    setCrop,
    setZoom,
    setIsCropping,
    setImageSrc,
    setCroppedImage,
    fixedWidth: targetWidth,
    fixedHeight: targetHeight,
  };
};

// LOSSLESS blob - no quality parameter for PNG
async function getLosslessBlob(imageUrl: string): Promise<Blob> {
  const image = await createImage(imageUrl);
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    throw new Error("Could not get canvas context");
  }

  canvas.width = image.width;
  canvas.height = image.height;
  ctx.drawImage(image, 0, 0);

  return new Promise<Blob>((resolve, reject) => {
    // PNG is lossless - no quality parameter needed
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Failed to create blob"));
          return;
        }
        resolve(blob);
      },
      "image/png" // Lossless format
    );
  });
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

// LOSSLESS crop - using PNG
async function getCroppedImg(
  imageSrc: string,
  pixelCrop: any,
  outputWidth: number,
  outputHeight: number
): Promise<string> {
  const image = await createImage(imageSrc);
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    throw new Error("Could not get canvas context");
  }

  canvas.width = outputWidth;
  canvas.height = outputHeight;

  // Enable high-quality image smoothing
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  ctx.drawImage(
    image,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    outputWidth,
    outputHeight
  );

  return new Promise<string>((resolve, reject) => {
    // PNG is lossless
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Failed to create blob"));
          return;
        }
        const url = URL.createObjectURL(blob);
        resolve(url);
      },
      "image/png" // Lossless - no quality loss
    );
  });
}

function createImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.addEventListener("load", () => resolve(image));
    image.addEventListener("error", () => reject(new Error("Failed to load image")));
    image.setAttribute("crossOrigin", "anonymous");
    image.src = url;
  });
}