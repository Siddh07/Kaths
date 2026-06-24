"use server";

import { db } from "@/lib/db/drizzle";
import { handleDbError } from "@/utils/db-error";
import { auth } from "@clerk/nextjs/server";
import { and, desc, eq, isNull } from "drizzle-orm";
import { revalidateTag } from "next/cache";
import { ActionResponse } from "@/actions/index";
import { Book, bookNowTable } from "@/lib/db/schema";
import { unstable_cache } from "next/cache";
import { CACHE_REVALIDATION_TIME } from "./constant";
import { BookFormValues, bookSchema } from "@/form-schemas/booking";

// ------------------ CREATE BOOKING ------------------
export async function createBooking(booking: BookFormValues): Promise<ActionResponse<Book>> {
  try {
    const validatedBooking = bookSchema.safeParse(booking);
    if (!validatedBooking.success) {
      return { data: null, status: 400, msg: validatedBooking.error.message, error: true };
    }

    const [newBooking] = await db
      .insert(bookNowTable)
      .values(validatedBooking.data)
      .returning();

    revalidateTag("booking", `max`);
    revalidateTag("overview", `max`);

    return { data: newBooking, status: 201, msg: "Booking created successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error creating booking`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

// ------------------ GET ALL BOOKINGS ------------------
export async function getAllBookings(): Promise<ActionResponse<Book[]>> {
  try {
    const getCachedBookings = unstable_cache(
      async () => {
        return await db.select().from(bookNowTable).where(isNull(bookNowTable.deleted_at)).orderBy(desc(bookNowTable.created_at));
      },
      ["booking"],
      {
        tags: ["booking"],
        revalidate: CACHE_REVALIDATION_TIME,
      }
    );

    const bookings = await getCachedBookings();
    return { data: bookings, status: 200, msg: "All bookings fetched successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error fetching bookings`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

// ------------------ GET SINGLE BOOKING ------------------
export async function getBooking(id: string): Promise<ActionResponse<Book>> {
  try {
    const getCachedBooking = unstable_cache(
      async () => {
        const [booking] = await db
          .select()
          .from(bookNowTable)
          .where(and(eq(bookNowTable.id, id), isNull(bookNowTable.deleted_at)))
          .limit(1);
        return booking;
      },
      [`book-${id}`],
      {
        tags: [`book-${id}`],
        revalidate: CACHE_REVALIDATION_TIME,
      }
    );

    const booking = await getCachedBooking();

    if (!booking) {
      return { data: null, status: 404, msg: "Booking not found", error: true };
    }

    return { data: booking, status: 200, msg: "Booking fetched successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error fetching booking for id: ${id}`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

// ------------------ UPDATE BOOKING ------------------
export async function updateBooking(id: string, bookingData: BookFormValues): Promise<ActionResponse<Book>> {
  const { userId } = await auth();
  if (!userId) {
    return { data: null, status: 401, msg: "Not authorized to update booking", error: true };
  }

  try {
    const validatedBooking = bookSchema.safeParse(bookingData);
    if (!validatedBooking.success) {
      return { data: null, status: 400, msg: validatedBooking.error.message, error: true };
    }

    const updatedBooking = await db.transaction(async (tx) => {
      const [updatedBooking] = await tx
        .update(bookNowTable)
        .set(validatedBooking.data,)
        .where(and(eq(bookNowTable.id, id), isNull(bookNowTable.deleted_at)))
        .returning();

      return updatedBooking;
    });

    revalidateTag("booking", `max`);
    revalidateTag(`book-${id}`, `max`);
    revalidateTag("overview", `max`);

    return { data: updatedBooking, status: 200, msg: "Booking updated successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error updating booking for id: ${id}`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}

// ------------------ DELETE BOOKING ------------------
export async function deleteBooking(id: string): Promise<ActionResponse<Book>> {
  const { userId } = await auth();
  if (!userId) {
    return { data: null, status: 401, msg: "Not authorized to delete booking", error: true };
  }

  try {
    const [deletedBooking] = await db
      .update(bookNowTable)
      .set({ deleted_at: new Date() })
      .where(and(eq(bookNowTable.id, id), isNull(bookNowTable.deleted_at)));

    revalidateTag("booking", `max`);
    revalidateTag(`book-${id}`, `max`);
    revalidateTag("overview", `max`);

    return { data: deletedBooking, status: 200, msg: "Booking deleted successfully", error: false };
  } catch (error: unknown) {
    console.error(`Error deleting booking for id: ${id}`, error);
    return { data: null, status: 500, msg: handleDbError(error), error: true };
  }
}