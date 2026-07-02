import { sql } from "drizzle-orm";
import { db, pool } from "./db.ts";
import { users, settings, customers, notes, equipment, proposals, proposalViews } from "../shared/schema.ts";
import { hashPassword } from "./auth.ts";
import { computeOptionSavings, type CurrentSystem, type SavingsMeta, type ProposalOption } from "../shared/types.ts";

async function seed() {
  const [{ count }] = await db.select({ count: sql<number>`count(*)::int` }).from(users);
  if (count > 0) {
    console.log("Database already seeded, skipping.");
    return;
  }

  const [rep] = await db
    .insert(users)
    .values({
      name: "Danny Malik",
      email: "demo@edgequote.app",
      passwordHash: await hashPassword("demo1234"),
      role: "owner",
    })
    .returning();

  await db.insert(settings).values({
    companyName: "Summit Heating & Cooling",
    primaryColor: "#f97316",
    phone: "(613) 555-0142",
    email: "hello@summithvac.ca",
    address: "48 Colonnade Rd, Ottawa, ON",
    licenseNo: "TSSA #7841122",
  });

  const [sarah, mike, priya] = await db
    .insert(customers)
    .values([
      {
        name: "Sarah Thompson",
        email: "sarah.thompson@example.com",
        phone: "(613) 555-0198",
        address: "215 Maplewood Ave",
        city: "Ottawa",
        propertyType: "Detached 2-storey",
        sqft: 2400,
        source: "referral",
        stage: "proposal_sent",
        tags: ["high-bills", "gas"],
      },
      {
        name: "Mike Rousseau",
        email: "mike.rousseau@example.com",
        phone: "(613) 555-0173",
        address: "9 Birchwood Cres",
        city: "Kanata",
        propertyType: "Bungalow",
        sqft: 1650,
        source: "ad",
        stage: "site_visit_booked",
        tags: ["no-ac"],
      },
      {
        name: "Priya Nair",
        email: "priya.nair@example.com",
        phone: "(613) 555-0121",
        address: "1120 Riverside Dr, Unit 44",
        city: "Ottawa",
        propertyType: "Townhouse",
        sqft: 1400,
        source: "door-knock",
        stage: "new_lead",
        tags: ["furnace-dying"],
      },
    ])
    .returning();

  await db.insert(notes).values([
    { customerId: sarah.id, userId: rep.id, body: "Furnace is 18 yrs old, bills ~$310/mo in winter. Very interested in heat pump rebates. #hot-lead" },
    { customerId: mike.id, userId: rep.id, body: "Wants AC before summer. Site visit booked for Thursday 10am." },
    { customerId: priya.id, userId: rep.id, body: "Furnace red-tagged by Enbridge. Needs quote ASAP. #callback" },
  ]);

  const catalog = await db
    .insert(equipment)
    .values([
      {
        category: "furnace",
        brand: "Lennox",
        model: "ML196E",
        afue: 96,
        btu: 66000,
        price: 5400,
        warrantyYears: 10,
        description: "96% AFUE single-stage gas furnace. Quiet, reliable workhorse.",
      },
      {
        category: "furnace",
        brand: "Carrier",
        model: "59TP6 Performance",
        afue: 96.5,
        btu: 80000,
        price: 6800,
        warrantyYears: 10,
        description: "Two-stage variable-speed gas furnace for even, quiet heat.",
      },
      {
        category: "ac",
        brand: "Goodman",
        model: "GLXS4B",
        seer2: 14.3,
        tonnage: 2.5,
        price: 4300,
        warrantyYears: 10,
        description: "Dependable entry-level central AC with solid warranty coverage.",
      },
      {
        category: "ac",
        brand: "Lennox",
        model: "EL18XCV",
        seer2: 17.8,
        tonnage: 3,
        price: 7200,
        warrantyYears: 10,
        description: "Variable-capacity high-efficiency AC. Extremely quiet at 59 dB.",
      },
      {
        category: "heat_pump",
        brand: "Mitsubishi",
        model: "Zuba Central",
        seer2: 16.5,
        tonnage: 3,
        price: 13500,
        warrantyYears: 12,
        description: "Cold-climate ducted heat pump rated to -30°C. Heats and cools.",
      },
      {
        category: "heat_pump",
        brand: "Daikin",
        model: "Fit DZ17VSA",
        seer2: 17.5,
        tonnage: 2.5,
        price: 11200,
        warrantyYears: 12,
        description: "Slim side-discharge inverter heat pump, ideal for tight lots.",
      },
    ])
    .returning();

  // Sample sent proposal for Sarah: furnace + AC replacement.
  const currentSystem: CurrentSystem = {
    equipmentType: "furnace",
    age: 18,
    fuelType: "gas",
    seer: 10,
    afue: 80,
    monthlyEnergyCost: 285,
    heatingShare: 0.65,
  };
  const meta: SavingsMeta = { horizonYears: 12, copMultiplier: 2.5 };

  const furnace = catalog.find((e) => e.model === "ML196E")!;
  const ac = catalog.find((e) => e.model === "EL18XCV")!;
  const zuba = catalog.find((e) => e.model === "Zuba Central")!;

  const mkOption = (label: string, eq: typeof furnace, extras: Partial<ProposalOption> = {}): ProposalOption => {
    const base: ProposalOption = {
      label,
      equipmentId: eq.id,
      category: eq.category,
      brand: eq.brand,
      model: eq.model,
      seer2: eq.seer2,
      afue: eq.afue,
      btu: eq.btu,
      tonnage: eq.tonnage,
      price: eq.price,
      warrantyYears: eq.warrantyYears,
      imageUrl: eq.imageUrl,
      description: eq.description,
      scopeOfWork: [
        "Removal and eco-disposal of existing equipment",
        "Supply and install of new system with new pad/venting",
        "New smart thermostat included and configured",
        "Permits, inspection, and TSSA-licensed installation",
        "Full system commissioning and homeowner walkthrough",
      ],
      savings: { annualSavings: 0, monthlyCostBefore: 0, monthlyCostAfter: 0, paybackYears: null, horizonYears: meta.horizonYears },
      ...extras,
    };
    base.savings = computeOptionSavings(currentSystem, base, meta);
    return base;
  };

  const goodOpt = mkOption("Good", furnace, {
    description: "High-efficiency 96% AFUE furnace replacement. " + (furnace.description ?? ""),
  });
  const betterOpt = mkOption("Better", ac, {
    afue: 96,
    price: furnace.price + ac.price - 700,
    description: "96% furnace + 17.8 SEER2 variable AC combo. Whole-home comfort year-round.",
  });
  const bestOpt = mkOption("Best", zuba, {
    description: "Cold-climate heat pump: heats to -30°C, cools all summer, and qualifies for the largest rebates.",
  });

  const rebates = [
    { name: "Canada Greener Homes Grant", amount: 2000, note: "Heat pump pathway" },
    { name: "Enbridge HER+ Rebate", amount: 1500, note: "High-efficiency equipment" },
    { name: "Manufacturer spring promo", amount: 500 },
  ];

  const totalRebates = rebates.reduce((s, r) => s + r.amount, 0);
  for (const opt of [goodOpt, betterOpt, bestOpt]) {
    const net = Math.max(0, opt.price - totalRebates);
    opt.savings.paybackYears = opt.savings.annualSavings > 0 ? Math.round((net / opt.savings.annualSavings) * 10) / 10 : null;
  }

  const [proposal] = await db
    .insert(proposals)
    .values({
      customerId: sarah.id,
      userId: rep.id,
      token: "demo-sarah-proposal",
      status: "sent",
      title: "Home Comfort & Energy Savings Proposal",
      currentSystem,
      options: [goodOpt, betterOpt, bestOpt],
      rebates,
      financing: { enabled: true, ratePct: 7.99, termMonths: 120 },
      savings: meta,
      sentAt: new Date(Date.now() - 2 * 24 * 3600 * 1000),
      expiresAt: new Date(Date.now() + 28 * 24 * 3600 * 1000),
    })
    .returning();

  await db.insert(proposalViews).values([
    { proposalId: proposal.id, viewedAt: new Date(Date.now() - 36 * 3600 * 1000), ip: "203.0.113.7" },
    { proposalId: proposal.id, viewedAt: new Date(Date.now() - 5 * 3600 * 1000), ip: "203.0.113.7" },
  ]);

  console.log("Seeded: 1 rep (demo@edgequote.app / demo1234), 3 customers, 6 equipment items, 1 sent proposal.");
  console.log(`Public proposal: /p/${proposal.token}`);
}

seed()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
