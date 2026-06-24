"use server";
import { db } from "@/lib/db/drizzle";
import { auth } from "@clerk/nextjs/server";
import { and, desc, eq, isNull } from "drizzle-orm";
import { revalidateTag } from "next/cache";
import { ActionResponse } from "@/actions/index";
import { unstable_cache } from "next/cache";
import { CACHE_REVALIDATION_TIME } from "./constant";
import { Subscriber, subscriberTable } from "@/lib/db/schema";
import { subscriberSchema, SubscriberFormValues } from "@/form-schemas/subscriber";
import { handleDbError } from "@/utils/db-error";

export async function createSubscriber(subscriber: SubscriberFormValues): Promise<ActionResponse<Subscriber>> {
  try {
    const validatedSubscriber = subscriberSchema.safeParse(subscriber);
    if (!validatedSubscriber.success) {
      return { data: null, status: 400, msg: validatedSubscriber.error.message, error: true };
    }

    // 4. Insert the new Subscriber into the database
    const [newSubscriber] = await db.insert(subscriberTable).values(validatedSubscriber.data).returning(); 

    // 5. Revalidate the cache for the Subscriber page
    revalidateTag("subscribers", `max`);

    // 7. Return the new Subscriber
    return { data: newSubscriber, status: 201, msg: "Subscriber created successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error creating subscriber`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

export async function getSubscribers(): Promise<ActionResponse<Subscriber[]>> {
  try {
    // 2. Get the Subscribers from the cache or database
    const getCachedSubscribers = unstable_cache(
      async () => {
        return await db.select().from(subscriberTable).where(isNull(subscriberTable.deleted_at)).orderBy(desc(subscriberTable.created_at));
      },
      // cache key
      [`subscribers`],

      {
        // cache tag for invalidation
        tags: [`subscribers`],
        revalidate: CACHE_REVALIDATION_TIME,
      }
    );

    const subscriber = await getCachedSubscribers();
    return {
      data: subscriber,
      status: 200,
      msg: "Subscriber fetched successfully",
      error: false,
    };
  } catch (error: unknown) {
    console.error(`Error fetching Subscriber`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

export async function getSubscriber(id: string): Promise<ActionResponse<Subscriber>> {
  try {
    // 2. Get the Subscriber from the cache or database
    const getCachedSubscriber = unstable_cache(
      async () => {
        return await db
          .select()
          .from(subscriberTable)
          .where(and(eq(subscriberTable.id, id), isNull(subscriberTable.deleted_at)))
          .limit(1);
      },
      // cache key
      [`subscriber-${id}`],

      {
        // cache tag for invalidation
        tags: [`subscriber-${id}`],
        revalidate: CACHE_REVALIDATION_TIME,
      }
    );

    const [subscriber] = await getCachedSubscriber();

    // 3. If Subscriber not found return an error or return the Subscriber
    if (!subscriber) {
      return { data: null, status: 404, msg: "Subscriber not found ", error: true };
    }

    // 4. Return the Subscriber
    return { data: subscriber, status: 200, msg: "Subscriber fetched successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error fetching subscriber for id: ${id}`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

export async function updateSubscriber(id: string, subscriberData: SubscriberFormValues): Promise<ActionResponse<Subscriber>> {
  const { userId } = await auth();
  if (!userId) {
    return { data: null, status: 401, msg: "Oops! You are not authorized to update this Subscriber", error: true };
  }

  try {
    // 1. Validate the Subscriber form data
    const validatedSubscriber = subscriberSchema.safeParse(subscriberData);
    if (!validatedSubscriber.success) {
      return { data: null, status: 400, msg: validatedSubscriber.error.message, error: true };
    }

    // 3. Update the Subscriber in the database
    const [updatedSubscriber] = await db
      .update(subscriberTable)
      .set(validatedSubscriber.data)
      .where(and(eq(subscriberTable.id, id), isNull(subscriberTable.deleted_at)))
      .returning();

    // 4. If Subscriber not found, return an error or return the updated Subscriber
    if (!updatedSubscriber) {
      return { data: null, status: 404, msg: "Oops! Could not update Subscriber", error: true };
    }

    // 5. Revalidate the Subscribers page
    revalidateTag(`subscribers`, `max`);
    revalidateTag(`subscriber-${id}`, `max`);

    // 7. Return the updated Subscriber
    return { data: updatedSubscriber, status: 200, msg: "Subscriber updated successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error updating Subscriber for id: ${id}`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

export async function deleteSubscriber(id: string): Promise<ActionResponse<Subscriber>> {
  const { userId } = await auth();
  if (!userId) {
    return { data: null, status: 401, msg: "Oops! You are not authorized to delete this subscriber", error: true };
  }

  try {
    // 2. Delete the Subscriber from the database and return the deleted subscriber
    const [deletedSubscriber] = await db
      .delete(subscriberTable)
      .where(and(eq(subscriberTable.id, id), isNull(subscriberTable.deleted_at)))
      .returning();

    // 4. If Subscriber not found return an error
    if (!deletedSubscriber) {
      return { data: null, status: 404, msg: "Oops! Could not delete Subscriber", error: true };
    }

    // 5. Revalidate the Subscribers page
    revalidateTag(`subscribers`, `max`);
    revalidateTag(`subscriber-${id}`, `max`);

    // 7. Return the deleted Subscriber
    return { data: deletedSubscriber, status: 200, msg: "Subscriber deleted successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error deleting Subscriber for id: ${id}`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}