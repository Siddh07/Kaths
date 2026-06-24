"use server";
import { db } from "@/lib/db/drizzle";
import { auth } from "@clerk/nextjs/server";
import { and, desc, eq, isNull } from "drizzle-orm";
import { revalidateTag } from "next/cache";
import { ActionResponse } from "@/actions/index";
import { Banners, bannersTable } from "@/lib/db/schema";
import { unstable_cache } from "next/cache";
import { CACHE_REVALIDATION_TIME } from "./constant";
import { handleDbError } from "@/utils/db-error";
import { bannerFormSchema, BannerFormValues } from "@/form-schemas/banner";

export async function createBanner(banner: BannerFormValues): Promise<ActionResponse<Banners>> {
  const { userId } = await auth();
  if (!userId) {
    return { data: null, status: 401, msg: "Oops! You are not authorized to create a banner", error: true };
  }

  try {
    // 2. Validate the banner form data
    const validatedBanner = bannerFormSchema.safeParse(banner);
    if (!validatedBanner.success) {
      return { data: null, status: 400, msg: validatedBanner.error.message, error: true };
    }

    const newBanner = await db.transaction(async (tx) => {
      const [newBanner] = await tx.insert(bannersTable).values(validatedBanner.data).returning();
      return newBanner;
    });

    // 4. Revalidate the banners page and banner
    revalidateTag("banners", `max`);
    revalidateTag(`banner-${newBanner.id}`, `max`);

    // 6. Return the new banner
    return { data: newBanner, status: 201, msg: "Banner created successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error creating banner`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

export async function getBanners(): Promise<ActionResponse<Banners[]>> {
  try {
    // 2. Get the   banners from the cache or database
    const getCachedBanners = unstable_cache(
      async () => {
        return await db.select().from(bannersTable).where(isNull(bannersTable.deleted_at)).orderBy(desc(bannersTable.created_at));
      },
      // cache key
      ["banners"],

      {
        // cache tag for invalidation
        tags: ["banners"],
        revalidate: CACHE_REVALIDATION_TIME,
      }
    );
    const banners = await getCachedBanners();

    return { data: banners, status: 200, msg: "All banners fetched successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error fetching all banners`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

export async function getBanner(id: string): Promise<ActionResponse<Banners>> {
  try {
    // 2. Get the banner from the cache or database
    const getCachedBanner = unstable_cache(
      async () => {
        const [banner] = await db
          .select()
          .from(bannersTable)
          .where(and(eq(bannersTable.id, id), isNull(bannersTable.deleted_at)))
          .limit(1);
        return banner;
      },
      // cache key
      [`banner-${id}`],
      {
        // cache tags for invalidation
        tags: [`banner-${id}`],
        revalidate: CACHE_REVALIDATION_TIME,
      }
    );

    const banner = await getCachedBanner();

    // 3. If banner not found, return an error
    if (!banner) {
      return { data: null, status: 404, msg: "Oops! Banner not found or you are not authorized to access it", error: true };
    }

    // 4. Return the banner
    return { data: banner, status: 200, msg: "Banner fetched successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error fetching banner for id: ${id}`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

export async function updateBanner(id: string, bannerData: BannerFormValues): Promise<ActionResponse<Banners>> {
  const { userId } = await auth();
  if (!userId) {
    return { data: null, status: 401, msg: "Oops! You are not authorized to update the banner", error: true };
  }

  try {
    // 2. Validate the banner form data, if it's invalid, return an error
    const validatedBanner = bannerFormSchema.safeParse(bannerData);
    if (!validatedBanner.success) {
      return { data: null, status: 400, msg: validatedBanner.error.message, error: true };
    }

    // 4. Update the banner using a transaction
    const updatedBanner = await db.transaction(async (tx) => {
      const [updatedBanner] = await tx
        .update(bannersTable)
        .set(validatedBanner.data)
        .where(and(eq(bannersTable.id, id), isNull(bannersTable.deleted_at)))
        .returning();

      return updatedBanner;
    });

    // 4. Revalidate the banners page and banner
    revalidateTag(`banners`, `max`);
    revalidateTag(`banner-${id}`, `max`);

    // 5. Return the updated banner
    return {
      data: updatedBanner,
      status: 200,
      msg: "Banner updated successfully",
      error: false,
    };
  } catch (error: unknown) {
    console.error(`Error updating banner for id: ${id}`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

export async function deleteBanner(id: string): Promise<ActionResponse<Banners>> {
  const { userId } = await auth();
  if (!userId) {
    return { data: null, status: 401, msg: "Oops! You are not authorized to delete the banner", error: true };
  }

  try {
    // 2. Delete the banner from the database
    const [deletedBanner] = await db
      .update(bannersTable)
      .set({ deleted_at: new Date() })
      .where(and(eq(bannersTable.id, id), isNull(bannersTable.deleted_at)));

    // 3. Revalidate the banners page and banner
    revalidateTag(`banners`, `max`);
    revalidateTag(`banner-${id}`, `max`);

    // 4. Return the deleted banner
    return { data: deletedBanner, status: 200, msg: "Banner deleted successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error deleting banner for id: ${id}`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}
