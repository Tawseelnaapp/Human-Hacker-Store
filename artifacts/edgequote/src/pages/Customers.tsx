import { useState, type FormEvent } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Link } from "wouter";
import { Plus, Search, Users } from "lucide-react";
import { Button, Input, Select, Field, Card, Badge, Modal, Spinner, EmptyState } from "@/components/ui";
import { apiPost, queryClient } from "@/lib/api";
import { STAGES } from "@/lib/utils";
import type { Customer } from "@shared/schema";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  propertyType: "",
  sqft: "",
  source: "referral",
  stage: "new_lead",
};

export function CustomerForm({
  initial,
  onSaved,
  onClose,
}: {
  initial?: Partial<typeof emptyForm>;
  onSaved: (c: Customer) => void;
  onClose: () => void;
}) {
  const [form, setForm] = useState({ ...emptyForm, ...initial });
  const set = (k: keyof typeof emptyForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const mutation = useMutation({
    mutationFn: () =>
      apiPost<Customer>("/api/customers", {
        ...form,
        sqft: form.sqft ? Number(form.sqft) : null,
      }),
    onSuccess: (c) => {
      queryClient.invalidateQueries({ queryKey: ["/api/customers"] });
      onSaved(c);
    },
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    mutation.mutate();
  };

  return (
    <form onSubmit={submit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Field label="Full name" className="sm:col-span-2">
        <Input value={form.name} onChange={set("name")} required autoFocus />
      </Field>
      <Field label="Email">
        <Input type="email" value={form.email} onChange={set("email")} />
      </Field>
      <Field label="Phone">
        <Input value={form.phone} onChange={set("phone")} />
      </Field>
      <Field label="Address" className="sm:col-span-2">
        <Input value={form.address} onChange={set("address")} />
      </Field>
      <Field label="City">
        <Input value={form.city} onChange={set("city")} />
      </Field>
      <Field label="Property type">
        <Input value={form.propertyType} onChange={set("propertyType")} placeholder="Detached, townhouse…" />
      </Field>
      <Field label="Square footage">
        <Input type="number" value={form.sqft} onChange={set("sqft")} />
      </Field>
      <Field label="Source">
        <Select value={form.source} onChange={set("source")}>
          <option value="referral">Referral</option>
          <option value="ad">Ad</option>
          <option value="door-knock">Door knock</option>
          <option value="website">Website</option>
          <option value="other">Other</option>
        </Select>
      </Field>
      {mutation.error && <p className="text-sm text-red-600 sm:col-span-2">{mutation.error.message}</p>}
      <div className="flex justify-end gap-2 sm:col-span-2">
        <Button type="button" variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={mutation.isPending}>
          Save customer
        </Button>
      </div>
    </form>
  );
}

export default function Customers() {
  const [q, setQ] = useState("");
  const [stage, setStage] = useState("");
  const [showNew, setShowNew] = useState(false);

  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (stage) params.set("stage", stage);
  const { data, isLoading } = useQuery<Customer[]>({
    queryKey: [`/api/customers${params.size ? `?${params}` : ""}`],
  });

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-slate-900">Customers</h1>
        <Button onClick={() => setShowNew(true)}>
          <Plus className="h-4 w-4" /> New customer
        </Button>
      </div>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input placeholder="Search name, address, phone…" value={q} onChange={(e) => setQ(e.target.value)} className="pl-9" />
        </div>
        <Select value={stage} onChange={(e) => setStage(e.target.value)} className="sm:w-52">
          <option value="">All stages</option>
          {STAGES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </Select>
      </div>

      {isLoading ? (
        <Spinner />
      ) : !data?.length ? (
        <EmptyState
          icon={<Users className="h-12 w-12" />}
          title="No customers found"
          subtitle="Add your first customer to start building proposals."
          action={<Button onClick={() => setShowNew(true)}>Add customer</Button>}
        />
      ) : (
        <Card className="divide-y divide-slate-100">
          {data.map((c) => (
            <Link key={c.id} href={`/customers/${c.id}`} className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-100 font-bold text-accent-700">
                {c.name.slice(0, 1).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-semibold text-slate-900">{c.name}</div>
                <div className="truncate text-sm text-slate-500">
                  {[c.address, c.city].filter(Boolean).join(", ") || c.phone || c.email || "—"}
                </div>
              </div>
              <Badge value={c.stage} />
            </Link>
          ))}
        </Card>
      )}

      {showNew && (
        <Modal title="New customer" onClose={() => setShowNew(false)} wide>
          <CustomerForm onSaved={() => setShowNew(false)} onClose={() => setShowNew(false)} />
        </Modal>
      )}
    </div>
  );
}
