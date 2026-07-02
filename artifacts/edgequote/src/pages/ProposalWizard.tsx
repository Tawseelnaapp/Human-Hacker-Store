import { useEffect, useMemo, useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, Check, Copy, Plus, Send, Trash2, User } from "lucide-react";
import { Button, Card, Input, Select, Field, Modal, Spinner, Textarea } from "@/components/ui";
import { CustomerForm } from "@/pages/Customers";
import { apiPost, apiPut, queryClient } from "@/lib/api";
import { EQUIPMENT_CATEGORIES, categoryLabel, cn, fmtMoney } from "@/lib/utils";
import type { Customer, Equipment, Proposal } from "@shared/schema";
import {
  computeOptionSavings,
  monthlyPayment,
  type CurrentSystem,
  type Financing,
  type ProposalOption,
  type Rebate,
  type SavingsMeta,
} from "@shared/types";

const STEPS = ["Customer", "Current system", "Proposed system", "Savings & rebates", "Review & send"];

const DEFAULT_SCOPE = [
  "Removal and eco-disposal of existing equipment",
  "Supply and install of new system",
  "New smart thermostat included and configured",
  "Permits, inspection, and licensed installation",
  "Full system commissioning and homeowner walkthrough",
];

const OPTION_LABELS = ["Good", "Better", "Best"];

type WizardState = {
  customerId: number | null;
  title: string;
  current: CurrentSystem;
  options: ProposalOption[];
  rebates: Rebate[];
  financing: Financing;
  meta: SavingsMeta;
  expiresInDays: number;
};

const initialState: WizardState = {
  customerId: null,
  title: "Home Comfort & Energy Savings Proposal",
  current: {
    equipmentType: "furnace",
    age: 15,
    fuelType: "gas",
    seer: 10,
    afue: 80,
    monthlyEnergyCost: 250,
    heatingShare: 0.6,
  },
  options: [],
  rebates: [],
  financing: { enabled: true, ratePct: 7.99, termMonths: 120 },
  meta: { horizonYears: 12, copMultiplier: 2.5 },
  expiresInDays: 30,
};

function recalc(state: WizardState): WizardState {
  const totalRebates = state.rebates.reduce((s, r) => s + (r.amount || 0), 0);
  const options = state.options.map((opt) => {
    const savings = computeOptionSavings(state.current, opt, state.meta);
    const net = Math.max(0, opt.price - totalRebates);
    savings.paybackYears = savings.annualSavings > 0 ? Math.round((net / savings.annualSavings) * 10) / 10 : null;
    return { ...opt, savings };
  });
  return { ...state, options };
}

export default function ProposalWizard({ editId }: { editId?: number }) {
  const [step, setStep] = useState(0);
  const [state, setState] = useState<WizardState>(initialState);
  const [showNewCustomer, setShowNewCustomer] = useState(false);
  const [savedProposal, setSavedProposal] = useState<Proposal | null>(null);
  const [copied, setCopied] = useState(false);

  const { data: customersList } = useQuery<Customer[]>({ queryKey: ["/api/customers"] });
  const { data: catalog } = useQuery<Equipment[]>({ queryKey: ["/api/equipment"] });
  const { data: existing, isLoading: loadingExisting } = useQuery<Proposal>({
    queryKey: [`/api/proposals/${editId}`],
    enabled: !!editId,
  });

  // Prefill customer from ?customerId=
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cid = params.get("customerId");
    if (cid) setState((s) => ({ ...s, customerId: Number(cid) }));
  }, []);

  // Load draft when editing
  useEffect(() => {
    if (!existing) return;
    setState({
      customerId: existing.customerId,
      title: existing.title,
      current: (existing.currentSystem as CurrentSystem) ?? initialState.current,
      options: (existing.options as ProposalOption[]) ?? [],
      rebates: (existing.rebates as Rebate[]) ?? [],
      financing: (existing.financing as Financing) ?? initialState.financing,
      meta: (existing.savings as SavingsMeta) ?? initialState.meta,
      expiresInDays: existing.expiresAt
        ? Math.max(1, Math.round((new Date(existing.expiresAt).getTime() - Date.now()) / 86400000))
        : 30,
    });
    setSavedProposal(existing);
  }, [existing]);

  const customer = customersList?.find((c) => c.id === state.customerId) ?? null;
  const computed = useMemo(() => recalc(state), [state]);

  const save = useMutation({
    mutationFn: async () => {
      const payload = {
        customerId: state.customerId!,
        title: state.title,
        currentSystem: state.current,
        options: computed.options,
        rebates: state.rebates,
        financing: state.financing,
        savings: state.meta,
        expiresAt: new Date(Date.now() + state.expiresInDays * 86400000).toISOString(),
      };
      const proposal = savedProposal
        ? await apiPut<Proposal>(`/api/proposals/${savedProposal.id}`, payload)
        : await apiPost<Proposal>("/api/proposals", payload);
      setSavedProposal(proposal);
      return proposal;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/proposals"] }),
  });

  const send = useMutation({
    mutationFn: async () => {
      const proposal = await save.mutateAsync();
      return apiPost<Proposal>(`/api/proposals/${proposal.id}/send`);
    },
    onSuccess: (p) => {
      setSavedProposal(p);
      queryClient.invalidateQueries({ queryKey: ["/api/proposals"] });
    },
  });

  if (editId && loadingExisting) return <Spinner />;

  const setCurrent = (patch: Partial<CurrentSystem>) => setState((s) => ({ ...s, current: { ...s.current, ...patch } }));

  const addOption = (eq: Equipment) => {
    if (state.options.length >= 3) return;
    const opt: ProposalOption = {
      label: OPTION_LABELS[state.options.length] ?? "Option",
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
      scopeOfWork: [...DEFAULT_SCOPE],
      savings: { annualSavings: 0, monthlyCostBefore: 0, monthlyCostAfter: 0, paybackYears: null, horizonYears: state.meta.horizonYears },
    };
    setState((s) => ({ ...s, options: [...s.options, opt] }));
  };

  const patchOption = (i: number, patch: Partial<ProposalOption>) =>
    setState((s) => ({ ...s, options: s.options.map((o, j) => (j === i ? { ...o, ...patch } : o)) }));

  const removeOption = (i: number) =>
    setState((s) => ({
      ...s,
      options: s.options.filter((_, j) => j !== i).map((o, j) => ({ ...o, label: OPTION_LABELS[j] ?? o.label })),
    }));

  const canNext =
    step === 0 ? !!state.customerId : step === 2 ? state.options.length > 0 : true;

  const publicUrl = savedProposal ? `${window.location.origin}/p/${savedProposal.token}` : null;
  const isSent = savedProposal && savedProposal.status !== "draft";

  return (
    <div className="mx-auto max-w-4xl">
      <Link href="/proposals" className="mb-4 inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800">
        <ArrowLeft className="h-4 w-4" /> All proposals
      </Link>
      <h1 className="mb-6 text-2xl font-extrabold text-slate-900">{editId ? "Edit proposal" : "New proposal"}</h1>

      {/* Step indicator */}
      <div className="mb-8 flex items-center gap-1 overflow-x-auto pb-1">
        {STEPS.map((label, i) => (
          <button
            key={label}
            onClick={() => i < step && setStep(i)}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold",
              i === step ? "bg-slate-900 text-white" : i < step ? "text-emerald-700 bg-emerald-50" : "text-slate-400",
            )}
          >
            {i < step ? <Check className="h-3.5 w-3.5" /> : <span>{i + 1}.</span>}
            {label}
          </button>
        ))}
      </div>

      {/* Step 1: Customer */}
      {step === 0 && (
        <Card className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-bold text-slate-900">Who is this proposal for?</h2>
            <Button variant="secondary" size="sm" onClick={() => setShowNewCustomer(true)}>
              <Plus className="h-4 w-4" /> New customer
            </Button>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {(customersList ?? []).map((c) => (
              <button
                key={c.id}
                onClick={() => setState((s) => ({ ...s, customerId: c.id }))}
                className={cn(
                  "flex items-center gap-3 rounded-lg border p-3 text-left transition-colors",
                  state.customerId === c.id ? "border-accent-500 bg-accent-50 ring-1 ring-accent-500" : "border-slate-200 hover:bg-slate-50",
                )}
              >
                <User className="h-5 w-5 shrink-0 text-slate-400" />
                <div className="min-w-0">
                  <div className="font-semibold text-slate-900">{c.name}</div>
                  <div className="truncate text-sm text-slate-500">{[c.address, c.city].filter(Boolean).join(", ") || "—"}</div>
                </div>
              </button>
            ))}
          </div>
          <Field label="Proposal title" className="mt-5">
            <Input value={state.title} onChange={(e) => setState((s) => ({ ...s, title: e.target.value }))} />
          </Field>
        </Card>
      )}

      {/* Step 2: Current system */}
      {step === 1 && (
        <Card className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2">
          <Field label="Equipment type">
            <Select value={state.current.equipmentType} onChange={(e) => setCurrent({ equipmentType: e.target.value })}>
              {EQUIPMENT_CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Fuel type">
            <Select value={state.current.fuelType} onChange={(e) => setCurrent({ fuelType: e.target.value })}>
              <option value="gas">Gas</option>
              <option value="electric">Electric</option>
              <option value="oil">Oil</option>
            </Select>
          </Field>
          <Field label="System age (years)">
            <Input
              type="number"
              value={state.current.age ?? ""}
              onChange={(e) => setCurrent({ age: e.target.value ? Number(e.target.value) : null })}
            />
          </Field>
          <Field label="Monthly energy cost ($, from their bill)">
            <Input
              type="number"
              value={state.current.monthlyEnergyCost || ""}
              onChange={(e) => setCurrent({ monthlyEnergyCost: Number(e.target.value) || 0 })}
            />
          </Field>
          <Field label="Current SEER (cooling efficiency)">
            <Input
              type="number"
              step="0.5"
              value={state.current.seer ?? ""}
              onChange={(e) => setCurrent({ seer: e.target.value ? Number(e.target.value) : null })}
            />
          </Field>
          <Field label="Current AFUE % (heating efficiency)">
            <Input
              type="number"
              step="1"
              value={state.current.afue ?? ""}
              onChange={(e) => setCurrent({ afue: e.target.value ? Number(e.target.value) : null })}
            />
          </Field>
          <Field label={`Heating share of the bill: ${Math.round(state.current.heatingShare * 100)}%`} className="sm:col-span-2">
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(state.current.heatingShare * 100)}
              onChange={(e) => setCurrent({ heatingShare: Number(e.target.value) / 100 })}
              className="w-full accent-accent-500"
            />
            <div className="flex justify-between text-xs text-slate-400">
              <span>All cooling</span>
              <span>All heating</span>
            </div>
          </Field>
        </Card>
      )}

      {/* Step 3: Proposed systems */}
      {step === 2 && (
        <div className="space-y-5">
          {computed.options.map((opt, i) => (
            <Card key={i} className="p-5">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">{opt.label}</span>
                  <span className="font-bold text-slate-900">
                    {opt.brand} {opt.model}
                  </span>
                </div>
                <button onClick={() => removeOption(i)} className="rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <Field label="Price (installed)">
                  <Input type="number" value={opt.price || ""} onChange={(e) => patchOption(i, { price: Number(e.target.value) || 0 })} />
                </Field>
                <Field label="Warranty (years)">
                  <Input
                    type="number"
                    value={opt.warrantyYears ?? ""}
                    onChange={(e) => patchOption(i, { warrantyYears: e.target.value ? Number(e.target.value) : null })}
                  />
                </Field>
                <Field label="Label">
                  <Input value={opt.label} onChange={(e) => patchOption(i, { label: e.target.value })} />
                </Field>
                <Field label="What's included (one item per line)" className="sm:col-span-3">
                  <Textarea
                    rows={4}
                    value={opt.scopeOfWork.join("\n")}
                    onChange={(e) => patchOption(i, { scopeOfWork: e.target.value.split("\n").filter((l) => l.trim()) })}
                  />
                </Field>
              </div>
            </Card>
          ))}

          {state.options.length < 3 && (
            <Card className="p-5">
              <h3 className="mb-3 font-bold text-slate-900">
                {state.options.length === 0 ? "Pick a system from your catalog" : "Add another option (Good / Better / Best)"}
              </h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {(catalog ?? []).map((eq) => (
                  <button
                    key={eq.id}
                    onClick={() => addOption(eq)}
                    className="rounded-lg border border-slate-200 p-3 text-left transition-colors hover:border-accent-400 hover:bg-accent-50"
                  >
                    <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">{categoryLabel(eq.category)}</div>
                    <div className="font-semibold text-slate-900">
                      {eq.brand} {eq.model}
                    </div>
                    <div className="text-sm text-slate-500">
                      {[eq.seer2 && `${eq.seer2} SEER2`, eq.afue && `${eq.afue}% AFUE`].filter(Boolean).join(" · ")}
                    </div>
                    <div className="mt-1 font-bold text-slate-900">{fmtMoney(eq.price)}</div>
                  </button>
                ))}
                {!catalog?.length && (
                  <p className="text-sm text-slate-500 sm:col-span-3">
                    Your catalog is empty — <Link href="/equipment" className="text-accent-600 underline">add equipment</Link> first.
                  </p>
                )}
              </div>
            </Card>
          )}
        </div>
      )}

      {/* Step 4: Savings & rebates */}
      {step === 3 && (
        <div className="space-y-5">
          <Card className="p-5">
            <h3 className="mb-1 font-bold text-slate-900">Estimated savings</h3>
            <p className="mb-4 text-sm text-slate-500">
              Auto-calculated from the efficiency delta. Adjust the assumptions — you stay in control of every number.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={`Savings horizon: ${state.meta.horizonYears} years`}>
                <input
                  type="range"
                  min={5}
                  max={20}
                  value={state.meta.horizonYears}
                  onChange={(e) => setState((s) => ({ ...s, meta: { ...s.meta, horizonYears: Number(e.target.value) } }))}
                  className="w-full accent-accent-500"
                />
              </Field>
              <Field label="Heat pump COP multiplier">
                <Input
                  type="number"
                  step="0.1"
                  value={state.meta.copMultiplier}
                  onChange={(e) => setState((s) => ({ ...s, meta: { ...s.meta, copMultiplier: Number(e.target.value) || 1 } }))}
                />
              </Field>
            </div>
            <div className="mt-4 space-y-2">
              {computed.options.map((opt, i) => (
                <div key={i} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 px-4 py-3">
                  <span className="font-semibold text-slate-800">
                    {opt.label}: {opt.brand} {opt.model}
                  </span>
                  <span className="text-sm text-slate-600">
                    Est. <span className="font-bold text-emerald-700">{fmtMoney(opt.savings.annualSavings)}/yr</span>
                    {opt.savings.paybackYears && <> · payback ~{opt.savings.paybackYears} yrs</>}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">Rebates & incentives</h3>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setState((s) => ({ ...s, rebates: [...s.rebates, { name: "", amount: 0 }] }))}
              >
                <Plus className="h-4 w-4" /> Add rebate
              </Button>
            </div>
            {state.rebates.length === 0 && <p className="text-sm text-slate-500">No rebates added.</p>}
            <div className="space-y-2">
              {state.rebates.map((r, i) => (
                <div key={i} className="flex gap-2">
                  <Input
                    placeholder="e.g. Canada Greener Homes Grant"
                    value={r.name}
                    onChange={(e) =>
                      setState((s) => ({ ...s, rebates: s.rebates.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)) }))
                    }
                  />
                  <Input
                    type="number"
                    placeholder="$"
                    className="w-32"
                    value={r.amount || ""}
                    onChange={(e) =>
                      setState((s) => ({
                        ...s,
                        rebates: s.rebates.map((x, j) => (j === i ? { ...x, amount: Number(e.target.value) || 0 } : x)),
                      }))
                    }
                  />
                  <button
                    onClick={() => setState((s) => ({ ...s, rebates: s.rebates.filter((_, j) => j !== i) }))}
                    className="rounded p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">Financing</h3>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
                <input
                  type="checkbox"
                  checked={state.financing.enabled}
                  onChange={(e) => setState((s) => ({ ...s, financing: { ...s.financing, enabled: e.target.checked } }))}
                  className="h-4 w-4 accent-accent-500"
                />
                Show financing
              </label>
            </div>
            {state.financing.enabled && (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Annual rate (%)">
                  <Input
                    type="number"
                    step="0.01"
                    value={state.financing.ratePct}
                    onChange={(e) => setState((s) => ({ ...s, financing: { ...s.financing, ratePct: Number(e.target.value) || 0 } }))}
                  />
                </Field>
                <Field label="Term (months)">
                  <Input
                    type="number"
                    value={state.financing.termMonths}
                    onChange={(e) => setState((s) => ({ ...s, financing: { ...s.financing, termMonths: Number(e.target.value) || 0 } }))}
                  />
                </Field>
              </div>
            )}
          </Card>
        </div>
      )}

      {/* Step 5: Review & send */}
      {step === 4 && (
        <Card className="p-6">
          <h2 className="mb-4 font-bold text-slate-900">Review</h2>
          <dl className="mb-6 grid grid-cols-1 gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-slate-500">Customer</dt>
              <dd className="font-semibold text-slate-900">{customer?.name ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Options</dt>
              <dd className="font-semibold text-slate-900">
                {computed.options.map((o) => `${o.label}: ${o.brand} ${o.model} (${fmtMoney(o.price)})`).join(" · ") || "—"}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Rebates</dt>
              <dd className="font-semibold text-slate-900">{fmtMoney(state.rebates.reduce((s, r) => s + r.amount, 0))}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Best estimated savings</dt>
              <dd className="font-semibold text-emerald-700">
                {fmtMoney(Math.max(0, ...computed.options.map((o) => o.savings.annualSavings)))}/yr
              </dd>
            </div>
          </dl>
          <Field label="Proposal valid for (days)" className="mb-6 max-w-48">
            <Input
              type="number"
              value={state.expiresInDays}
              onChange={(e) => setState((s) => ({ ...s, expiresInDays: Number(e.target.value) || 30 }))}
            />
          </Field>

          {publicUrl && isSent ? (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="mb-2 font-semibold text-emerald-800">Proposal sent! Share this link:</p>
              <div className="flex gap-2">
                <Input readOnly value={publicUrl} className="bg-white font-mono text-xs" />
                <Button
                  variant="secondary"
                  onClick={async () => {
                    await navigator.clipboard.writeText(publicUrl);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1500);
                  }}
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                </Button>
                <a href={publicUrl} target="_blank" rel="noreferrer">
                  <Button>Preview</Button>
                </a>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" onClick={() => save.mutate()} disabled={save.isPending || !state.customerId}>
                Save draft
              </Button>
              <Button onClick={() => send.mutate()} disabled={send.isPending || !state.customerId || !state.options.length}>
                <Send className="h-4 w-4" /> Send proposal
              </Button>
              {savedProposal && !isSent && (
                <a href={`/p/${savedProposal.token}`} target="_blank" rel="noreferrer" className="hidden" />
              )}
            </div>
          )}
          {(save.error || send.error) && <p className="mt-3 text-sm text-red-600">{(save.error ?? send.error)?.message}</p>}
        </Card>
      )}

      {/* Nav */}
      {!(step === 4) && (
        <div className="mt-6 flex justify-between">
          <Button variant="secondary" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
          <Button onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))} disabled={!canNext}>
            Next <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      )}
      {step === 4 && !isSent && (
        <div className="mt-6">
          <Button variant="secondary" onClick={() => setStep(3)}>
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
        </div>
      )}

      {showNewCustomer && (
        <Modal title="New customer" onClose={() => setShowNewCustomer(false)} wide>
          <CustomerForm
            onSaved={(c) => {
              setState((s) => ({ ...s, customerId: c.id }));
              setShowNewCustomer(false);
            }}
            onClose={() => setShowNewCustomer(false)}
          />
        </Modal>
      )}
    </div>
  );
}
