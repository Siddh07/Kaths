"use server";
import { db } from "@/lib/db/drizzle";
import { auth } from "@clerk/nextjs/server";
import { and, desc, eq, isNull } from "drizzle-orm";
import { revalidateTag } from "next/cache";
import { ActionResponse } from "@/actions/index";
import { ProductSample, productSampleTable } from "@/lib/db/schema";
import { unstable_cache } from "next/cache";
import { CACHE_REVALIDATION_TIME } from "./constant";
import { handleDbError } from "@/utils/db-error";
import { productSampleFormSchema, ProductSampleFormValues } from "@/form-schemas/product-sample";

export async function createProductSample(productSample: ProductSampleFormValues): Promise<ActionResponse<ProductSample>> {
  const { userId } = await auth();
  if (!userId) {
    return { data: null, status: 401, msg: "Oops! You are not authorized to create a Product Sample", error: true };
  }

  try {
    // 2. Validate the ProductSample form data
    const validatedProductSample = productSampleFormSchema.safeParse(productSample);
    if (!validatedProductSample.success) {
      return { data: null, status: 400, msg: validatedProductSample.error.message, error: true };
    }

    const newProductSample = await db.transaction(async (tx) => {
      const [newProductSample] = await tx.insert(productSampleTable).values(validatedProductSample.data).returning();
      return newProductSample;
    });

    // 4. Revalidate the ProductSample page and ProductSample
    revalidateTag("productSamples", `max`);
    revalidateTag(`productSample-${newProductSample.id}`, `max`);

    // 6. Return the new ProductSample
    return { data: newProductSample, status: 201, msg: "ProductSample created successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error creating Product Sample`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

export async function getProductSamples(): Promise<ActionResponse<ProductSample[]>> {
  try {
    // 2. Get the   ProductSample from the cache or database
    const getCachedProductSamples = unstable_cache(
      async () => {
        return await db.select().from(productSampleTable).where(isNull(productSampleTable.deleted_at)).orderBy(desc(productSampleTable.created_at));
      },
      // cache key
      ["productSamples"],

      {
        // cache tag for invalidation
        tags: ["productSamples"],
        revalidate: CACHE_REVALIDATION_TIME,
      }
    );
    const productSamples = await getCachedProductSamples();

    return { data: productSamples, status: 200, msg: "All Product Samples fetched successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error fetching all Product Samples`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

export async function getProductSample(id: string): Promise<ActionResponse<ProductSample>> {
  try {
    // 2. Get the ProductSample from the cache or database
    const getCachedProductSample= unstable_cache(
      async () => {
        const [productSample] = await db
          .select()
          .from(productSampleTable)
          .where(and(eq(productSampleTable.id, id), isNull(productSampleTable.deleted_at)))
          .limit(1);
        return productSample;
      },
      // cache key
      [`productSample-${id}`],
      {
        // cache tags for invalidation
        tags: [`productSample-${id}`],
        revalidate: CACHE_REVALIDATION_TIME,
      }
    );

    const productSample = await getCachedProductSample();

    // 3. If ProductSample not found, return an error
    if (!productSample) {
      return { data: null, status: 404, msg: "Oops! productSample not found or you are not authorized to access it", error: true };
    }

    // 4. Return the productSample
    return { data: productSample, status: 200, msg: "Product Sample fetched successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error fetching Product Sample for id: ${id}`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

export async function updateProductSample(id: string, productSampleData: ProductSampleFormValues): Promise<ActionResponse<ProductSample>> {
  const { userId } = await auth();
  if (!userId) {
    return { data: null, status: 401, msg: "Oops! You are not authorized to update the Product Sample", error: true };
  }

  try {
    // 2. Validate the ProductSample form data, if it's invalid, return an error
    const validatedProductSample = productSampleFormSchema.safeParse(productSampleData);
    if (!validatedProductSample.success) {
      return { data: null, status: 400, msg: validatedProductSample.error.message, error: true };
    }

    // 4. Update the ProductSample using a transaction
    const updatedProductSample = await db.transaction(async (tx) => {
      const [updatedProductSample] = await tx
        .update(productSampleTable)
        .set(validatedProductSample.data)
        .where(and(eq(productSampleTable.id, id), isNull(productSampleTable.deleted_at)))
        .returning();

      return updatedProductSample;
    });

    // 4. Revalidate the ProductSample page and ProductSample
    revalidateTag(`productSamples`, `max`);
    revalidateTag(`productSample-${id}`, `max`);

    // 5. Return the updated ProductSample
    return {
      data: updatedProductSample,
      status: 200,
      msg: "Product Sample updated successfully",
      error: false,
    };
  } catch (error: unknown) {
    console.error(`Error updating Product Sample for id: ${id}`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

export async function deleteProductSample(id: string): Promise<ActionResponse<ProductSample>> {
  const { userId } = await auth();
  if (!userId) {
    return { data: null, status: 401, msg: "Oops! You are not authorized to delete the Product Sample", error: true };
  }

  try {
    // 2. Delete the ProductSample from the database
    const [deletedProductSample] = await db
      .update(productSampleTable)
      .set({ deleted_at: new Date() })
      .where(and(eq(productSampleTable.id, id), isNull(productSampleTable.deleted_at)));

    // 3. Revalidate the Product Sample page and Product Sample
    revalidateTag(`productSamples`, `max`);
    revalidateTag(`ProductSample-${id}`, `max`);

    // 4. Return the deleted ProductSample
    return { data: deletedProductSample, status: 200, msg: "Product Sample deleted successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error deleting Product Sample for id: ${id}`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}
