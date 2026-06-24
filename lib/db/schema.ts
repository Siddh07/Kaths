import { sql } from "drizzle-orm";
import {
  pgTable,
  varchar,
  timestamp,
  integer,
  uuid,
  text,
  boolean,
} from "drizzle-orm/pg-core";

export const categoriesTable = pgTable("categories", {
  id: uuid("id").defaultRandom().primaryKey().notNull().unique(),
  name: varchar("name", { length: 100 }).notNull(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  thumbnail: varchar("thumbnail", { length: 255 }).notNull(),
  hierarchy: integer("hierarchy").notNull().default(0),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
  deleted_at: timestamp("deleted_at", { mode: "date" }),
});
export type Categories = typeof categoriesTable.$inferSelect;

export const productsTable = pgTable("products", {
  id: uuid("id").defaultRandom().primaryKey().notNull().unique(),
  name: varchar("name", { length: 100 }).notNull(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  thumbnail1: varchar("thumbnail1", { length: 255 }).notNull(),
  thumbnail2: varchar("thumbnail2", { length: 255 }),
  thumbnail3: varchar("thumbnail3", { length: 255 }),
  top_description: varchar("top_description", { length: 2000 }),
  left_description: varchar("left_description", { length: 2000 }),
  bottom_description: varchar("bottom_description", { length: 2000 }),
  design_number: varchar("design_number", { length: 100 }),
  category_id: uuid("category_id")
    .references(() => categoriesTable.id, { onDelete: "set null" })
    .default(sql`NULL`),
    new_arrival: boolean("new_arrival").default(false),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
  deleted_at: timestamp("deleted_at", { mode: "date" }),
});
export type Products = typeof productsTable.$inferSelect;

export const bannersTable = pgTable("banners", {
  id: uuid("id").defaultRandom().primaryKey().notNull().unique(),
  thumbnail: varchar("thumbnail", { length: 255 }).notNull(),
  created_at: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  updated_at: timestamp("updated_at", { mode: "date" }).notNull().defaultNow(),
  deleted_at: timestamp("deleted_at", { mode: "date" }),
});
export type Banners = typeof bannersTable.$inferSelect;

export const dealersTable = pgTable("dealers", {
  id: uuid("id").defaultRandom().primaryKey().notNull().unique(),
  name: varchar("name", { length: 100 }).notNull(),
  address: varchar("address", { length: 255 }).notNull(),
  map_url: varchar("map_url", { length: 1000 }).notNull(),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
  deleted_at: timestamp("deleted_at", { mode: "date" }),
});
export type Dealers = typeof dealersTable.$inferSelect;

export const blogsTable = pgTable("blogs", {
  id: uuid("id").defaultRandom().primaryKey().notNull().unique(),
  title: varchar("title", { length: 200 }).notNull().unique(),
  slug: varchar("slug", { length: 200 }).notNull().unique(),
  description: text("description").notNull(),
  short_description: text("short_description").notNull(),
  thumbnail: varchar("thumbnail", { length: 255 }).notNull(),
  time_to_read: integer("time_to_read").notNull(),
  author_name: varchar("author_name", { length: 100 }).notNull(),

  created_at: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  updated_at: timestamp("updated_at", { mode: "date" }).notNull().defaultNow(),
  deleted_at: timestamp("deleted_at", { mode: "date" }),
});
export type Blogs = typeof blogsTable.$inferSelect;

export const directorTable = pgTable("director", {
  id: uuid("id").defaultRandom().primaryKey().notNull().unique(),

  name: varchar("title", { length: 200 }).notNull().unique(),
  position: varchar("position", { length: 225 }),

  image: varchar("thumbnail", { length: 255 }).notNull(),
  hierarchy: integer("hierarchy").notNull().default(0),
  created_at: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  updated_at: timestamp("updated_at", { mode: "date" }).notNull().defaultNow(),
  deleted_at: timestamp("deleted_at", { mode: "date" }),
});

export type Director = typeof directorTable.$inferSelect;

export const subscriberTable = pgTable("subscriber", {
  id: uuid("id").defaultRandom().primaryKey().notNull().unique(),
  mail: varchar("mail", { length: 200 }).notNull().unique(),
  created_at: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  updated_at: timestamp("updated_at", { mode: "date" }).notNull().defaultNow(),
  deleted_at: timestamp("deleted_at", { mode: "date" }),
});
export type Subscriber = typeof subscriberTable.$inferSelect;

export const productSampleTable = pgTable("samples", {
  id: uuid("id").defaultRandom().primaryKey().notNull().unique(),
  sample: varchar("sample", { length: 255 }).notNull(),
  created_at: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  updated_at: timestamp("updated_at", { mode: "date" }).notNull().defaultNow(),
  deleted_at: timestamp("deleted_at", { mode: "date" }),
});
export type ProductSample = typeof productSampleTable.$inferSelect;

export const bookNowTable = pgTable("book-now", {
  id: uuid("id").defaultRandom().primaryKey().notNull().unique(),
  full_name: varchar("full_name", { length: 100 }).notNull(),
  email_address: varchar("email_address", { length: 100 }).notNull(),
  phone_number: varchar("phone_number", { length: 10 }).notNull(),
  quantity: varchar("quantity", { length: 200 }),
  product_name: varchar("product_name", {length:200}),
  created_at: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  updated_at: timestamp("updated_at", { mode: "date" }).notNull().defaultNow(),
  deleted_at: timestamp("deleted_at", { mode: "date" }),
});
export type Book = typeof bookNowTable.$inferSelect;
