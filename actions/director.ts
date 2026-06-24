"use server";
import { db } from "@/lib/db/drizzle";
import { handleDbError } from "@/utils/db-error";
import { auth } from "@clerk/nextjs/server";
import { and, asc, desc, eq, isNull } from "drizzle-orm";
import { revalidateTag } from "next/cache";
import { ActionResponse } from "@/actions/index";
import { generateSlugWithRandomSuffix } from "@/lib/generateSlugWithRandomSuffix";
import { unstable_cache } from "next/cache";
import { CACHE_REVALIDATION_TIME } from "./constant";
import { DirectorFormValues, directorSchema } from "@/form-schemas/director";
import { Director, directorTable } from "@/lib/db/schema";

export async function createDirector(
  director: DirectorFormValues
): Promise<ActionResponse<Director>> {
  const { userId } = await auth();
  if (!userId) {
    return {
      data: null,
      status: 401,
      msg: "Oops! You are not authorized.",
      error: true,
    };
  }

  try {
    const validatedDirector = directorSchema.safeParse(director);
    if (!validatedDirector.success) {
      return {
        data: null,
        status: 400,
        msg: validatedDirector.error.message,
        error: true,
      };
    }
      const normalizedData = {
      ...validatedDirector.data,
      position: validatedDirector.data.position ?? null,
      image: validatedDirector.data.image ?? null,
    };

    const [newDirector] = await db
      .insert(directorTable)
      .values(normalizedData)
      .returning();

    revalidateTag("directors", `max`);
    return {
      data: newDirector,
      status: 201,
      msg: "Director created successfully",
      error: false,
    };
  } catch (error: unknown) {
    console.error(`Error creating director`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

export async function getAllDirector(): Promise<ActionResponse<Director[]>> {
  try {
    const getCachedDirector = unstable_cache(
      async () => {
        return await db
          .select()
          .from(directorTable)
          .where(isNull(directorTable.deleted_at))
          .orderBy(asc(directorTable.hierarchy))
      },
      // cache key
      ["directors"],

      {
        tags: ["directors"],
        revalidate: CACHE_REVALIDATION_TIME,
      }
    );
    const directors = await getCachedDirector();

    return { data: directors, status: 200, msg: "All directors fetched successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error fetching all directors`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

export async function getDirectors(id: string): Promise<ActionResponse<Director>> {
  try {
    const getCachedDirector = unstable_cache(
      async () => {
        const [director] = await db
          .select()
          .from(directorTable)
          .where(and(eq(directorTable.id, id), isNull(directorTable.deleted_at)))
          .limit(1);
        return director;
      },
      [`director-${id}`],

      {
        tags: [`director-${id}` , ],

        revalidate: CACHE_REVALIDATION_TIME,
      }
    );

    const director = await getCachedDirector();

    if (!director) {
      return { data: null, status: 404, msg: "Oops! Director not found or you are not authorized to access it", error: true };
    }

    return { data: director, status: 200, msg: "Director fetched successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error fetching blog for id: ${id}`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

export async function updateDirector(id: string, directorData: DirectorFormValues): Promise<ActionResponse<Director>> {
  const { userId } = await auth();
  if (!userId) {
    return { data: null, status: 401, msg: "Oops! You are not authorized to update the blog", error: true };
  }

  try {
    const validatedDirector = directorSchema.safeParse(directorData);
    if (!validatedDirector.success) {
      return { data: null, status: 400, msg: validatedDirector.error.message, error: true };
    }

    const updatedDirector = await db.transaction(async (tx) => {
      const [updatedDirector] = await tx
        .update(directorTable)
        .set(directorData)
        .where(and(eq(directorTable.id, id), isNull(directorTable.deleted_at)))
        .returning();

      return updatedDirector;
    });

    revalidateTag(`directors`, `max`);
    revalidateTag(`director-${id}`, `max`);
    // revalidateTag(`director-${updatedDirector?.slug}`);

    return {
      data: updatedDirector,
      status: 200,
      msg: "Director updated successfully",
      error: false,
    };
  } catch (error: unknown) {
    console.error(`Error updating director for id: ${id}`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

export async function deleteDirector(id: string): Promise<ActionResponse<Director>> {
  const { userId } = await auth();
  if (!userId) {
    return { data: null, status: 401, msg: "Oops! You are not authorized to delete the blog", error: true };
  }

  try {
    const [deletedDirector] = await db
      .update(directorTable)
      .set({ deleted_at: new Date() })
      .where(and(eq(directorTable.id, id), isNull(directorTable.deleted_at)));

    revalidateTag(`directors`, `max`);
    revalidateTag(`director-${id}`, `max`);

    return { data: deletedDirector, status: 200, msg: "Director deleted successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error deleting director for id: ${id}`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

// export async function getBlogBySlug(slug: string): Promise<ActionResponse<Blogs>> {
//   try {
//     //  fetch category name
//     const getCachedBlog = unstable_cache(
//       async () => {
//         const [blog] = await db
//           .select()
//           .from(blogsTable)
//           .where(and(eq(blogsTable.slug, slug), isNull(blogsTable.deleted_at)))
//           .limit(1);
//         return blog;
//       },
//       [`blog-${slug}`],
//       {
//         tags: [`blog-${slug}`],
//         revalidate: CACHE_REVALIDATION_TIME,
//       }
//     );

//     const blog = await getCachedBlog();

//     if (!blog) {
//       return { data: null, status: 404, msg: "Oops! Blog not found or you are not authorized to access it", error: true };
//     }

//     return { data: blog, status: 200, msg: "Blog fetched successfully", error: false };
//   } catch (error: unknown) {
//     console.error(`Error fetching blog for slug: ${slug}`, error);
//     return { data: null, status: 500, msg: handleDbError(error), error: true };
//   }
// }
