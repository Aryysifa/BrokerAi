"use client";

import BorrowerShell from "@/components/BorrowerShell";
import { CheckCircle2, Clock, Plus } from "lucide-react";
import Link from "next/link";

const myApplications = [
  {
    id: "APP-2024-001",
    address: "42 Harbour View Rd, Sydney NSW 2000",
    loanAmount: 650000,
    status: "in_review" as const,
    submitted: "2024-12-01",
    type: "Purchase",
  },
  {
    id: "APP-2024-003",
    address: "7 Rosewood Lane, Brisbane QLD 4000",
    loanAmount: 480000,
    status: "approved" as const,
    submitted: "2024-12-04",
    type: "Purchase",
  },
];

const statusConfig = {
  approved: { label: "Approved", color: "#10b981", bg: "rgba(16,185,129,0.1)", border: "rgba(16,185,129,0.3)", icon: CheckCircle2 },
  in_review: { label: "In Review", color: "#3b82f6", bg: "rgba(59,130,246,0.1)", border: "rgba(59,130,246,0.3)", icon: Clock },
  pending: { label: "Pending", color: "#f59e0b", bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.3)", icon: Clock },
};

export default function BorrowerApplicationsPage() {
  const approved = myApplications.filter((a) => a.status === "approved").length;
  const inReview = myApplications.filter((a) => a.status === "in_review").length;

  return (
    <BorrowerShell>
      <div className="p-8 max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>My Applications</h1>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>Track the status of your mortgage applications</p>
          </div>
          <Link
            href="/borrower/applications/new"
            className="flex items-center gap-2 px-4 py-2.5 rounded text-sm font-medium text-white transition-all hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}
          >
            <Plus size={15} />
            New Application
          </Link>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-3 gap-4 mb-7">
          {[
            { label: "Total Applications", value: myApplications.length, color: "#3b82f6" },
            { label: "Approved", value: approved, color: "#10b981" },
            { label: "In Review", value: inReview, color: "#f59e0b" },
          ].map((s) => (
            <div key={s.label} className="rounded border p-5" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
              <p className="text-xs mb-2" style={{ color: "var(--text-muted)" }}>{s.label}</p>
              <p className="text-3xl font-bold" style={{ color: s.color }}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="rounded border overflow-hidden" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
          <div className="px-5 py-4 border-b" style={{ borderColor: "var(--border)" }}>
            <h2 className="font-semibold text-white text-sm">Applications</h2>
          </div>
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)" }}>
                <th className="text-left px-5 py-3 text-xs font-medium" style={{ color: "var(--text-muted)" }}>Application ID</th>
                <th className="text-left px-4 py-3 text-xs font-medium" style={{ color: "var(--text-muted)" }}>Property</th>
                <th className="text-right px-4 py-3 text-xs font-medium" style={{ color: "var(--text-muted)" }}>Loan Amount</th>
                <th className="text-center px-4 py-3 text-xs font-medium" style={{ color: "var(--text-muted)" }}>Status</th>
                <th className="text-right px-4 py-3 text-xs font-medium" style={{ color: "var(--text-muted)" }}>Submitted</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {myApplications.map((app, i) => {
                const sc = statusConfig[app.status] ?? statusConfig.pending;
                const Icon = sc.icon;
                return (
                  <tr
                    key={app.id}
                    className="transition-colors hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
                    style={{ borderBottom: i < myApplications.length - 1 ? "1px solid #1e2a3a" : "none" }}
                  >
                    <td className="px-5 py-4">
                      <p className="text-sm font-mono font-medium text-blue-400">{app.id}</p>
                      <p className="text-xs mt-0.5" style={{ color: "var(--text-faint)" }}>{app.type}</p>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-sm text-white">{app.address}</p>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>${app.loanAmount.toLocaleString()}</p>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
                        style={{ background: sc.bg, color: sc.color, border: `1px solid ${sc.border}` }}
                      >
                        <Icon size={11} />
                        {sc.label}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right text-xs" style={{ color: "var(--text-muted)" }}>
                      {app.submitted}
                    </td>
                    <td className="px-4 py-4">
                      <Link
                        href={`/applications/${app.id}`}
                        className="px-3 py-1.5 rounded text-xs border transition-all hover:border-blue-500/50 hover:text-blue-400"
                        style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                      >
                        Track
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </BorrowerShell>
  );
}
