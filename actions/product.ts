"use server";
import { db } from "@/lib/db/drizzle";
import { handleDbError } from "@/utils/db-error";
import { auth } from "@clerk/nextjs/server";
import { and, asc, desc, eq } from "drizzle-orm";
import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";
import { ActionResponse } from "@/actions/index";
import { categoriesTable, Products, productsTable } from "@/lib/db/schema";
import { productFormSchema, ProductFormValues } from "@/form-schemas/product";
import { generateSlugWithRandomSuffix } from "@/lib/generateSlugWithRandomSuffix";
import { IProductPreview } from "@/interfaces";
import { CACHE_REVALIDATION_TIME } from "@/actions/constant";

export async function createProduct(product: ProductFormValues): Promise<ActionResponse<Products>> {
  try {
    // 1. Ensure the user is authenticated
    const { userId } = await auth();
    if (!userId) {
      return { data: null, status: 401, error: true, msg: "You are not authorized" };
    }

    // 1. Validate the product form data , if it's invalid, return an error
    const validatedProduct = productFormSchema.safeParse(product);
    if (!validatedProduct.success) {
      return { data: null, status: 400, error: true, msg: validatedProduct.error.message };
    }

    // 2. Generate a slug for the validated product with a random suffix
    const slug = generateSlugWithRandomSuffix(validatedProduct.data.name);

    // 3. Insert the new product into the database
    const [newProduct] = await db
      .insert(productsTable)
      .values({
        ...validatedProduct.data,
        slug,
      })
      .returning();

    // 4. Revalidate the cache
    revalidateTag("products", `max`);
    revalidateTag(`product-${newProduct.id}`, `max`);

    // 5. Return the new product
    return { data: newProduct, status: 201, msg: "Product created successfully", error: false };
  } catch (error: unknown) {
    return {
      data: null,
      status: 500,
      error: true,
      msg: handleDbError(error),
    };
  }
}

export async function getProducts(): Promise<ActionResponse<Products[]>> {
  try {
    // 1. Fetch all products from the database
    const getProducts = unstable_cache(
      async () => {
        return await db.select().from(productsTable).orderBy(desc(productsTable.created_at));
      },
      // cache key
      ["products"],
      {
        // cache tags for invalidation
        tags: ["products"],
        revalidate: CACHE_REVALIDATION_TIME,
      }
    );

    // 2. Return the products
    const products = await getProducts();
    return { data: products, status: 200, msg: "Products fetched successfully", error: false };
  } catch (error: unknown) {
    return { data: null, status: 500, error: true, msg: handleDbError(error) };
  }
}

export async function getProductById(id: string): Promise<ActionResponse<Products>> {
  try {
    // 2. Fetch the product by id
    const getProductById = unstable_cache(
      async () => {
        const [product] = await db
          .select()
          .from(productsTable)
          .where(and(eq(productsTable.id, id), eq(productsTable.id, id)));
        return product;
      },
      // cache key
      [`product-${id}`],
      {
        // cache tags for invalidation
        tags: [`product-${id}`],
        revalidate: CACHE_REVALIDATION_TIME,
      }
    );

    // 4. Return the product
    const product = await getProductById();
    return { data: product, status: 200, msg: "Product fetched successfully", error: false };
  } catch (error: unknown) {
    return { data: null, status: 500, error: true, msg: handleDbError(error) };
  }
}

export async function updateProduct(id: string, product: ProductFormValues): Promise<ActionResponse<Products>> {
  try {
    // 1. Validate the product form data , if it's invalid, return an error
    const validatedProduct = productFormSchema.safeParse(product);
    if (!validatedProduct.success) {
      return { data: null, status: 400, error: true, msg: validatedProduct.error.message };
    }

    // 2. Ensure the user is authenticated
    const { userId } = await auth();
    if (!userId) {
      return { data: null, status: 401, error: true, msg: "You are not authorized" };
    }

    // 3. Fetch the current product
    const [currentProduct] = await db.select().from(productsTable).where(eq(productsTable.id, id));

    // 4. If the product is not found, return an error
    if (!currentProduct) {
      return { data: null, status: 404, error: true, msg: "Product not found" };
    }

    // 5. Update the product in the database
    const [updatedProduct] = await db.update(productsTable).set(validatedProduct.data).where(eq(productsTable.id, id)).returning();

    // Trigger revalidation for the products page
    revalidateTag("products", `max`);
    revalidateTag(`product-${id}`, `max`);

    return {
      data: updatedProduct,
      status: 200,
      msg: "Product updated successfully",
      error: false,
    };
  } catch (error: unknown) {
    return {
      data: null,
      status: 500,
      error: true,
      msg: handleDbError(error),
    };
  }
}

export async function deleteProduct(id: string): Promise<ActionResponse<Products>> {
  try {
    // 1. Ensure the user is authenticated
    const { userId } = await auth();
    if (!userId) {
      return { data: null, status: 401, error: true, msg: "You are not authorized" };
    }

    // 2. Delete the product
    const [deletedProduct] = await db.delete(productsTable).where(eq(productsTable.id, id)).returning();

    // 3. If the product is not found, return an error
    if (!deletedProduct) {
      return { data: null, status: 404, error: true, msg: "Product not found" };
    }

    // 4. Revalidate the cache
    revalidateTag("products", `max`);
    revalidateTag(`product-${id}`, `max`);

    return { data: deletedProduct, status: 200, msg: "Product deleted successfully", error: false };
  } catch (error: unknown) {
    return { data: null, status: 500, error: true, msg: handleDbError(error) };
  }
}

export async function getProductBySlug(slug: string): Promise<ActionResponse<Products>> {
  try {
    // 1. Fetch the product by slug
    const getProductBySlug = unstable_cache(
      async () => {
        const [product] = await db.select().from(productsTable).where(eq(productsTable.slug, slug));
        return product;
      },
      // cache key
      [`product-${slug}`, `products`],
      {
        // cache tags for invalidation
        tags: [`product-${slug}`, `products`],
        revalidate: CACHE_REVALIDATION_TIME,
      }
    );

    // 3. Return the product
    const product = await getProductBySlug();
    return { data: product, status: 200, msg: "Product fetched successfully", error: false };
  } catch (error: unknown) {
    return { data: null, status: 500, error: true, msg: handleDbError(error) };
  }
}

export async function getProductsPreviewByCategoySlug(slug: string): Promise<ActionResponse<IProductPreview[]>> {
  try {
    const getCachedProducts = unstable_cache(
      async () => {
        const products = await db
          .select({
            id: productsTable.id,
            name: productsTable.name,
            slug: productsTable.slug,
            thumbnail1: productsTable.thumbnail1,
            category_name: categoriesTable.name,
            new_arrival: productsTable.new_arrival,
            created_at: productsTable.created_at,
            updated_at: productsTable.updated_at,
            
          })
          .from(productsTable)
          .innerJoin(categoriesTable, eq(productsTable.category_id, categoriesTable.id))
          .where(eq(categoriesTable.slug, slug))
          .orderBy(asc(productsTable.created_at));

        return products;
      },

      // Cache key - include the slug to have category-specific caching
      [`products-by-category-${slug}`],
      // Cache revalidation time
      {
        // cache tags for invalidation
        tags: ["products", `category-${slug}`],
        revalidate: CACHE_REVALIDATION_TIME,
      }
    );

    const products = await getCachedProducts();

    return { data: products, status: 200, msg: "Products fetched successfully", error: false };
  } catch (error: unknown) {
    return { data: null, status: 500, error: true, msg: handleDbError(error) };
  }
}

export async function getProductsPreview(): Promise<ActionResponse<IProductPreview[]>> {
  try {
    const getCachedProducts = unstable_cache(
      async () => {
        const products = await db
          .select({
            id: productsTable.id,
            name: productsTable.name,
            slug: productsTable.slug,
            thumbnail1: productsTable.thumbnail1,
            category_name: categoriesTable.name,
            new_arrival: productsTable.new_arrival,
            created_at: productsTable.created_at,
            updated_at: productsTable.updated_at,
          })
          .from(productsTable)
          .leftJoin(categoriesTable, eq(productsTable.category_id, categoriesTable.id))
          .orderBy(desc(productsTable.created_at));
        return products;
      },

      // Cache key
      ["products"],
      // Cache revalidation time
      {
        // cache tags for invalidation
        tags: ["products"],
        revalidate: CACHE_REVALIDATION_TIME,
      }
    );

    const products = await getCachedProducts();

    return { data: products, status: 200, msg: "Products fetched successfully", error: false };
  } catch (error: unknown) {
    return { data: null, status: 500, error: true, msg: handleDbError(error) };
  }
}
