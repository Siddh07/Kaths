"use server";
import { categoryFormSchema, CategoryFormValues } from "@/form-schemas/category";
import { db } from "@/lib/db/drizzle";
import { Categories, categoriesTable, productsTable } from "@/lib/db/schema";
import { handleDbError } from "@/utils/db-error";
import { auth } from "@clerk/nextjs/server";
import { asc, desc, eq } from "drizzle-orm";
import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";
import { ActionResponse } from "@/actions/index";
import { generateSlugWithRandomSuffix } from "@/lib/generateSlugWithRandomSuffix";
import { CACHE_REVALIDATION_TIME } from "./constant";
import { IProductPreview } from "@/interfaces";

export async function createCategory(category: CategoryFormValues): Promise<ActionResponse<Categories>> {
  try {
    // 1. Validate the category form data , if it's invalid, return an error
    const validatedCategory = categoryFormSchema.safeParse(category);
    if (!validatedCategory.success) {
      return { data: null, status: 400, error: true, msg: validatedCategory.error.message };
    }

    // 2. Ensure the user is authenticated
    const { userId } = await auth();
    if (!userId) {
      return { data: null, status: 401, error: true, msg: "You are not authorized" };
    }

    // 3. Generate a slug for the validated category with a random suffix
    const slug = generateSlugWithRandomSuffix(validatedCategory.data.name);

    // 4.Insert the new category into the database
    const [newCategory] = await db
      .insert(categoriesTable)
      .values({
        ...validatedCategory.data,
        slug,
      })
      .returning();

    // 4. Revalidate the cache
    revalidateTag("categories", `max`);

    // 6. Return the new category
    return {
      data: newCategory,
      status: 201,
      msg: "Category created successfully",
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

export async function getCategories(): Promise<ActionResponse<Categories[]>> {
  try {
    const getCategories = unstable_cache(
      async () => {
        const categories = await db.select().from(categoriesTable).orderBy(asc(categoriesTable.hierarchy));
        return categories;
      },

      // cache key
      ["categories"],

      {
        // cache tags for invalidation
        tags: [`categories`],
        revalidate: CACHE_REVALIDATION_TIME,
      }
    );

    const categories = await getCategories();
    return { data: categories, status: 200, msg: "Categories fetched successfully", error: false };
  } catch (error: unknown) {
    return { data: null, status: 500, error: true, msg: handleDbError(error) };
  }
}

export async function getCategoryById(id: string): Promise<ActionResponse<Categories>> {
  try {
    // 2. Fetch the category by id
    const getCategoryById = unstable_cache(
      async () => {
        const [category] = await db.select().from(categoriesTable).where(eq(categoriesTable.id, id));
        return category;
      },
      [`category-${id}`],
      {
        // cache tags for invalidation
        tags: [`category-${id}`],
        revalidate: CACHE_REVALIDATION_TIME,
      }
    );

    const category = await getCategoryById();

    // 3. If the category is not found, return an error
    if (!category) {
      return { data: null, status: 404, error: true, msg: "Category not found" };
    }

    // 4. Return the category
    return { data: category, status: 200, msg: "Category fetched successfully", error: false };
  } catch (error: unknown) {
    return { data: null, status: 500, error: true, msg: handleDbError(error) };
  }
}

export async function updateCategory(id: string, category: CategoryFormValues): Promise<ActionResponse<Categories>> {
  try {
    // 1. Validate the category form data , if it's invalid, return an error
    const validatedCategory = categoryFormSchema.safeParse(category);
    if (!validatedCategory.success) {
      return { data: null, status: 400, error: true, msg: validatedCategory.error.message };
    }

    // 2. Ensure the user is authenticated
    const { userId } = await auth();
    if (!userId) {
      return { data: null, status: 401, error: true, msg: "You are not authorized" };
    }

    // 3. Fetch the current category
    const [currentCategory] = await db.select().from(categoriesTable).where(eq(categoriesTable.id, id));

    // 4. If the category is not found, return an error
    if (!currentCategory) {
      return { data: null, status: 404, error: true, msg: "Category not found" };
    }

    // 5. Update the category
    const [updatedCategory] = await db.update(categoriesTable).set(validatedCategory.data).where(eq(categoriesTable.id, id)).returning();

    // 7. Revalidate the cache
    revalidateTag(`categories`, `max`);
    revalidateTag(`category-${id}`, `max`);

    // 7. Return the updated category
    return { data: updatedCategory, status: 200, msg: "Category updated successfully", error: false };
  } catch (error: unknown) {
    return { data: null, status: 500, error: true, msg: handleDbError(error) };
  }
}

export async function deleteCategory(id: string): Promise<ActionResponse<Categories>> {
  try {
    // 1. Ensure the user is authenticated
    const { userId } = await auth();
    if (!userId) {
      return { data: null, status: 401, error: true, msg: "You are not authorized" };
    }

    // 2. Delete the category
    const [deletedCategory] = await db.delete(categoriesTable).where(eq(categoriesTable.id, id)).returning();

    // 3. If the category is not found, return an error
    if (!deletedCategory) {
      return { data: null, status: 404, error: true, msg: "Category not found" };
    }

    // 4. Revalidate the cache
    revalidateTag(`categories`, `max`);
    revalidateTag(`category-${id}`, `max`);

    // 5. Return the deleted category
    return { data: deletedCategory, status: 200, msg: "Category deleted successfully", error: false };
  } catch (error: unknown) {
    return { data: null, status: 500, error: true, msg: handleDbError(error) };
  }
}


export async function getProductsPreviewByCategoySlug(
  slug: string
): Promise<ActionResponse<{ name: string; products: IProductPreview[] }>> {
  try {
    // 1️⃣ Fetch category info first
    const categories = await db
      .select({ name: categoriesTable.name, id: categoriesTable.id })
      .from(categoriesTable)
      .where(eq(categoriesTable.slug, slug))
      .execute(); // <-- returns an array

    const category = categories[0]; // pick the first row

    if (!category) {
      return {
        data: { name: "Unknown Category", products: [] },
        status: 200,
        msg: "Category not found",
        error: false,
      };
    }

    const categoryName = category.name;

    // 2️⃣ Fetch products for that category
    const products = await db
      .select({
        id: productsTable.id,
        name: productsTable.name,
        slug: productsTable.slug,
        thumbnail1: productsTable.thumbnail1,
        created_at: productsTable.created_at,
        updated_at: productsTable.updated_at,
      })
      .from(productsTable)
      .where(eq(productsTable.category_id, category.id))
      .orderBy(asc(productsTable.created_at))
      .execute();

    return {
      data: {
        name: categoryName,
        products,
      },
      status: 200,
      msg:
        products.length > 0
          ? "Products fetched successfully"
          : "No products found in this category",
      error: false,
    };
  } catch (error: unknown) {
    return { data: null, status: 500, error: true, msg: handleDbError(error) };
  }
}
