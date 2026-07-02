import type { ReactNode } from "react";
import { Link } from "wouter";
import { LayoutDashboard, Users, FileText, Wrench, Settings, Zap, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { apiPost, queryClient } from "@/lib/api";
import type { Me } from "@/App";

const nav = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/customers", label: "Customers", icon: Users },
  { href: "/proposals", label: "Proposals", icon: FileText },
  { href: "/equipment", label: "Equipment", icon: Wrench },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function Layout({ me, location, children }: { me: Me; location: string; children: ReactNode }) {
  const logout = async () => {
    await apiPost("/api/auth/logout");
    queryClient.clear();
    window.location.href = "/";
  };

  const isActive = (href: string) => (href === "/" ? location === "/" : location.startsWith(href));

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-slate-200 bg-white md:flex">
        <div className="flex items-center gap-2 px-5 py-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-500 text-white">
            <Zap className="h-5 w-5" />
          </div>
          <span className="text-lg font-extrabold tracking-tight text-slate-900">EdgeQuote</span>
        </div>
        <nav className="flex-1 space-y-1 px-3">
          {nav.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive(href) ? "bg-accent-50 text-accent-700" : "text-slate-600 hover:bg-slate-100",
              )}
            >
              <Icon className="h-4.5 w-4.5" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-slate-200 p-4">
          <div className="mb-2 truncate text-sm font-semibold text-slate-800">{me.name}</div>
          <button onClick={logout} className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 md:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-500 text-white">
            <Zap className="h-4 w-4" />
          </div>
          <span className="font-extrabold text-slate-900">EdgeQuote</span>
        </div>
        <nav className="flex gap-1">
          {nav.map(({ href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "rounded-lg p-2",
                isActive(href) ? "bg-accent-50 text-accent-700" : "text-slate-500",
              )}
            >
              <Icon className="h-5 w-5" />
            </Link>
          ))}
        </nav>
      </div>

      <main className="px-4 py-6 md:ml-60 md:px-8 md:py-8">{children}</main>
    </div>
  );
}
