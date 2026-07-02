import { useState, useEffect, type FormEvent } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button, Input, Field, Card, Textarea, Spinner } from "@/components/ui";
import { apiPut, queryClient } from "@/lib/api";
import type { Settings } from "@shared/schema";

export default function SettingsPage() {
  const { data, isLoading } = useQuery<Settings>({ queryKey: ["/api/settings"] });
  const [form, setForm] = useState<Partial<Settings>>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (data) setForm(data);
  }, [data]);

  const mutation = useMutation({
    mutationFn: () =>
      apiPut("/api/settings", {
        companyName: form.companyName,
        logoUrl: form.logoUrl || null,
        primaryColor: form.primaryColor,
        phone: form.phone || null,
        email: form.email || null,
        address: form.address || null,
        licenseNo: form.licenseNo || null,
        disclaimerText: form.disclaimerText,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings"] });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    },
  });

  if (isLoading || !data) return <Spinner />;

  const set = (k: keyof Settings) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    mutation.mutate();
  };

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-extrabold text-slate-900">Company settings</h1>
      <Card className="p-6">
        <form onSubmit={submit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Company name" className="sm:col-span-2">
            <Input value={form.companyName ?? ""} onChange={set("companyName")} required />
          </Field>
          <Field label="Logo URL" className="sm:col-span-2">
            <Input value={form.logoUrl ?? ""} onChange={set("logoUrl")} placeholder="https://…/logo.png" />
          </Field>
          <Field label="Brand color">
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={form.primaryColor ?? "#f97316"}
                onChange={set("primaryColor")}
                className="h-10 w-14 cursor-pointer rounded-lg border border-slate-300"
              />
              <Input value={form.primaryColor ?? ""} onChange={set("primaryColor")} className="font-mono" />
            </div>
          </Field>
          <Field label="Phone">
            <Input value={form.phone ?? ""} onChange={set("phone")} />
          </Field>
          <Field label="Email">
            <Input type="email" value={form.email ?? ""} onChange={set("email")} />
          </Field>
          <Field label="License #">
            <Input value={form.licenseNo ?? ""} onChange={set("licenseNo")} />
          </Field>
          <Field label="Address" className="sm:col-span-2">
            <Input value={form.address ?? ""} onChange={set("address")} />
          </Field>
          <Field label="Savings disclaimer (shown on every proposal)" className="sm:col-span-2">
            <Textarea rows={3} value={form.disclaimerText ?? ""} onChange={set("disclaimerText")} required />
          </Field>
          {mutation.error && <p className="text-sm text-red-600 sm:col-span-2">{mutation.error.message}</p>}
          <div className="flex items-center justify-end gap-3 sm:col-span-2">
            {saved && <span className="text-sm font-medium text-emerald-600">Saved ✓</span>}
            <Button type="submit" disabled={mutation.isPending}>
              Save settings
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
