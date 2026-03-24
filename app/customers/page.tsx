import AppShell from "@/components/AppShell";
import {
  mockCustomers,
  formatCurrency,
  segmentColors,
  type CustomerProfile,
} from "@/lib/data";
import Link from "next/link";
import { UserPlus, Search, AlertTriangle, TrendingUp, TrendingDown, Minus } from "lucide-react";

function getInitials(firstName: string, lastName: string): string {
  return `${firstName[0]}${lastName[0]}`.toUpperCase();
}

function creditScoreColor(score: number): string {
  if (score >= 750) return "#10b981";
  if (score >= 680) return "#f59e0b";
  return "#ef4444";
}

function TrendIcon({ trend }: { trend: CustomerProfile["creditScoreTrend"] }) {
  if (trend === "improving") return <TrendingUp size={11} style={{ color: "#10b981" }} />;
  if (trend === "declining") return <TrendingDown size={11} style={{ color: "#ef4444" }} />;
  return <Minus size={11} style={{ color: "var(--text-muted)" }} />;
}

export default function CustomersPage() {
  return (
    <AppShell>
      <div className="p-6 max-w-screen-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>Customers</h1>
            <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
              {mockCustomers.length} profiles — borrower registry
            </p>
          </div>
          <button
            className="inline-flex items-center gap-2 px-4 py-2 rounded text-sm font-medium text-white"
            style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)", border: "1px solid rgba(124,58,237,0.3)" }}
          >
            <UserPlus size={14} />
            New Customer
          </button>
        </div>

        {/* Search + filter bar */}
        <div className="flex items-center gap-3 mb-5">
          <div
            className="flex items-center gap-2 px-3 py-2 rounded border flex-1 max-w-xs"
            style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
          >
            <Search size={13} style={{ color: "var(--text-muted)" }} />
            <input
              type="text"
              placeholder="Search customers..."
              className="bg-transparent text-xs outline-none flex-1"
              style={{ color: "var(--text-primary)" }}
              readOnly
            />
          </div>
          {/* Segment filter tabs */}
          <div className="flex items-center gap-1 border-b" style={{ borderColor: "var(--border)" }}>
            {["All", "Retail", "Premium", "Private"].map((tab) => (
              <button
                key={tab}
                className="px-3 py-2 text-xs font-medium transition-colors"
                style={{
                  color: tab === "All" ? "#93c5fd" : "#64748b",
                  borderBottom: tab === "All" ? "2px solid #3b82f6" : "2px solid transparent",
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="rounded border" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
          <table className="w-full text-xs">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)" }}>
                {[
                  "Customer",
                  "Segment",
                  "Credit Score",
                  "Employment",
                  "Income",
                  "Active Loans",
                  "Total Borrowed",
                  "Default History",
                  "Rel. Manager",
                  "Actions",
                ].map((col, i) => (
                  <th
                    key={i}
                    className="px-3 py-3 text-left font-semibold uppercase tracking-wider"
                    style={{ color: "var(--text-faint)", fontSize: "10px" }}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mockCustomers.map((cust) => (
                <tr
                  key={cust.id}
                  className="transition-colors hover:bg-black/[0.02] dark:hover:bg-white/5"
                  style={{ borderBottom: "1px solid var(--border)" }}
                >
                  {/* Customer */}
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                        style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}
                      >
                        {getInitials(cust.firstName, cust.lastName)}
                      </div>
                      <div>
                        <p className="font-semibold text-white text-xs">
                          {cust.firstName} {cust.lastName}
                        </p>
                        <p style={{ color: "var(--text-muted)", fontSize: "10px" }}>{cust.email}</p>
                        <p className="font-mono" style={{ color: "var(--text-faint)", fontSize: "10px" }}>{cust.id}</p>
                      </div>
                    </div>
                  </td>

                  {/* Segment */}
                  <td className="px-3 py-3">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border capitalize ${segmentColors[cust.segment]}`}
                    >
                      {cust.segment}
                    </span>
                  </td>

                  {/* Credit Score */}
                  <td className="px-3 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="font-bold font-mono text-sm"
                        style={{ color: creditScoreColor(cust.creditScore) }}
                      >
                        {cust.creditScore}
                      </span>
                      <TrendIcon trend={cust.creditScoreTrend} />
                    </div>
                  </td>

                  {/* Employment */}
                  <td className="px-3 py-3">
                    <p className="text-white text-xs">{cust.employerName}</p>
                    <p style={{ color: "var(--text-muted)", fontSize: "10px" }}>{cust.employmentType}</p>
                  </td>

                  {/* Income */}
                  <td className="px-3 py-3 whitespace-nowrap">
                    <span className="font-medium" style={{ color: "var(--text-primary)" }}>{formatCurrency(cust.annualIncome)}</span>
                    <p style={{ color: "var(--text-muted)", fontSize: "10px" }}>per annum</p>
                  </td>

                  {/* Active Loans */}
                  <td className="px-3 py-3 text-center">
                    <span
                      className="font-bold text-sm"
                      style={{ color: cust.activeLoans > 0 ? "#3b82f6" : "#64748b" }}
                    >
                      {cust.activeLoans}
                    </span>
                  </td>

                  {/* Total Borrowed */}
                  <td className="px-3 py-3 whitespace-nowrap">
                    {cust.totalBorrowed > 0 ? (
                      <span className="font-medium" style={{ color: "var(--text-primary)" }}>{formatCurrency(cust.totalBorrowed)}</span>
                    ) : (
                      <span style={{ color: "var(--text-muted)" }}>—</span>
                    )}
                  </td>

                  {/* Default History */}
                  <td className="px-3 py-3">
                    {cust.defaultHistory ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium" style={{ color: "#ef4444" }}>
                        <AlertTriangle size={11} />
                        Yes
                      </span>
                    ) : (
                      <span className="text-xs font-medium" style={{ color: "#10b981" }}>None</span>
                    )}
                  </td>

                  {/* Relationship Manager */}
                  <td className="px-3 py-3">
                    {cust.relationshipManager ? (
                      <span className="text-xs text-white">{cust.relationshipManager}</span>
                    ) : (
                      <span className="text-xs" style={{ color: "#f59e0b" }}>Unassigned</span>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="px-3 py-3">
                    <Link
                      href={`/customers/${cust.id}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded text-xs font-medium text-white transition-opacity hover:opacity-80"
                      style={{ background: "rgba(59,130,246,0.2)", border: "1px solid rgba(59,130,246,0.3)" }}
                    >
                      View Profile
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div
            className="flex items-center justify-between px-4 py-3 border-t"
            style={{ borderColor: "var(--border)" }}
          >
            <p className="text-xs" style={{ color: "var(--text-faint)" }}>
              Showing {mockCustomers.length} of {mockCustomers.length} customers
            </p>
            <div className="flex items-center gap-1">
              <button
                className="w-7 h-7 rounded text-xs font-medium"
                style={{
                  background: "rgba(59,130,246,0.15)",
                  color: "#93c5fd",
                  border: "1px solid rgba(59,130,246,0.3)",
                }}
              >
                1
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
