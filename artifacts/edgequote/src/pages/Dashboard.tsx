import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Users, Send, CheckCircle2, FileText, Eye, Plus } from "lucide-react";
import { Card, Spinner, Button } from "@/components/ui";
import { timeAgo } from "@/lib/utils";

type DashboardData = {
  counts: { customers: number; proposalsSent: number; proposalsAccepted: number; proposalsDraft: number };
  recentViews: { proposalId: number; viewedAt: string; title: string; customerName: string; token: string }[];
};

const stats = [
  { key: "customers", label: "Customers", icon: Users, color: "text-sky-600 bg-sky-50" },
  { key: "proposalsSent", label: "Proposals out", icon: Send, color: "text-indigo-600 bg-indigo-50" },
  { key: "proposalsAccepted", label: "Accepted", icon: CheckCircle2, color: "text-emerald-600 bg-emerald-50" },
  { key: "proposalsDraft", label: "Drafts", icon: FileText, color: "text-slate-600 bg-slate-100" },
] as const;

export default function Dashboard() {
  const { data, isLoading } = useQuery<DashboardData>({ queryKey: ["/api/dashboard"] });

  if (isLoading || !data) return <Spinner />;

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-slate-900">Dashboard</h1>
        <Link href="/proposals/new">
          <Button>
            <Plus className="h-4 w-4" /> New proposal
          </Button>
        </Link>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ key, label, icon: Icon, color }) => (
          <Card key={key} className="flex items-center gap-4 p-5">
            <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-slate-900">{data.counts[key]}</div>
              <div className="text-sm text-slate-500">{label}</div>
            </div>
          </Card>
        ))}
      </div>

      <h2 className="mb-3 text-lg font-bold text-slate-900">Recent proposal views</h2>
      <Card className="divide-y divide-slate-100">
        {data.recentViews.length === 0 && (
          <p className="p-6 text-sm text-slate-500">No views yet — send a proposal and you'll see opens here.</p>
        )}
        {data.recentViews.map((v, i) => (
          <div key={i} className="flex items-center gap-3 px-5 py-3.5">
            <Eye className="h-4 w-4 shrink-0 text-violet-500" />
            <div className="min-w-0 flex-1">
              <span className="font-semibold text-slate-800">{v.customerName}</span>
              <span className="text-slate-500"> opened </span>
              <a href={`/p/${v.token}`} target="_blank" rel="noreferrer" className="font-medium text-accent-600 hover:underline">
                {v.title}
              </a>
            </div>
            <span className="shrink-0 text-sm text-slate-400">{timeAgo(v.viewedAt)}</span>
          </div>
        ))}
      </Card>
    </div>
  );
}
