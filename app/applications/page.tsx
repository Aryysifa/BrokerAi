import AppShell from "@/components/AppShell";
import { mockApplications, formatCurrency, ApplicationStatus } from "@/lib/data";
import StatusBadge from "@/components/StatusBadge";
import RiskBadge from "@/components/RiskBadge";
import Link from "next/link";
import { Plus, Search, Filter } from "lucide-react";

const filters: { label: string; value: ApplicationStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "In Review", value: "in_review" },
  { label: "Approved", value: "approved" },
  { label: "Declined", value: "declined" },
  { label: "Referred", value: "referred" },
];

export default function ApplicationsPage() {
  return (
    <AppShell>
      <div className="p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>Applications</h1>
            <p style={{ color: "var(--text-muted)" }} className="text-sm">{mockApplications.length} total · AI-assessed in real time</p>
          </div>
          <Link
            href="/applications/new"
            className="flex items-center gap-2 px-4 py-2.5 rounded text-sm font-medium text-white transition-all hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}
          >
            <Plus size={15} />
            New Application
          </Link>
        </div>

        {/* Filters + Search */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex items-center gap-1 p-1 rounded border" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
            {filters.map(f => (
              <button
                key={f.value}
                className="px-3 py-1.5 rounded text-xs font-medium transition-all"
                style={{ background: "transparent", color: "var(--text-muted)" }}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex-1 relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--text-faint)" }} />
            <input
              type="text"
              placeholder="Search applications..."
              className="w-full pl-9 pr-4 py-2 rounded text-sm border outline-none"
              style={{ background: "var(--bg-input)", borderColor: "var(--border)", color: "var(--text-primary)" }}
            />
          </div>
          <button className="flex items-center gap-2 px-3 py-2 rounded text-xs border" style={{ background: "var(--bg-card)", borderColor: "var(--border)", color: "var(--text-muted)" }}>
            <Filter size={13} />
            Filter
          </button>
        </div>

        {/* Table */}
        <div className="rounded border overflow-hidden" style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow)" }}>
          <table className="w-full">
            <thead>
              <tr className="border-b" style={{ borderColor: "var(--border)", background: "var(--bg-panel)" }}>
                {["Application", "Applicant", "Loan Amount", "LVR", "Risk Score", "Status", "Submitted", ""].map(h => (
                  <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: "var(--border)" }}>
              {mockApplications.map((app) => (
                <tr key={app.id} className="hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors">
                  <td className="px-5 py-4">
                    <div>
                      <p className="text-sm font-mono font-medium" style={{ color: "#3b82f6" }}>{app.id}</p>
                      <p className="text-xs capitalize" style={{ color: "var(--text-faint)" }}>{app.loanType}</p>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}>
                        {app.applicantName.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{app.applicantName}</p>
                        <p className="text-xs" style={{ color: "var(--text-faint)" }}>{app.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{formatCurrency(app.loanAmount)}</p>
                    <p className="text-xs" style={{ color: "var(--text-faint)" }}>of {formatCurrency(app.propertyValue)}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`text-sm font-semibold ${app.lvr > 85 ? "text-red-400" : app.lvr > 80 ? "text-yellow-400" : "text-emerald-500"}`}>
                      {app.lvr}%
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <RiskBadge score={app.riskScore} size="sm" />
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={app.status} />
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-sm" style={{ color: "var(--text-muted)" }}>{app.submittedAt}</p>
                  </td>
                  <td className="px-5 py-4">
                    <Link
                      href={`/applications/${app.id}`}
                      className="text-xs px-3 py-1.5 rounded border transition-all hover:border-blue-500/50 hover:text-blue-500"
                      style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                    >
                      Review
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}
