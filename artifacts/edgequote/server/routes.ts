import { Router } from "express";
import { and, desc, eq, ilike, or, sql } from "drizzle-orm";
import { randomBytes } from "node:crypto";
import { z } from "zod";
import { db } from "./db.ts";
import {
  users,
  settings,
  customers,
  notes,
  equipment,
  proposals,
  proposalViews,
  activityLog,
} from "../shared/schema.ts";
import { hashPassword, verifyPassword, requireAuth } from "./auth.ts";
import type { PublicProposal } from "../shared/types.ts";

export const api = Router();

function parseId(raw: string | string[]): number | null {
  const id = Number(Array.isArray(raw) ? raw[0] : raw);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

api.post("/auth/login", async (req, res) => {
  const parsed = credentialsSchema.safeParse(req.body);
  if (!parsed.success) return void res.status(400).json({ error: "Invalid email or password" });
  const [user] = await db.select().from(users).where(eq(users.email, parsed.data.email.toLowerCase()));
  if (!user || !(await verifyPassword(parsed.data.password, user.passwordHash))) {
    return void res.status(401).json({ error: "Invalid email or password" });
  }
  req.session.userId = user.id;
  res.json({ id: user.id, name: user.name, email: user.email, role: user.role });
});

api.post("/auth/logout", (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

api.get("/auth/me", async (req, res) => {
  if (!req.session.userId) return void res.status(401).json({ error: "Not authenticated" });
  const [user] = await db.select().from(users).where(eq(users.id, req.session.userId));
  if (!user) return void res.status(401).json({ error: "Not authenticated" });
  res.json({ id: user.id, name: user.name, email: user.email, role: user.role });
});

// First-run setup: allow registering only while no users exist.
api.post("/auth/register", async (req, res) => {
  const parsed = credentialsSchema.extend({ name: z.string().min(1) }).safeParse(req.body);
  if (!parsed.success) return void res.status(400).json({ error: "Name, email, and a 6+ char password are required" });
  const [{ count }] = await db.select({ count: sql<number>`count(*)::int` }).from(users);
  if (count > 0) return void res.status(403).json({ error: "Registration is closed. Ask an admin to add you." });
  const [user] = await db
    .insert(users)
    .values({
      name: parsed.data.name,
      email: parsed.data.email.toLowerCase(),
      passwordHash: await hashPassword(parsed.data.password),
      role: "owner",
    })
    .returning();
  req.session.userId = user.id;
  res.json({ id: user.id, name: user.name, email: user.email, role: user.role });
});

// ---------------------------------------------------------------------------
// Settings (branding)
// ---------------------------------------------------------------------------

async function getSettingsRow() {
  const [row] = await db.select().from(settings).limit(1);
  if (row) return row;
  const [created] = await db.insert(settings).values({}).returning();
  return created;
}

api.get("/settings", requireAuth, async (_req, res) => {
  res.json(await getSettingsRow());
});

const settingsSchema = z.object({
  companyName: z.string().min(1),
  logoUrl: z.string().nullable().optional(),
  primaryColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  phone: z.string().nullable().optional(),
  email: z.string().nullable().optional(),
  address: z.string().nullable().optional(),
  licenseNo: z.string().nullable().optional(),
  disclaimerText: z.string().min(1),
});

api.put("/settings", requireAuth, async (req, res) => {
  const parsed = settingsSchema.safeParse(req.body);
  if (!parsed.success) return void res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Invalid settings" });
  const current = await getSettingsRow();
  const [updated] = await db.update(settings).set(parsed.data).where(eq(settings.id, current.id)).returning();
  res.json(updated);
});

// ---------------------------------------------------------------------------
// Customers + notes
// ---------------------------------------------------------------------------

const customerSchema = z.object({
  name: z.string().min(1),
  email: z.string().nullable().optional(),
  phone: z.string().nullable().optional(),
  address: z.string().nullable().optional(),
  city: z.string().nullable().optional(),
  propertyType: z.string().nullable().optional(),
  sqft: z.number().int().positive().nullable().optional(),
  source: z.string().nullable().optional(),
  stage: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

api.get("/customers", requireAuth, async (req, res) => {
  const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
  const stage = typeof req.query.stage === "string" ? req.query.stage : "";
  const conditions = [];
  if (q) {
    conditions.push(
      or(ilike(customers.name, `%${q}%`), ilike(customers.address, `%${q}%`), ilike(customers.phone, `%${q}%`)),
    );
  }
  if (stage) conditions.push(eq(customers.stage, stage));
  const rows = await db
    .select()
    .from(customers)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(customers.createdAt));
  res.json(rows);
});

api.post("/customers", requireAuth, async (req, res) => {
  const parsed = customerSchema.safeParse(req.body);
  if (!parsed.success) return void res.status(400).json({ error: "Customer name is required" });
  const [row] = await db.insert(customers).values(parsed.data).returning();
  res.status(201).json(row);
});

api.get("/customers/:id", requireAuth, async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return void res.status(400).json({ error: "Bad id" });
  const [customer] = await db.select().from(customers).where(eq(customers.id, id));
  if (!customer) return void res.status(404).json({ error: "Customer not found" });
  const customerNotes = await db
    .select({ id: notes.id, body: notes.body, createdAt: notes.createdAt, author: users.name })
    .from(notes)
    .leftJoin(users, eq(notes.userId, users.id))
    .where(eq(notes.customerId, id))
    .orderBy(desc(notes.createdAt));
  const customerProposals = await db
    .select({
      id: proposals.id,
      token: proposals.token,
      status: proposals.status,
      title: proposals.title,
      createdAt: proposals.createdAt,
      sentAt: proposals.sentAt,
      viewCount: sql<number>`(select count(*)::int from ${proposalViews} where ${proposalViews.proposalId} = ${proposals.id})`,
      lastViewedAt: sql<string | null>`(select max(${proposalViews.viewedAt}) from ${proposalViews} where ${proposalViews.proposalId} = ${proposals.id})`,
    })
    .from(proposals)
    .where(eq(proposals.customerId, id))
    .orderBy(desc(proposals.createdAt));
  const activity = await db
    .select()
    .from(activityLog)
    .where(eq(activityLog.customerId, id))
    .orderBy(desc(activityLog.createdAt))
    .limit(30);
  res.json({ ...customer, notes: customerNotes, proposals: customerProposals, activity });
});

api.put("/customers/:id", requireAuth, async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return void res.status(400).json({ error: "Bad id" });
  const parsed = customerSchema.partial().safeParse(req.body);
  if (!parsed.success) return void res.status(400).json({ error: "Invalid customer data" });
  const [row] = await db.update(customers).set(parsed.data).where(eq(customers.id, id)).returning();
  if (!row) return void res.status(404).json({ error: "Customer not found" });
  res.json(row);
});

api.delete("/customers/:id", requireAuth, async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return void res.status(400).json({ error: "Bad id" });
  await db.delete(customers).where(eq(customers.id, id));
  res.json({ ok: true });
});

api.post("/customers/:id/notes", requireAuth, async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return void res.status(400).json({ error: "Bad id" });
  const body = typeof req.body?.body === "string" ? req.body.body.trim() : "";
  if (!body) return void res.status(400).json({ error: "Note body is required" });
  const [row] = await db.insert(notes).values({ customerId: id, userId: req.session.userId, body }).returning();
  res.status(201).json(row);
});

api.delete("/notes/:id", requireAuth, async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return void res.status(400).json({ error: "Bad id" });
  await db.delete(notes).where(eq(notes.id, id));
  res.json({ ok: true });
});

// ---------------------------------------------------------------------------
// Equipment catalog
// ---------------------------------------------------------------------------

const equipmentSchema = z.object({
  category: z.string().min(1),
  brand: z.string().min(1),
  model: z.string().min(1),
  seer2: z.number().positive().nullable().optional(),
  afue: z.number().positive().nullable().optional(),
  btu: z.number().int().positive().nullable().optional(),
  tonnage: z.number().positive().nullable().optional(),
  price: z.number().nonnegative(),
  warrantyYears: z.number().int().nonnegative().nullable().optional(),
  imageUrl: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
});

api.get("/equipment", requireAuth, async (_req, res) => {
  res.json(await db.select().from(equipment).orderBy(equipment.category, equipment.price));
});

api.post("/equipment", requireAuth, async (req, res) => {
  const parsed = equipmentSchema.safeParse(req.body);
  if (!parsed.success) return void res.status(400).json({ error: "Category, brand, model, and price are required" });
  const [row] = await db.insert(equipment).values(parsed.data).returning();
  res.status(201).json(row);
});

api.put("/equipment/:id", requireAuth, async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return void res.status(400).json({ error: "Bad id" });
  const parsed = equipmentSchema.partial().safeParse(req.body);
  if (!parsed.success) return void res.status(400).json({ error: "Invalid equipment data" });
  const [row] = await db.update(equipment).set(parsed.data).where(eq(equipment.id, id)).returning();
  if (!row) return void res.status(404).json({ error: "Equipment not found" });
  res.json(row);
});

api.delete("/equipment/:id", requireAuth, async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return void res.status(400).json({ error: "Bad id" });
  await db.delete(equipment).where(eq(equipment.id, id));
  res.json({ ok: true });
});

// ---------------------------------------------------------------------------
// Proposals
// ---------------------------------------------------------------------------

const proposalPayloadSchema = z.object({
  customerId: z.number().int().positive(),
  title: z.string().min(1),
  currentSystem: z.any(),
  options: z.array(z.any()).max(3),
  rebates: z.array(z.any()),
  financing: z.any().nullable(),
  savings: z.any().nullable(),
  expiresAt: z.string().nullable().optional(),
});

api.get("/proposals", requireAuth, async (_req, res) => {
  const rows = await db
    .select({
      id: proposals.id,
      token: proposals.token,
      status: proposals.status,
      title: proposals.title,
      customerId: proposals.customerId,
      customerName: customers.name,
      createdAt: proposals.createdAt,
      sentAt: proposals.sentAt,
      acceptedAt: proposals.acceptedAt,
      expiresAt: proposals.expiresAt,
      options: proposals.options,
      viewCount: sql<number>`(select count(*)::int from ${proposalViews} where ${proposalViews.proposalId} = ${proposals.id})`,
      lastViewedAt: sql<string | null>`(select max(${proposalViews.viewedAt}) from ${proposalViews} where ${proposalViews.proposalId} = ${proposals.id})`,
    })
    .from(proposals)
    .innerJoin(customers, eq(proposals.customerId, customers.id))
    .orderBy(desc(proposals.createdAt));
  res.json(rows);
});

api.post("/proposals", requireAuth, async (req, res) => {
  const parsed = proposalPayloadSchema.safeParse(req.body);
  if (!parsed.success) return void res.status(400).json({ error: "Invalid proposal data" });
  const { expiresAt, ...data } = parsed.data;
  const [row] = await db
    .insert(proposals)
    .values({
      ...data,
      userId: req.session.userId,
      token: randomBytes(16).toString("base64url"),
      expiresAt: expiresAt ? new Date(expiresAt) : null,
    })
    .returning();
  res.status(201).json(row);
});

api.get("/proposals/:id", requireAuth, async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return void res.status(400).json({ error: "Bad id" });
  const [row] = await db.select().from(proposals).where(eq(proposals.id, id));
  if (!row) return void res.status(404).json({ error: "Proposal not found" });
  res.json(row);
});

api.put("/proposals/:id", requireAuth, async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return void res.status(400).json({ error: "Bad id" });
  const parsed = proposalPayloadSchema.partial().safeParse(req.body);
  if (!parsed.success) return void res.status(400).json({ error: "Invalid proposal data" });
  const { expiresAt, ...data } = parsed.data;
  const [row] = await db
    .update(proposals)
    .set({ ...data, ...(expiresAt !== undefined ? { expiresAt: expiresAt ? new Date(expiresAt) : null } : {}) })
    .where(eq(proposals.id, id))
    .returning();
  if (!row) return void res.status(404).json({ error: "Proposal not found" });
  res.json(row);
});

api.post("/proposals/:id/send", requireAuth, async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return void res.status(400).json({ error: "Bad id" });
  const [row] = await db
    .update(proposals)
    .set({ status: "sent", sentAt: new Date() })
    .where(eq(proposals.id, id))
    .returning();
  if (!row) return void res.status(404).json({ error: "Proposal not found" });
  await db.insert(activityLog).values({
    customerId: row.customerId,
    type: "proposal_sent",
    meta: { proposalId: row.id, title: row.title },
  });
  res.json(row);
});

api.delete("/proposals/:id", requireAuth, async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return void res.status(400).json({ error: "Bad id" });
  await db.delete(proposals).where(eq(proposals.id, id));
  res.json({ ok: true });
});

// ---------------------------------------------------------------------------
// Dashboard
// ---------------------------------------------------------------------------

api.get("/dashboard", requireAuth, async (_req, res) => {
  const [counts] = await db.select({
    customers: sql<number>`(select count(*)::int from ${customers})`,
    proposalsSent: sql<number>`(select count(*)::int from ${proposals} where status in ('sent','viewed'))`,
    proposalsAccepted: sql<number>`(select count(*)::int from ${proposals} where status = 'accepted')`,
    proposalsDraft: sql<number>`(select count(*)::int from ${proposals} where status = 'draft')`,
  }).from(sql`(select 1) as t`);
  const recentViews = await db
    .select({
      proposalId: proposalViews.proposalId,
      viewedAt: proposalViews.viewedAt,
      title: proposals.title,
      customerName: customers.name,
      token: proposals.token,
    })
    .from(proposalViews)
    .innerJoin(proposals, eq(proposalViews.proposalId, proposals.id))
    .innerJoin(customers, eq(proposals.customerId, customers.id))
    .orderBy(desc(proposalViews.viewedAt))
    .limit(8);
  res.json({ counts, recentViews });
});

// ---------------------------------------------------------------------------
// Public proposal (token access, no auth)
// ---------------------------------------------------------------------------

async function loadPublicProposal(token: string): Promise<PublicProposal | null> {
  const [row] = await db.select().from(proposals).where(eq(proposals.token, token));
  if (!row) return null;
  const [customer] = await db.select().from(customers).where(eq(customers.id, row.customerId));
  const company = await getSettingsRow();
  let preparedBy: string | null = null;
  if (row.userId) {
    const [rep] = await db.select().from(users).where(eq(users.id, row.userId));
    preparedBy = rep?.name ?? null;
  }
  return {
    id: row.id,
    token: row.token,
    status: row.status,
    title: row.title,
    currentSystem: row.currentSystem as PublicProposal["currentSystem"],
    options: (row.options ?? []) as PublicProposal["options"],
    rebates: (row.rebates ?? []) as PublicProposal["rebates"],
    financing: row.financing as PublicProposal["financing"],
    savings: row.savings as PublicProposal["savings"],
    expiresAt: row.expiresAt?.toISOString() ?? null,
    sentAt: row.sentAt?.toISOString() ?? null,
    acceptedOption: row.acceptedOption,
    acceptedAt: row.acceptedAt?.toISOString() ?? null,
    signatureName: row.signatureName,
    createdAt: row.createdAt.toISOString(),
    customer: {
      name: customer?.name ?? "",
      address: customer?.address ?? null,
      city: customer?.city ?? null,
    },
    preparedBy,
    company: {
      companyName: company.companyName,
      logoUrl: company.logoUrl,
      primaryColor: company.primaryColor,
      phone: company.phone,
      email: company.email,
      address: company.address,
      licenseNo: company.licenseNo,
      disclaimerText: company.disclaimerText,
    },
  };
}

api.get("/public/proposals/:token", async (req, res) => {
  const data = await loadPublicProposal(req.params.token);
  if (!data || data.status === "draft") return void res.status(404).json({ error: "Proposal not found" });

  // Track the view and flip sent → viewed. Skip tracking for the logged-in rep.
  if (!req.session.userId) {
    await db.insert(proposalViews).values({ proposalId: data.id, ip: req.ip ?? null });
    if (data.status === "sent") {
      await db.update(proposals).set({ status: "viewed" }).where(eq(proposals.id, data.id));
      data.status = "viewed";
    }
    const [row] = await db.select({ customerId: proposals.customerId }).from(proposals).where(eq(proposals.id, data.id));
    if (row) {
      await db.insert(activityLog).values({
        customerId: row.customerId,
        type: "proposal_viewed",
        meta: { proposalId: data.id },
      });
    }
  }

  // Expiry check
  if (data.expiresAt && new Date(data.expiresAt) < new Date() && data.status !== "accepted") {
    await db.update(proposals).set({ status: "expired" }).where(eq(proposals.id, data.id));
    data.status = "expired";
  }

  res.json(data);
});

api.post("/public/proposals/:token/accept", async (req, res) => {
  const schema = z.object({
    optionIndex: z.number().int().min(0).max(2),
    signatureName: z.string().min(2).max(120),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return void res.status(400).json({ error: "Please select an option and type your full name" });
  const [row] = await db.select().from(proposals).where(eq(proposals.token, req.params.token));
  if (!row || row.status === "draft") return void res.status(404).json({ error: "Proposal not found" });
  if (row.status === "accepted") return void res.status(409).json({ error: "This proposal has already been accepted" });
  if (row.status === "expired" || (row.expiresAt && row.expiresAt < new Date())) {
    return void res.status(410).json({ error: "This proposal has expired. Please contact us for an updated quote." });
  }
  const optionCount = Array.isArray(row.options) ? (row.options as unknown[]).length : 0;
  if (parsed.data.optionIndex >= optionCount) return void res.status(400).json({ error: "Invalid option" });
  const [updated] = await db
    .update(proposals)
    .set({
      status: "accepted",
      acceptedOption: parsed.data.optionIndex,
      acceptedAt: new Date(),
      signatureName: parsed.data.signatureName,
    })
    .where(eq(proposals.id, row.id))
    .returning();
  await db.insert(activityLog).values({
    customerId: row.customerId,
    type: "proposal_accepted",
    meta: { proposalId: row.id, optionIndex: parsed.data.optionIndex, signatureName: parsed.data.signatureName },
  });
  await db
    .update(customers)
    .set({ stage: "won" })
    .where(eq(customers.id, row.customerId));
  res.json({ ok: true, acceptedAt: updated.acceptedAt });
});
