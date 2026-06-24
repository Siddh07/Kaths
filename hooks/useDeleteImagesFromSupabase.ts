/*
1. This hook is used to delete images from Supabase storage.
2.It should be executed only in server , If not the API keys will be exposed to the client.
*/

"use server";
import { createClient } from "@/utils/supabase/server";

export async function useDeleteImagesFromSupabase(urls: string[]): Promise<void> {
  try {
    // Extract paths from URLs
    const paths = urls
      .map((url) => {
        // Extract path after bucket name
        const pathMatch = url.match(/softy\/(.+)/); 
        return pathMatch ? pathMatch[1] : "";
      })
      .filter(Boolean);

    if (paths.length > 0) {
      const supabase = await createClient();
      const { error } = await supabase.storage.from("softy").remove(paths);

      if (error) {
        throw error;
      }
    }
  } catch (error) {
    console.error("Error deleting images from Supabase:", error);
  }
}
