import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Link } from "wouter";
import { Plus, FileText, Eye, Copy, Check, Trash2 } from "lucide-react";
import { Button, Card, Badge, Spinner, EmptyState } from "@/components/ui";
import { apiDelete, queryClient } from "@/lib/api";
import { fmtDate, timeAgo, cn } from "@/lib/utils";

type ProposalRow = {
  id: number;
  token: string;
  status: string;
  title: string;
  customerId: number;
  customerName: string;
  createdAt: string;
  sentAt: string | null;
  acceptedAt: string | null;
  expiresAt: string | null;
  viewCount: number;
  lastViewedAt: string | null;
};

const FILTERS = ["all", "draft", "sent", "viewed", "accepted", "expired"] as const;

export default function Proposals() {
  const { data, isLoading } = useQuery<ProposalRow[]>({ queryKey: ["/api/proposals"] });
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const remove = useMutation({
    mutationFn: (id: number) => apiDelete(`/api/proposals/${id}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/proposals"] }),
  });

  const copyLink = async (p: ProposalRow) => {
    await navigator.clipboard.writeText(`${window.location.origin}/p/${p.token}`);
    setCopiedId(p.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const rows = (data ?? []).filter((p) => filter === "all" || p.status === filter);

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-slate-900">Proposals</h1>
        <Link href="/proposals/new">
          <Button>
            <Plus className="h-4 w-4" /> New proposal
          </Button>
        </Link>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-sm font-semibold capitalize transition-colors",
              filter === f ? "bg-slate-900 text-white" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {isLoading ? (
        <Spinner />
      ) : rows.length === 0 ? (
        <EmptyState
          icon={<FileText className="h-12 w-12" />}
          title="No proposals here"
          subtitle="Create a proposal and send your customer a link they can't ignore."
          action={
            <Link href="/proposals/new">
              <Button>Create proposal</Button>
            </Link>
          }
        />
      ) : (
        <Card className="divide-y divide-slate-100">
          {rows.map((p) => (
            <div key={p.id} className="flex flex-wrap items-center gap-3 px-5 py-4">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Link href={`/customers/${p.customerId}`} className="font-semibold text-slate-900 hover:underline">
                    {p.customerName}
                  </Link>
                  <Badge value={p.status} />
                </div>
                <div className="mt-0.5 text-sm text-slate-500">
                  {p.title} · {p.sentAt ? `sent ${fmtDate(p.sentAt)}` : `created ${fmtDate(p.createdAt)}`}
                  {p.viewCount > 0 && (
                    <span className="ml-2 inline-flex items-center gap-1 font-medium text-violet-600">
                      <Eye className="h-3.5 w-3.5" /> {p.viewCount}× · last {timeAgo(p.lastViewedAt)}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                {p.status === "draft" ? (
                  <Link href={`/proposals/${p.id}/edit`}>
                    <Button variant="secondary" size="sm">
                      Edit
                    </Button>
                  </Link>
                ) : (
                  <>
                    <a href={`/p/${p.token}`} target="_blank" rel="noreferrer">
                      <Button variant="secondary" size="sm">
                        View
                      </Button>
                    </a>
                    <Button variant="secondary" size="sm" onClick={() => copyLink(p)}>
                      {copiedId === p.id ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                      {copiedId === p.id ? "Copied" : "Copy link"}
                    </Button>
                  </>
                )}
                <button
                  onClick={() => {
                    if (confirm("Delete this proposal?")) remove.mutate(p.id);
                  }}
                  className="rounded p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
