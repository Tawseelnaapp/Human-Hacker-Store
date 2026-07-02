import { useState, type FormEvent } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowLeft, Plus, Eye, ExternalLink, MapPin, Phone, Mail, Home } from "lucide-react";
import { Button, Card, Badge, Select, Textarea, Spinner } from "@/components/ui";
import { apiPost, apiPut, queryClient } from "@/lib/api";
import { STAGES, fmtDate, timeAgo } from "@/lib/utils";
import type { Customer } from "@shared/schema";

type Detail = Customer & {
  notes: { id: number; body: string; createdAt: string; author: string | null }[];
  proposals: {
    id: number;
    token: string;
    status: string;
    title: string;
    createdAt: string;
    sentAt: string | null;
    viewCount: number;
    lastViewedAt: string | null;
  }[];
  activity: { id: number; type: string; createdAt: string }[];
};

export default function CustomerDetail({ id }: { id: number }) {
  const key = `/api/customers/${id}`;
  const { data, isLoading } = useQuery<Detail>({ queryKey: [key] });
  const [noteBody, setNoteBody] = useState("");

  const addNote = useMutation({
    mutationFn: () => apiPost(`/api/customers/${id}/notes`, { body: noteBody }),
    onSuccess: () => {
      setNoteBody("");
      queryClient.invalidateQueries({ queryKey: [key] });
    },
  });

  const setStage = useMutation({
    mutationFn: (stage: string) => apiPut(key, { stage }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [key] }),
  });

  if (isLoading || !data) return <Spinner />;

  const submitNote = (e: FormEvent) => {
    e.preventDefault();
    if (noteBody.trim()) addNote.mutate();
  };

  return (
    <div className="mx-auto max-w-5xl">
      <Link href="/customers" className="mb-4 inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800">
        <ArrowLeft className="h-4 w-4" /> All customers
      </Link>

      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">{data.name}</h1>
          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-500">
            {data.address && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" /> {[data.address, data.city].filter(Boolean).join(", ")}
              </span>
            )}
            {data.phone && (
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-4 w-4" /> {data.phone}
              </span>
            )}
            {data.email && (
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-4 w-4" /> {data.email}
              </span>
            )}
            {(data.propertyType || data.sqft) && (
              <span className="inline-flex items-center gap-1.5">
                <Home className="h-4 w-4" /> {[data.propertyType, data.sqft ? `${data.sqft} sqft` : null].filter(Boolean).join(" · ")}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Select value={data.stage} onChange={(e) => setStage.mutate(e.target.value)} className="w-48">
            {STAGES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </Select>
          <Link href={`/proposals/new?customerId=${data.id}`}>
            <Button>
              <Plus className="h-4 w-4" /> Proposal
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          <section>
            <h2 className="mb-3 text-lg font-bold text-slate-900">Proposals</h2>
            <Card className="divide-y divide-slate-100">
              {data.proposals.length === 0 && <p className="p-5 text-sm text-slate-500">No proposals yet.</p>}
              {data.proposals.map((p) => (
                <div key={p.id} className="flex items-center gap-3 px-5 py-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate font-semibold text-slate-800">{p.title}</span>
                      <Badge value={p.status} />
                    </div>
                    <div className="mt-0.5 text-sm text-slate-500">
                      {p.sentAt ? `Sent ${fmtDate(p.sentAt)}` : `Created ${fmtDate(p.createdAt)}`}
                      {p.viewCount > 0 && (
                        <span className="ml-2 inline-flex items-center gap-1 font-medium text-violet-600">
                          <Eye className="h-3.5 w-3.5" />
                          Viewed {p.viewCount} {p.viewCount === 1 ? "time" : "times"}, last {timeAgo(p.lastViewedAt)}
                        </span>
                      )}
                    </div>
                  </div>
                  {p.status === "draft" ? (
                    <Link href={`/proposals/${p.id}/edit`}>
                      <Button variant="secondary" size="sm">
                        Edit
                      </Button>
                    </Link>
                  ) : (
                    <a href={`/p/${p.token}`} target="_blank" rel="noreferrer">
                      <Button variant="secondary" size="sm">
                        <ExternalLink className="h-3.5 w-3.5" /> View
                      </Button>
                    </a>
                  )}
                </div>
              ))}
            </Card>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-bold text-slate-900">Notes</h2>
            <Card className="p-5">
              <form onSubmit={submitNote} className="mb-4">
                <Textarea
                  rows={2}
                  placeholder="Add a note… use #tags like #callback"
                  value={noteBody}
                  onChange={(e) => setNoteBody(e.target.value)}
                />
                <div className="mt-2 flex justify-end">
                  <Button size="sm" type="submit" disabled={addNote.isPending || !noteBody.trim()}>
                    Add note
                  </Button>
                </div>
              </form>
              <div className="space-y-4">
                {data.notes.map((n) => (
                  <div key={n.id} className="border-l-2 border-accent-200 pl-4">
                    <p className="whitespace-pre-wrap text-sm text-slate-700">
                      {n.body.split(/(#[\w-]+)/g).map((part, i) =>
                        part.startsWith("#") ? (
                          <span key={i} className="font-semibold text-accent-600">
                            {part}
                          </span>
                        ) : (
                          part
                        ),
                      )}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {n.author ?? "Unknown"} · {timeAgo(n.createdAt)}
                    </p>
                  </div>
                ))}
                {data.notes.length === 0 && <p className="text-sm text-slate-500">No notes yet.</p>}
              </div>
            </Card>
          </section>
        </div>

        <div className="lg:col-span-2">
          <h2 className="mb-3 text-lg font-bold text-slate-900">Activity</h2>
          <Card className="divide-y divide-slate-100">
            {data.activity.length === 0 && <p className="p-5 text-sm text-slate-500">No activity yet.</p>}
            {data.activity.map((a) => (
              <div key={a.id} className="flex items-center justify-between px-5 py-3 text-sm">
                <span className="capitalize text-slate-700">{a.type.replaceAll("_", " ")}</span>
                <span className="text-slate-400">{timeAgo(a.createdAt)}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}
