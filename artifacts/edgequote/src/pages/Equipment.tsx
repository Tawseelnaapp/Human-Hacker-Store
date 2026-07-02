import { useState, type FormEvent } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Plus, Wrench, Trash2, Pencil } from "lucide-react";
import { Button, Input, Select, Field, Card, Modal, Spinner, EmptyState, Textarea } from "@/components/ui";
import { apiPost, apiPut, apiDelete, queryClient } from "@/lib/api";
import { EQUIPMENT_CATEGORIES, categoryLabel, fmtMoney } from "@/lib/utils";
import type { Equipment } from "@shared/schema";

const emptyForm = {
  category: "furnace",
  brand: "",
  model: "",
  seer2: "",
  afue: "",
  btu: "",
  tonnage: "",
  price: "",
  warrantyYears: "",
  imageUrl: "",
  description: "",
};

function EquipmentForm({ initial, onClose }: { initial?: Equipment; onClose: () => void }) {
  const [form, setForm] = useState(
    initial
      ? {
          category: initial.category,
          brand: initial.brand,
          model: initial.model,
          seer2: initial.seer2?.toString() ?? "",
          afue: initial.afue?.toString() ?? "",
          btu: initial.btu?.toString() ?? "",
          tonnage: initial.tonnage?.toString() ?? "",
          price: initial.price.toString(),
          warrantyYears: initial.warrantyYears?.toString() ?? "",
          imageUrl: initial.imageUrl ?? "",
          description: initial.description ?? "",
        }
      : emptyForm,
  );
  const set = (k: keyof typeof emptyForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const num = (v: string) => (v === "" ? null : Number(v));

  const mutation = useMutation({
    mutationFn: () => {
      const payload = {
        category: form.category,
        brand: form.brand,
        model: form.model,
        seer2: num(form.seer2),
        afue: num(form.afue),
        btu: num(form.btu),
        tonnage: num(form.tonnage),
        price: Number(form.price) || 0,
        warrantyYears: num(form.warrantyYears),
        imageUrl: form.imageUrl || null,
        description: form.description || null,
      };
      return initial ? apiPut(`/api/equipment/${initial.id}`, payload) : apiPost("/api/equipment", payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/equipment"] });
      onClose();
    },
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    mutation.mutate();
  };

  return (
    <form onSubmit={submit} className="grid grid-cols-2 gap-4">
      <Field label="Category">
        <Select value={form.category} onChange={set("category")}>
          {EQUIPMENT_CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="Price (installed)">
        <Input type="number" step="0.01" value={form.price} onChange={set("price")} required />
      </Field>
      <Field label="Brand">
        <Input value={form.brand} onChange={set("brand")} required />
      </Field>
      <Field label="Model">
        <Input value={form.model} onChange={set("model")} required />
      </Field>
      <Field label="SEER2 (cooling)">
        <Input type="number" step="0.1" value={form.seer2} onChange={set("seer2")} />
      </Field>
      <Field label="AFUE % (heating)">
        <Input type="number" step="0.1" value={form.afue} onChange={set("afue")} />
      </Field>
      <Field label="BTU">
        <Input type="number" value={form.btu} onChange={set("btu")} />
      </Field>
      <Field label="Tonnage">
        <Input type="number" step="0.5" value={form.tonnage} onChange={set("tonnage")} />
      </Field>
      <Field label="Warranty (years)">
        <Input type="number" value={form.warrantyYears} onChange={set("warrantyYears")} />
      </Field>
      <Field label="Image URL">
        <Input value={form.imageUrl} onChange={set("imageUrl")} placeholder="https://…" />
      </Field>
      <Field label="Description" className="col-span-2">
        <Textarea rows={2} value={form.description} onChange={set("description")} />
      </Field>
      {mutation.error && <p className="col-span-2 text-sm text-red-600">{mutation.error.message}</p>}
      <div className="col-span-2 flex justify-end gap-2">
        <Button type="button" variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={mutation.isPending}>
          {initial ? "Save changes" : "Add equipment"}
        </Button>
      </div>
    </form>
  );
}

export default function EquipmentPage() {
  const { data, isLoading } = useQuery<Equipment[]>({ queryKey: ["/api/equipment"] });
  const [editing, setEditing] = useState<Equipment | "new" | null>(null);

  const remove = useMutation({
    mutationFn: (id: number) => apiDelete(`/api/equipment/${id}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/equipment"] }),
  });

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-slate-900">Equipment catalog</h1>
        <Button onClick={() => setEditing("new")}>
          <Plus className="h-4 w-4" /> Add equipment
        </Button>
      </div>

      {isLoading ? (
        <Spinner />
      ) : !data?.length ? (
        <EmptyState
          icon={<Wrench className="h-12 w-12" />}
          title="Catalog is empty"
          subtitle="Add the systems you sell so proposals can pull specs automatically."
          action={<Button onClick={() => setEditing("new")}>Add equipment</Button>}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((e) => (
            <Card key={e.id} className="flex flex-col p-5">
              <div className="mb-2 flex items-start justify-between gap-2">
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                  {categoryLabel(e.category)}
                </span>
                <div className="flex gap-1">
                  <button onClick={() => setEditing(e)} className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Delete ${e.brand} ${e.model}?`)) remove.mutate(e.id);
                    }}
                    className="rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <h3 className="font-bold text-slate-900">
                {e.brand} <span className="font-medium text-slate-600">{e.model}</span>
              </h3>
              <div className="mt-1 flex flex-wrap gap-x-3 text-sm text-slate-500">
                {e.seer2 && <span>{e.seer2} SEER2</span>}
                {e.afue && <span>{e.afue}% AFUE</span>}
                {e.tonnage && <span>{e.tonnage} ton</span>}
                {e.btu && <span>{(e.btu / 1000).toFixed(0)}k BTU</span>}
                {e.warrantyYears && <span>{e.warrantyYears}yr warranty</span>}
              </div>
              {e.description && <p className="mt-2 line-clamp-2 text-sm text-slate-500">{e.description}</p>}
              <div className="mt-auto pt-3 text-xl font-extrabold text-slate-900">{fmtMoney(e.price)}</div>
            </Card>
          ))}
        </div>
      )}

      {editing && (
        <Modal title={editing === "new" ? "Add equipment" : "Edit equipment"} onClose={() => setEditing(null)} wide>
          <EquipmentForm initial={editing === "new" ? undefined : editing} onClose={() => setEditing(null)} />
        </Modal>
      )}
    </div>
  );
}
