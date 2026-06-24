"use server";

import { auth } from "@clerk/nextjs/server";
import { createClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import { v4 as uuidv4 } from "uuid";
import sharp from "sharp";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Missing Supabase environment variables");
}

const supabase = createClient(supabaseUrl, supabaseKey);

type UploadResponse = {
  url: string | null;
  error: string | null;
  status?: number;
  msg?: string;
};

type ImageDimensions = {
  width: number;
  height: number;
};

export async function uploadImage(
  base64Image: string,
  fileName: string,
  folder: string,
  dimensions?: ImageDimensions
): Promise<UploadResponse> {
  try {
    const { userId } = await auth();
    if (!userId) {
      return { url: null, error: "You are not authorized to upload images" };
    }

    if (!base64Image || typeof base64Image !== "string") {
      return { url: null, error: "Invalid image data" };
    }

    const base64Data = base64Image.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, "base64");

    const maxOriginalSize = 5 * 1024 * 1024;
    if (buffer.length > maxOriginalSize) {
      return {
        url: null,
        error: "Image size exceeds the maximum limit of 5MB. Please upload a smaller image.",
      };
    }

    let sharpImage = sharp(buffer);
    const metadata = await sharpImage.metadata();

    // Only resize if dimensions are explicitly provided
    if (dimensions && dimensions.width && dimensions.height) {
      sharpImage = sharpImage.resize({
        width: dimensions.width,
        height: dimensions.height,
        fit: "inside",
        withoutEnlargement: true,
      });
    }
    // No default resizing - keep original dimensions

    // Convert to lossless WebP (no quality loss)
    const webpBuffer = await sharpImage
      .webp({
        lossless: true, // No quality loss
        nearLossless: true, // Enables near-lossless preprocessing
        effort: 6, // Maximum compression effort
      })
      .toBuffer();

    const uniqueId = uuidv4();
    const uniqueFileName = `${fileName}-${uniqueId}.webp`;
    const fullPath = `${folder}/${uniqueFileName}`;

    const { data, error } = await supabase.storage
      .from("cashmere")
      .upload(fullPath, webpBuffer, {
        contentType: "image/webp",
        upsert: true,
      });

    if (error) {
      console.error("Supabase upload error:", error);
      return { url: null, error: error.message };
    }

    const { data: publicUrlData } = supabase.storage
      .from("cashmere")
      .getPublicUrl(fullPath);

    revalidatePath("/categories");
    return { url: publicUrlData.publicUrl, error: null };
  } catch (error) {
    console.error("Server upload error:", error);
    return {
      url: null,
      error: error instanceof Error ? error.message : "Upload failed",
    };
  }
}