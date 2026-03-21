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
            <h1 className="text-2xl font-bold text-white mb-1">Applications</h1>
            <p style={{ color: "#64748b" }} className="text-sm">{mockApplications.length} total · AI-assessed in real time</p>
          </div>
          <Link
            href="/applications/new"
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-white transition-all hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}
          >
            <Plus size={15} />
            New Application
          </Link>
        </div>

        {/* Filters + Search */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex items-center gap-1 p-1 rounded-lg border" style={{ background: "#0d1117", borderColor: "#1e2a3a" }}>
            {filters.map(f => (
              <button
                key={f.value}
                className="px-3 py-1.5 rounded-md text-xs font-medium transition-all"
                style={{ background: "transparent", color: "#64748b" }}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex-1 relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#475569" }} />
            <input
              type="text"
              placeholder="Search applications..."
              className="w-full pl-9 pr-4 py-2 rounded-lg text-sm border outline-none"
              style={{ background: "#0d1117", borderColor: "#1e2a3a", color: "#94a3b8" }}
            />
          </div>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs border" style={{ background: "#0d1117", borderColor: "#1e2a3a", color: "#64748b" }}>
            <Filter size={13} />
            Filter
          </button>
        </div>

        {/* Table */}
        <div className="rounded-xl border overflow-hidden" style={{ background: "#0d1117", borderColor: "#1e2a3a" }}>
          <table className="w-full">
            <thead>
              <tr className="border-b" style={{ borderColor: "#1e2a3a" }}>
                {["Application", "Applicant", "Loan Amount", "LVR", "Risk Score", "Status", "Submitted", ""].map(h => (
                  <th key={h} className="text-left px-5 py-3.5 text-xs font-medium" style={{ color: "#475569" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: "#1e2a3a" }}>
              {mockApplications.map((app) => (
                <tr key={app.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-5 py-4">
                    <div>
                      <p className="text-sm font-mono font-medium" style={{ color: "#60a5fa" }}>{app.id}</p>
                      <p className="text-xs capitalize" style={{ color: "#475569" }}>{app.loanType}</p>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}>
                        {app.applicantName.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <p className="text-sm text-white font-medium">{app.applicantName}</p>
                        <p className="text-xs" style={{ color: "#475569" }}>{app.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-white">{formatCurrency(app.loanAmount)}</p>
                    <p className="text-xs" style={{ color: "#475569" }}>of {formatCurrency(app.propertyValue)}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`text-sm font-semibold ${app.lvr > 85 ? "text-red-400" : app.lvr > 80 ? "text-yellow-400" : "text-emerald-400"}`}>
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
                    <p className="text-sm" style={{ color: "#64748b" }}>{app.submittedAt}</p>
                  </td>
                  <td className="px-5 py-4">
                    <Link
                      href={`/applications/${app.id}`}
                      className="text-xs px-3 py-1.5 rounded-lg border transition-all hover:border-blue-500/50 hover:text-blue-400"
                      style={{ borderColor: "#1e2a3a", color: "#64748b" }}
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
