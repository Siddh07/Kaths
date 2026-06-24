import { db } from "@/lib/db/drizzle";
import { count, isNull } from "drizzle-orm";
import { categoriesTable, productsTable, bannersTable, subscriberTable, productSampleTable } from "@/lib/db/schema";
export async function getDashboardOverview() {
  try {
    const [CategoryCount, ProductCount, BannerCount, suscriberCount, productSampleCount] = await Promise.all([
      db.select({ count: count() }).from(categoriesTable).where(isNull(categoriesTable.deleted_at)),
      db.select({ count: count() }).from(productsTable).where(isNull(productsTable.deleted_at)),
      db.select({ count: count() }).from(bannersTable).where(isNull(bannersTable.deleted_at)),
      db.select({ count: count() }).from(subscriberTable).where(isNull(subscriberTable.deleted_at)),
      db.select({ count: count() }).from(productSampleTable).where(isNull(productSampleTable.deleted_at)),
    ]);

    return {
      counts: {
        categories: CategoryCount[0].count,
        products: ProductCount[0].count,
        banners: BannerCount[0].count,
        suscriber: suscriberCount[0].count,
        productSample: productSampleCount[0].count,
       
      },

      status: 200,
      error: false,
      msg: "Dashboard overview fetched successfully",
    };
  } catch (error) {
    console.error("Dashboard Overview Error:", error);
    return {
      error: true,
      msg: error instanceof Error ? error.message : "An unknown error occurred",
      data: null,
    };
  }
}