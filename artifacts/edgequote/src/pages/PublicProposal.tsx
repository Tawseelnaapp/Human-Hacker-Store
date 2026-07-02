import { useEffect, useMemo, useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  LabelList,
  Cell,
} from "recharts";
import { Check, ChevronDown, Flame, Leaf, PiggyBank, ShieldCheck, Snowflake, Zap, CalendarClock } from "lucide-react";
import { apiPost, queryClient } from "@/lib/api";
import { fmtMoney, fmtDate, categoryLabel, cn } from "@/lib/utils";
import { monthlyPayment, type PublicProposal as PP } from "@shared/types";

// Chart palette — validated for the dark surface (#0f172a) with the dataviz checks.
const CHART = {
  surface: "#0f172a",
  grid: "#1e293b",
  tick: "#94a3b8",
  today: "#3b82f6",
  proposed: "#ea580c",
  savings: "#059669",
};

const rise = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

function Section({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.section {...rise} className={cn("mx-auto w-full max-w-5xl px-5 py-12 sm:py-16", className)}>
      {children}
    </motion.section>
  );
}

function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm shadow-xl">
      <div className="text-slate-400">{label}</div>
      <div className="font-bold text-white">{fmtMoney(payload[0].value)}</div>
    </div>
  );
}

export default function PublicProposal({ token }: { token: string }) {
  const key = `/api/public/proposals/${token}`;
  const { data, isLoading, error } = useQuery<PP>({ queryKey: [key], staleTime: Infinity });
  const [selected, setSelected] = useState(0);
  const [signature, setSignature] = useState("");

  useEffect(() => {
    if (data) {
      document.title = `${data.title} — ${data.company.companyName}`;
      if (data.acceptedOption != null) setSelected(data.acceptedOption);
      else if (data.options.length > 1) setSelected(Math.min(1, data.options.length - 1)); // default to "Better"
    }
  }, [data]);

  const accept = useMutation({
    mutationFn: () => apiPost(`${key}/accept`, { optionIndex: selected, signatureName: signature.trim() }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [key] }),
  });

  const option = data?.options[selected];
  const totalRebates = useMemo(() => (data?.rebates ?? []).reduce((s, r) => s + (r.amount || 0), 0), [data]);

  const cumulative = useMemo(() => {
    if (!option) return [];
    const horizon = option.savings.horizonYears || 12;
    return Array.from({ length: horizon + 1 }, (_, y) => ({ year: y, saved: option.savings.annualSavings * y }));
  }, [option]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-orange-500" />
      </div>
    );
  }

  if (error || !data || !option) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-center">
        <h1 className="text-2xl font-bold text-white">Proposal not found</h1>
        <p className="mt-2 text-slate-400">This link may have expired. Please contact your comfort advisor.</p>
      </div>
    );
  }

  const accent = data.company.primaryColor || "#f97316";
  const accepted = data.status === "accepted";
  const expired = data.status === "expired";
  const barData = [
    { name: "Today", cost: option.savings.monthlyCostBefore, fill: CHART.today },
    { name: "With new system", cost: option.savings.monthlyCostAfter, fill: CHART.proposed },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white antialiased">
      {/* Status banners */}
      {accepted && (
        <div className="bg-emerald-600 px-4 py-2.5 text-center text-sm font-semibold">
          ✓ Accepted by {data.signatureName} on {fmtDate(data.acceptedAt)} — we'll be in touch shortly to schedule your installation.
        </div>
      )}
      {expired && (
        <div className="bg-amber-500 px-4 py-2.5 text-center text-sm font-semibold text-slate-900">
          This proposal has expired. Contact us for an updated quote.
        </div>
      )}
      {!accepted && !expired && data.expiresAt && (
        <div className="bg-slate-900 px-4 py-2 text-center text-xs font-medium text-slate-400">
          <CalendarClock className="mr-1.5 inline h-3.5 w-3.5" />
          Pricing valid until {fmtDate(data.expiresAt)}
        </div>
      )}

      {/* Hero */}
      <header className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{ background: `radial-gradient(60% 50% at 50% 0%, ${accent}55 0%, transparent 70%)` }}
        />
        <div className="relative mx-auto max-w-5xl px-5 pb-20 pt-14 text-center sm:pb-28 sm:pt-20">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="mb-10 flex items-center justify-center gap-3">
              {data.company.logoUrl ? (
                <img src={data.company.logoUrl} alt={data.company.companyName} className="h-10" />
              ) : (
                <>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: accent }}>
                    <Zap className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-lg font-extrabold tracking-tight">{data.company.companyName}</span>
                </>
              )}
            </div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
              Prepared exclusively for
            </p>
            <h1 className="mt-2 text-3xl font-extrabold sm:text-5xl">{data.customer.name}</h1>
            {(data.customer.address || data.customer.city) && (
              <p className="mt-2 text-slate-400">{[data.customer.address, data.customer.city].filter(Boolean).join(", ")}</p>
            )}
            <div className="mt-10 sm:mt-14">
              <p className="text-lg text-slate-300">Your home could save an estimated</p>
              <div className="mt-1 text-6xl font-black tracking-tight sm:text-8xl" style={{ color: accent }}>
                {fmtMoney(option.savings.annualSavings)}
              </div>
              <p className="mt-1 text-lg text-slate-300">
                per year in energy costs<span className="align-super text-xs text-slate-500">*</span>
              </p>
            </div>
            {data.preparedBy && (
              <p className="mt-10 text-sm text-slate-500">
                Prepared by {data.preparedBy} · {fmtDate(data.sentAt ?? data.createdAt)}
              </p>
            )}
          </motion.div>
        </div>
        <div className="pb-8 text-center">
          <ChevronDown className="mx-auto h-6 w-6 animate-bounce text-slate-600" />
        </div>
      </header>

      {/* Option toggle */}
      {data.options.length > 1 && (
        <div className="sticky top-0 z-30 border-y border-slate-800 bg-slate-950/90 backdrop-blur">
          <div className="mx-auto flex max-w-5xl justify-center gap-2 px-5 py-3">
            {data.options.map((o, i) => (
              <button
                key={i}
                onClick={() => setSelected(i)}
                className={cn(
                  "rounded-full px-5 py-2 text-sm font-bold transition-all",
                  selected === i ? "text-white shadow-lg" : "text-slate-400 hover:text-white",
                )}
                style={selected === i ? { backgroundColor: accent } : undefined}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Current vs proposed */}
      <Section>
        <h2 className="mb-8 text-center text-2xl font-extrabold sm:text-3xl">Your system, upgraded</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-500">Your current system</p>
            <h3 className="text-xl font-bold capitalize text-slate-200">
              {data.currentSystem ? categoryLabel(data.currentSystem.equipmentType) : "Existing system"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              {data.currentSystem?.age != null && <li>≈ {data.currentSystem.age} years old</li>}
              {data.currentSystem?.fuelType && <li className="capitalize">{data.currentSystem.fuelType} fuel</li>}
              {data.currentSystem?.afue && <li>{data.currentSystem.afue}% AFUE heating efficiency</li>}
              {data.currentSystem?.seer && <li>{data.currentSystem.seer} SEER cooling efficiency</li>}
              <li className="font-semibold text-slate-300">
                ≈ {fmtMoney(option.savings.monthlyCostBefore)}/month in energy costs
              </li>
            </ul>
          </div>
          <div className="relative rounded-2xl border p-6" style={{ borderColor: `${accent}66`, background: `linear-gradient(160deg, ${accent}14, transparent 55%)`, backgroundColor: "#0f172a" }}>
            <span
              className="absolute -top-3 left-6 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide text-white"
              style={{ backgroundColor: accent }}
            >
              Recommended — {option.label}
            </span>
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-500">Proposed system</p>
            <h3 className="text-xl font-bold text-white">
              {option.brand} {option.model}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li className="capitalize">{categoryLabel(option.category)}</li>
              {option.afue && (
                <li className="flex items-center gap-2">
                  <Flame className="h-4 w-4 text-orange-400" /> {option.afue}% AFUE heating efficiency
                </li>
              )}
              {option.seer2 && (
                <li className="flex items-center gap-2">
                  <Snowflake className="h-4 w-4 text-sky-400" /> {option.seer2} SEER2 cooling efficiency
                </li>
              )}
              {option.warrantyYears && (
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" /> {option.warrantyYears}-year warranty
                </li>
              )}
              <li className="font-semibold text-white">≈ {fmtMoney(option.savings.monthlyCostAfter)}/month in energy costs*</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Savings charts */}
      <Section>
        <h2 className="mb-2 text-center text-2xl font-extrabold sm:text-3xl">The numbers, visualized</h2>
        <p className="mb-10 text-center text-slate-400">Estimated from your current bills and the new system's efficiency*</p>

        <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { icon: PiggyBank, label: "Estimated annual savings", value: `${fmtMoney(option.savings.annualSavings)}` },
            {
              icon: Leaf,
              label: `Savings over ${option.savings.horizonYears} years`,
              value: fmtMoney(option.savings.annualSavings * option.savings.horizonYears),
            },
            {
              icon: CalendarClock,
              label: "Estimated payback",
              value: option.savings.paybackYears ? `~${option.savings.paybackYears} yrs` : "—",
            },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="rounded-2xl border border-slate-800 bg-slate-900 p-5 text-center">
              <Icon className="mx-auto mb-2 h-5 w-5" style={{ color: accent }} />
              <div className="text-3xl font-extrabold">{value}</div>
              <div className="mt-1 text-sm text-slate-400">{label}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 p-5" style={{ backgroundColor: CHART.surface }}>
            <h3 className="mb-1 font-bold">Monthly energy cost</h3>
            <p className="mb-4 text-sm text-slate-400">Today vs. with your new system</p>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={barData} margin={{ top: 24, right: 8, left: 8, bottom: 0 }} barCategoryGap="30%">
                <CartesianGrid stroke={CHART.grid} vertical={false} />
                <XAxis dataKey="name" tick={{ fill: CHART.tick, fontSize: 13 }} axisLine={{ stroke: CHART.grid }} tickLine={false} />
                <YAxis tick={{ fill: CHART.tick, fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} width={44} />
                <Tooltip content={<ChartTooltip />} cursor={{ fill: "#1e293b66" }} />
                <Bar dataKey="cost" radius={[4, 4, 0, 0]} maxBarSize={96} animationDuration={900}>
                  {barData.map((d) => (
                    <Cell key={d.name} fill={d.fill} />
                  ))}
                  <LabelList dataKey="cost" position="top" formatter={(v: number) => fmtMoney(v)} fill="#ffffff" fontSize={14} fontWeight={700} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-2xl border border-slate-800 p-5" style={{ backgroundColor: CHART.surface }}>
            <h3 className="mb-1 font-bold">Cumulative savings</h3>
            <p className="mb-4 text-sm text-slate-400">Over the next {option.savings.horizonYears} years</p>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={cumulative} margin={{ top: 12, right: 16, left: 8, bottom: 0 }}>
                <CartesianGrid stroke={CHART.grid} vertical={false} />
                <XAxis
                  dataKey="year"
                  tick={{ fill: CHART.tick, fontSize: 12 }}
                  axisLine={{ stroke: CHART.grid }}
                  tickLine={false}
                  tickFormatter={(v) => (v === 0 ? "Now" : `Yr ${v}`)}
                />
                <YAxis
                  tick={{ fill: CHART.tick, fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                  width={40}
                />
                <Tooltip content={<ChartTooltip />} cursor={{ stroke: CHART.grid }} />
                {option.savings.paybackYears && option.savings.paybackYears <= option.savings.horizonYears && (
                  <ReferenceLine
                    x={Math.round(option.savings.paybackYears)}
                    stroke={CHART.tick}
                    strokeDasharray="4 4"
                    label={{ value: "Break-even", fill: CHART.tick, fontSize: 12, position: "insideTopRight" }}
                  />
                )}
                <Line
                  type="monotone"
                  dataKey="saved"
                  stroke={CHART.savings}
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{ r: 5 }}
                  animationDuration={1200}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </Section>

      {/* Pricing options */}
      <Section>
        <h2 className="mb-8 text-center text-2xl font-extrabold sm:text-3xl">
          {data.options.length > 1 ? "Choose your comfort level" : "Your investment"}
        </h2>
        <div className={cn("grid gap-5", data.options.length > 1 && "lg:grid-cols-3")}>
          {data.options.map((o, i) => {
            const net = Math.max(0, o.price - totalRebates);
            const mo = data.financing?.enabled ? monthlyPayment(net, data.financing.ratePct, data.financing.termMonths) : null;
            const isSel = i === selected;
            return (
              <button
                key={i}
                onClick={() => setSelected(i)}
                className={cn(
                  "rounded-2xl border p-6 text-left transition-all",
                  isSel ? "scale-[1.02] bg-slate-900 shadow-2xl" : "border-slate-800 bg-slate-900/50 hover:bg-slate-900",
                )}
                style={isSel ? { borderColor: accent } : undefined}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span
                    className={cn("rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide", !isSel && "bg-slate-800 text-slate-300")}
                    style={isSel ? { backgroundColor: accent, color: "#fff" } : undefined}
                  >
                    {o.label}
                  </span>
                  {isSel && <Check className="h-5 w-5" style={{ color: accent }} />}
                </div>
                <h3 className="font-bold text-white">
                  {o.brand} {o.model}
                </h3>
                <p className="mt-1 text-sm text-slate-400">{o.description}</p>
                <div className="mt-5 text-3xl font-extrabold">{fmtMoney(o.price)}</div>
                {totalRebates > 0 && (
                  <div className="mt-1 text-sm font-semibold text-emerald-400">{fmtMoney(net)} after rebates</div>
                )}
                {mo != null && (
                  <div className="mt-1 text-sm text-slate-400">
                    or as low as <span className="font-bold text-white">{fmtMoney(mo)}/mo</span>
                  </div>
                )}
                <div className="mt-4 border-t border-slate-800 pt-3 text-sm text-slate-400">
                  Est. savings <span className="font-bold text-emerald-400">{fmtMoney(o.savings.annualSavings)}/yr</span>
                </div>
              </button>
            );
          })}
        </div>
      </Section>

      {/* Rebates */}
      {data.rebates.length > 0 && (
        <Section>
          <div className="rounded-2xl border border-emerald-800/50 bg-emerald-950/40 p-6 sm:p-8">
            <h2 className="text-xl font-extrabold sm:text-2xl">
              <Leaf className="mr-2 inline h-6 w-6 text-emerald-400" />
              {fmtMoney(totalRebates)} in rebates & incentives
            </h2>
            <ul className="mt-5 space-y-3">
              {data.rebates.map((r, i) => (
                <li key={i} className="flex items-center justify-between gap-4 border-b border-emerald-900/50 pb-3 text-sm last:border-0">
                  <div>
                    <span className="font-semibold text-white">{r.name}</span>
                    {r.note && <span className="ml-2 text-slate-400">{r.note}</span>}
                  </div>
                  <span className="shrink-0 font-bold text-emerald-400">{fmtMoney(r.amount)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-slate-500">Rebate eligibility depends on program rules at time of installation. We handle the paperwork.</p>
          </div>
        </Section>
      )}

      {/* Equipment showcase + scope */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="mb-4 text-xl font-extrabold sm:text-2xl">Your new {categoryLabel(option.category).toLowerCase()}</h2>
            {option.imageUrl && (
              <img src={option.imageUrl} alt={`${option.brand} ${option.model}`} className="mb-4 w-full rounded-2xl border border-slate-800" />
            )}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <h3 className="text-lg font-bold">
                {option.brand} {option.model}
              </h3>
              <p className="mt-1 text-sm text-slate-400">{option.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {option.seer2 && <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-sky-300">{option.seer2} SEER2</span>}
                {option.afue && <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-orange-300">{option.afue}% AFUE</span>}
                {option.tonnage && <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-300">{option.tonnage} ton</span>}
                {option.btu && <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-300">{(option.btu / 1000).toFixed(0)}k BTU</span>}
                {option.warrantyYears && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-900/60 px-3 py-1 text-xs font-semibold text-emerald-300">
                    <ShieldCheck className="h-3.5 w-3.5" /> {option.warrantyYears}-year warranty
                  </span>
                )}
              </div>
            </div>
          </div>
          <div>
            <h2 className="mb-4 text-xl font-extrabold sm:text-2xl">What's included</h2>
            <ul className="space-y-3">
              {option.scopeOfWork.map((item, i) => (
                <li key={i} className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900 p-4 text-sm text-slate-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accent }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Accept */}
      <Section className="pb-20">
        <div className="mx-auto max-w-xl rounded-3xl border border-slate-800 bg-slate-900 p-8 text-center">
          {accepted ? (
            <>
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600">
                <Check className="h-7 w-7 text-white" />
              </div>
              <h2 className="text-2xl font-extrabold">You're all set!</h2>
              <p className="mt-2 text-slate-400">
                {data.signatureName} accepted the <span className="font-semibold text-white">{data.options[data.acceptedOption ?? 0]?.label}</span>{" "}
                option on {fmtDate(data.acceptedAt)}. {data.company.companyName} will contact you to schedule installation.
              </p>
            </>
          ) : expired ? (
            <>
              <h2 className="text-2xl font-extrabold">This proposal has expired</h2>
              <p className="mt-2 text-slate-400">Call us at {data.company.phone ?? "our office"} for updated pricing.</p>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-extrabold">Ready to start saving?</h2>
              <p className="mt-2 text-sm text-slate-400">
                Accepting the <span className="font-semibold text-white">{option.label}</span> option — {option.brand} {option.model} for{" "}
                {fmtMoney(Math.max(0, option.price - totalRebates))}
                {totalRebates > 0 && " after rebates"}.
              </p>
              <input
                value={signature}
                onChange={(e) => setSignature(e.target.value)}
                placeholder="Type your full name as signature"
                className="mt-6 h-12 w-full rounded-xl border border-slate-700 bg-slate-800 px-4 text-center text-white placeholder:text-slate-500 focus:outline-none focus:ring-2"
                style={{ ["--tw-ring-color" as string]: accent }}
              />
              {accept.error && <p className="mt-2 text-sm text-red-400">{accept.error.message}</p>}
              <button
                onClick={() => accept.mutate()}
                disabled={accept.isPending || signature.trim().length < 2}
                className="mt-4 h-14 w-full rounded-xl text-lg font-bold text-white transition-transform hover:scale-[1.01] disabled:opacity-50"
                style={{ backgroundColor: accent }}
              >
                {accept.isPending ? "Submitting…" : `Accept ${option.label} option`}
              </button>
              <p className="mt-3 text-xs text-slate-500">
                By accepting, you authorize {data.company.companyName} to contact you to schedule the work. No payment is collected now.
              </p>
            </>
          )}
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 px-5 py-10">
        <div className="mx-auto max-w-5xl text-center text-sm text-slate-500">
          <p className="font-semibold text-slate-300">{data.company.companyName}</p>
          <p className="mt-1">
            {[data.company.phone, data.company.email, data.company.address].filter(Boolean).join(" · ")}
          </p>
          {data.company.licenseNo && <p className="mt-1">{data.company.licenseNo}</p>}
          <p className="mx-auto mt-6 max-w-2xl text-xs leading-relaxed text-slate-600">* {data.company.disclaimerText}</p>
        </div>
      </footer>
    </div>
  );
}
