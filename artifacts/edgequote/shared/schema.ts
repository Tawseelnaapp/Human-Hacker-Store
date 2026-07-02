import {
  pgTable,
  serial,
  text,
  integer,
  real,
  boolean,
  timestamp,
  jsonb,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").notNull().default("rep"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const settings = pgTable("settings", {
  id: serial("id").primaryKey(),
  companyName: text("company_name").notNull().default("EdgeQuote HVAC"),
  logoUrl: text("logo_url"),
  primaryColor: text("primary_color").notNull().default("#f97316"),
  phone: text("phone"),
  email: text("email"),
  address: text("address"),
  licenseNo: text("license_no"),
  disclaimerText: text("disclaimer_text")
    .notNull()
    .default(
      "All savings figures are estimates based on the information provided and typical usage patterns. Actual savings will vary with weather, energy prices, and how the system is used. This proposal is not a guarantee of energy savings.",
    ),
});

export const customers = pgTable("customers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email"),
  phone: text("phone"),
  address: text("address"),
  city: text("city"),
  propertyType: text("property_type"),
  sqft: integer("sqft"),
  source: text("source"),
  stage: text("stage").notNull().default("new_lead"),
  tags: text("tags").array().notNull().default([]),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const notes = pgTable("notes", {
  id: serial("id").primaryKey(),
  customerId: integer("customer_id")
    .notNull()
    .references(() => customers.id, { onDelete: "cascade" }),
  userId: integer("user_id").references(() => users.id),
  body: text("body").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  customerId: integer("customer_id")
    .notNull()
    .references(() => customers.id, { onDelete: "cascade" }),
  userId: integer("user_id").references(() => users.id),
  title: text("title").notNull(),
  dueDate: timestamp("due_date"),
  done: boolean("done").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  customerId: integer("customer_id")
    .notNull()
    .references(() => customers.id, { onDelete: "cascade" }),
  type: text("type").notNull().default("site_visit"),
  startsAt: timestamp("starts_at").notNull(),
  endsAt: timestamp("ends_at").notNull(),
  notes: text("notes"),
  status: text("status").notNull().default("scheduled"),
});

export const equipment = pgTable("equipment", {
  id: serial("id").primaryKey(),
  category: text("category").notNull(), // furnace | ac | heat_pump | boiler | water_heater
  brand: text("brand").notNull(),
  model: text("model").notNull(),
  seer2: real("seer2"),
  afue: real("afue"),
  btu: integer("btu"),
  tonnage: real("tonnage"),
  price: real("price").notNull().default(0),
  warrantyYears: integer("warranty_years"),
  imageUrl: text("image_url"),
  description: text("description"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const proposals = pgTable("proposals", {
  id: serial("id").primaryKey(),
  customerId: integer("customer_id")
    .notNull()
    .references(() => customers.id, { onDelete: "cascade" }),
  userId: integer("user_id").references(() => users.id),
  token: text("token").notNull().unique(),
  status: text("status").notNull().default("draft"), // draft | sent | viewed | accepted | declined | expired
  title: text("title").notNull().default("Home Comfort & Energy Savings Proposal"),
  currentSystem: jsonb("current_system"),
  options: jsonb("options").notNull().default([]),
  rebates: jsonb("rebates").notNull().default([]),
  financing: jsonb("financing"),
  savings: jsonb("savings"),
  expiresAt: timestamp("expires_at"),
  sentAt: timestamp("sent_at"),
  acceptedOption: integer("accepted_option"),
  acceptedAt: timestamp("accepted_at"),
  signatureName: text("signature_name"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const proposalViews = pgTable("proposal_views", {
  id: serial("id").primaryKey(),
  proposalId: integer("proposal_id")
    .notNull()
    .references(() => proposals.id, { onDelete: "cascade" }),
  viewedAt: timestamp("viewed_at").notNull().defaultNow(),
  ip: text("ip"),
});

export const activityLog = pgTable("activity_log", {
  id: serial("id").primaryKey(),
  customerId: integer("customer_id")
    .notNull()
    .references(() => customers.id, { onDelete: "cascade" }),
  type: text("type").notNull(),
  meta: jsonb("meta"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type User = typeof users.$inferSelect;
export type Settings = typeof settings.$inferSelect;
export type Customer = typeof customers.$inferSelect;
export type Note = typeof notes.$inferSelect;
export type Equipment = typeof equipment.$inferSelect;
export type Proposal = typeof proposals.$inferSelect;
export type ProposalView = typeof proposalViews.$inferSelect;
