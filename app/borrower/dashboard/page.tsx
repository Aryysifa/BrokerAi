"use client";

import BorrowerShell from "@/components/BorrowerShell";
import { useAuth } from "@/lib/auth-context";
import {
  TrendingUp,
  FileText,
  ArrowRight,
  Plus,
  Upload,
  Lightbulb,
  CheckCircle2,
  Clock,
} from "lucide-react";
import Link from "next/link";

const rates = [
  { bank: "CBA", rate: "5.89%", color: "#f59e0b" },
  { bank: "ANZ", rate: "5.94%", color: "#3b82f6" },
  { bank: "Westpac", rate: "6.04%", color: "#ef4444" },
];

export default function BorrowerDashboardPage() {
  const { user } = useAuth();
  const firstName = user?.name?.split(" ")[0] ?? "there";
  const maxBorrow = 680000;
  const comfortable = Math.round(maxBorrow * 0.8);
  const maxProperty = Math.round(maxBorrow / 0.8);

  const pct = (v: number) => Math.round((v / maxProperty) * 100);

  return (
    <BorrowerShell>
      <div className="p-8 max-w-5xl mx-auto">
        {/* Welcome Banner */}
        <div
          className="rounded p-6 mb-8"
          style={{ background: "linear-gradient(135deg, rgba(29,78,216,0.2), rgba(124,58,237,0.2))", border: "1px solid rgba(29,78,216,0.3)" }}
        >
          <p className="text-xs font-medium mb-1" style={{ color: "#93c5fd" }}>Welcome back</p>
          <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>{firstName}</h1>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Your mortgage journey is in progress. Here&apos;s your latest snapshot.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-5 mb-6">
          {/* Borrowing Capacity */}
          <div className="col-span-2 rounded border p-6" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-white text-sm">Estimated Borrowing Capacity</h2>
              <Link href="/borrower/capacity" className="text-xs flex items-center gap-1 hover:text-blue-300 transition-colors" style={{ color: "#3b82f6" }}>
                Calculator <ArrowRight size={11} />
              </Link>
            </div>
            <p className="text-4xl font-bold text-white mb-1">
              ${maxBorrow.toLocaleString()}
            </p>
            <p className="text-xs mb-5" style={{ color: "var(--text-muted)" }}>Based on your income and profile</p>

            {/* Bar */}
            <div className="relative h-3 rounded-full mb-3" style={{ background: "#1e2a3a" }}>
              <div
                className="absolute left-0 top-0 h-3 rounded-l-full"
                style={{ width: `${pct(comfortable)}%`, background: "#10b981" }}
              />
              <div
                className="absolute top-0 h-3"
                style={{
                  left: `${pct(comfortable)}%`,
                  width: `${pct(maxBorrow) - pct(comfortable)}%`,
                  background: "#f59e0b",
                }}
              />
            </div>
            <div className="flex items-center gap-5 text-xs" style={{ color: "var(--text-muted)" }}>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                Comfortable ${comfortable.toLocaleString()}
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                Maximum ${maxBorrow.toLocaleString()}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded p-3 border" style={{ background: "var(--bg-panel)", borderColor: "var(--border)" }}>
                <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>Comfortable Borrowing</p>
                <p className="text-base font-bold text-emerald-400">${comfortable.toLocaleString()}</p>
              </div>
              <div className="rounded p-3 border" style={{ background: "var(--bg-panel)", borderColor: "var(--border)" }}>
                <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>Max Property Price (80% LVR)</p>
                <p className="text-base font-bold text-white">${maxProperty.toLocaleString()}</p>
              </div>
            </div>
          </div>

          {/* Application Status */}
          <div className="rounded border p-5 flex flex-col" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-white text-sm">Active Application</h2>
              <FileText size={15} style={{ color: "var(--text-muted)" }} />
            </div>
            <div className="rounded p-3 mb-3" style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)" }}>
              <p className="text-xs font-mono font-bold text-blue-400 mb-1">APP-2024-001</p>
              <p className="text-xs" style={{ color: "var(--text-secondary)" }}>42 Harbour View Rd, Sydney</p>
              <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>$650,000 — Purchase</p>
            </div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              <span className="text-xs" style={{ color: "#93c5fd" }}>In Review</span>
            </div>
            <div className="space-y-2 mt-auto">
              {[
                { label: "Submitted", done: true },
                { label: "AI Assessment", done: true },
                { label: "Document Check", done: false },
                { label: "Final Decision", done: false },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-2">
                  {s.done ? (
                    <CheckCircle2 size={13} className="text-emerald-400 flex-shrink-0" />
                  ) : (
                    <Clock size={13} style={{ color: "var(--text-faint)" }} className="flex-shrink-0" />
                  )}
                  <span className="text-xs" style={{ color: s.done ? "#94a3b8" : "#475569" }}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-5 mb-6">
          {/* Rate Snapshot */}
          <div className="rounded border p-5" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-white text-sm">Rate Snapshot</h2>
              <Link href="/borrower/rates" className="text-xs flex items-center gap-1 hover:text-blue-300 transition-colors" style={{ color: "#3b82f6" }}>
                Compare <ArrowRight size={11} />
              </Link>
            </div>
            <div className="space-y-2">
              {rates.map((r) => (
                <div key={r.bank} className="flex items-center justify-between py-2 border-b last:border-0" style={{ borderColor: "var(--border)" }}>
                  <div className="flex items-center gap-2">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                      style={{ background: r.color + "30", color: r.color }}
                    >
                      {r.bank[0]}
                    </div>
                    <span className="text-xs text-white">{r.bank}</span>
                  </div>
                  <span className="text-sm font-bold" style={{ color: r.bank === "CBA" ? "#10b981" : "#94a3b8" }}>{r.rate}</span>
                </div>
              ))}
            </div>
            <p className="text-xs mt-3" style={{ color: "var(--text-faint)" }}>Variable, owner-occ · Updated today</p>
          </div>

          {/* Quick Actions */}
          <div className="rounded border p-5" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
            <h2 className="font-semibold text-white text-sm mb-4">Quick Actions</h2>
            <div className="space-y-2">
              {[
                { label: "New Application", icon: Plus, href: "/borrower/applications/new", gradient: true },
                { label: "Upload Documents", icon: Upload, href: "/borrower/documents", gradient: false },
                { label: "View All Rates", icon: TrendingUp, href: "/borrower/rates", gradient: false },
              ].map(({ label, icon: Icon, href, gradient }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center gap-3 p-3 rounded text-sm transition-all hover:opacity-90"
                  style={{
                    background: gradient ? "linear-gradient(135deg, #1d4ed8, #7c3aed)" : "var(--bg-panel)",
                    color: gradient ? "white" : "#94a3b8",
                    border: gradient ? "none" : "1px solid #1e2a3a",
                  }}
                >
                  <Icon size={15} />
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* AI Insight */}
          <div className="rounded border p-5" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb size={15} style={{ color: "#a78bfa" }} />
              <h2 className="font-semibold text-white text-sm">AI Tip for You</h2>
            </div>
            <div className="rounded p-4" style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.2)" }}>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                Based on your income, you may qualify for a lower rate if you reduce existing debt by{" "}
                <span className="font-semibold text-white">$8,000</span>. This could save you approximately{" "}
                <span className="font-semibold text-emerald-400">$47/month</span>.
              </p>
            </div>
            <Link
              href="/borrower/capacity"
              className="mt-3 text-xs flex items-center gap-1 hover:text-purple-300 transition-colors"
              style={{ color: "#8b5cf6" }}
            >
              Run capacity calculator <ArrowRight size={11} />
            </Link>
          </div>
        </div>
      </div>
    </BorrowerShell>
  );
}
