"use server";
import { db } from "@/lib/db/drizzle";
import { handleDbError } from "@/utils/db-error";
import { auth } from "@clerk/nextjs/server";
import { and, desc, eq, isNull } from "drizzle-orm";
import { revalidateTag } from "next/cache";
import { ActionResponse } from "@/actions/index";
import { generateSlugWithRandomSuffix } from "@/lib/generateSlugWithRandomSuffix";
import { unstable_cache } from "next/cache";
import { CACHE_REVALIDATION_TIME } from "./constant";
import { blogsTable, Blogs } from "@/lib/db/schema";
import { blogFormSchema } from "@/form-schemas/blog";
import { BlogFormValues } from "@/form-schemas/blog";
import { IBlogPreview } from "@/interfaces/blog";

export async function createBlog(blog: BlogFormValues): Promise<ActionResponse<Blogs>> {
  const { userId } = await auth();
  if (!userId) {
    return { data: null, status: 401, msg: "Oops! You are not authorized.", error: true };
  }

  try {
    const validatedBlog = blogFormSchema.safeParse(blog);
    if (!validatedBlog.success) {
      return { data: null, status: 400, msg: validatedBlog.error.message, error: true };
    }

    const [newBlog] = await db
      .insert(blogsTable)
      .values({
        ...validatedBlog.data,
        slug: generateSlugWithRandomSuffix(validatedBlog.data.title),
        description: validatedBlog.data.description || "",
      })
      .returning();

    revalidateTag("blogs", `max`);
    return { data: newBlog, status: 201, msg: "Blog created successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error creating blog`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

export async function getAllBlogs(): Promise<ActionResponse<IBlogPreview[]>> {
  try {
    const getCachedBlogs = unstable_cache(
      async () => {
        return await db
          .select({
            id: blogsTable.id,
            title: blogsTable.title,
            short_description: blogsTable.short_description,
            slug: blogsTable.slug,
            thumbnail: blogsTable.thumbnail,
            author_name: blogsTable.author_name,
            time_to_read: blogsTable.time_to_read,
            created_at: blogsTable.created_at,
          })
          .from(blogsTable)
          .where(isNull(blogsTable.deleted_at))
          .orderBy(desc(blogsTable.created_at));
      },
      // cache key
      ["blogs"],

      {
        tags: ["blogs"],
        revalidate: CACHE_REVALIDATION_TIME,
      }
    );
    const blogs = await getCachedBlogs();

    return { data: blogs, status: 200, msg: "All blogs fetched successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error fetching all blogs`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

export async function getBlog(id: string): Promise<ActionResponse<Blogs>> {
  try {
    const getCachedBlog = unstable_cache(
      async () => {
        const [blog] = await db
          .select()
          .from(blogsTable)
          .where(and(eq(blogsTable.id, id), isNull(blogsTable.deleted_at)))
          .limit(1);
        return blog;
      },
      [`blog-${id}`],
      
      {
        tags: [`blog-${id}` , ],

        revalidate: CACHE_REVALIDATION_TIME,
      }
    );

    const blog = await getCachedBlog();

    if (!blog) {
      return { data: null, status: 404, msg: "Oops! Blog not found or you are not authorized to access it", error: true };
    }

    return { data: blog, status: 200, msg: "Blog fetched successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error fetching blog for id: ${id}`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

export async function updateBlog(id: string, blogData: BlogFormValues): Promise<ActionResponse<Blogs>> {
  const { userId } = await auth();
  if (!userId) {
    return { data: null, status: 401, msg: "Oops! You are not authorized to update the blog", error: true };
  }

  try {
    const validatedBlog = blogFormSchema.safeParse(blogData);
    if (!validatedBlog.success) {
      return { data: null, status: 400, msg: validatedBlog.error.message, error: true };
    }

    const updatedBlog = await db.transaction(async (tx) => {
      const [updatedBlog] = await tx
        .update(blogsTable)
        .set(blogData)
        .where(and(eq(blogsTable.id, id), isNull(blogsTable.deleted_at)))
        .returning();

      return updatedBlog;
    });

    revalidateTag(`blogs`, `max`);
    revalidateTag(`blog-${id}`, `max`);
    revalidateTag(`blog-${updatedBlog?.slug}`, `max`);

    return {
      data: updatedBlog,
      status: 200,
      msg: "Blog updated successfully",
      error: false,
    };
  } catch (error: unknown) {
    console.error(`Error updating blog for id: ${id}`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

export async function deleteBlog(id: string): Promise<ActionResponse<Blogs>> {
  const { userId } = await auth();
  if (!userId) {
    return { data: null, status: 401, msg: "Oops! You are not authorized to delete the blog", error: true };
  }

  try {
    const [deletedBlog] = await db
      .update(blogsTable)
      .set({ deleted_at: new Date() })
      .where(and(eq(blogsTable.id, id), isNull(blogsTable.deleted_at)));

    revalidateTag(`blogs`, `max`);
    revalidateTag(`blog-${id}`, `max`);

    return { data: deletedBlog, status: 200, msg: "Blog deleted successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error deleting blog for id: ${id}`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

export async function getBlogBySlug(slug: string): Promise<ActionResponse<Blogs>> {
  try {
    //  fetch category name
    const getCachedBlog = unstable_cache(
      async () => {
        const [blog] = await db
          .select()
          .from(blogsTable)
          .where(and(eq(blogsTable.slug, slug), isNull(blogsTable.deleted_at)))
          .limit(1);
        return blog;
      },
      [`blog-${slug}`],
      {
        tags: [`blog-${slug}`],
        revalidate: CACHE_REVALIDATION_TIME,
      }
    );

    const blog = await getCachedBlog();

    if (!blog) {
      return { data: null, status: 404, msg: "Oops! Blog not found or you are not authorized to access it", error: true };
    }

    return { data: blog, status: 200, msg: "Blog fetched successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error fetching blog for slug: ${slug}`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

