"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { notFound } from "next/navigation";
import AppShell from "@/components/AppShell";
import {
  mockCustomers,
  mockApplications,
  mockQueue,
  formatCurrency,
  segmentColors,
  statusColors,
  statusLabels,
  workflowStatusLabels,
  workflowStatusColors,
  type CustomerProfile,
} from "@/lib/data";
import Link from "next/link";
import {
  ArrowLeft,
  Mail,
  Phone,
  Calendar,
  MapPin,
  TrendingUp,
  TrendingDown,
  Minus,
  AlertTriangle,
  MessageSquare,
  FileText,
  ExternalLink,
  Building2,
  User,
} from "lucide-react";

function getInitials(firstName: string, lastName: string): string {
  return `${firstName[0]}${lastName[0]}`.toUpperCase();
}

function creditScoreColor(score: number): string {
  if (score >= 750) return "#10b981";
  if (score >= 680) return "#f59e0b";
  return "#ef4444";
}

function TrendIcon({ trend }: { trend: CustomerProfile["creditScoreTrend"] }) {
  if (trend === "improving") return <TrendingUp size={12} style={{ color: "#10b981" }} />;
  if (trend === "declining") return <TrendingDown size={12} style={{ color: "#ef4444" }} />;
  return <Minus size={12} style={{ color: "var(--text-muted)" }} />;
}

function trendColor(trend: CustomerProfile["creditScoreTrend"]): string {
  if (trend === "improving") return "#10b981";
  if (trend === "declining") return "#ef4444";
  return "#64748b";
}

function getCreditHistory(cust: CustomerProfile): number[] {
  const base = cust.creditScore;
  if (cust.creditScoreTrend === "improving") {
    return [base - 38, base - 30, base - 23, base - 17, base - 8, base];
  } else if (cust.creditScoreTrend === "declining") {
    return [base + 38, base + 30, base + 23, base + 17, base + 8, base];
  }
  return [base - 3, base + 2, base - 1, base + 3, base - 2, base];
}

const MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

type TabKey = "overview" | "applications" | "documents" | "notes";

const MOCK_DOCS = [
  { name: "Government-Issued ID (Passport)", status: "verified", date: "2024-12-01" },
  { name: "Proof of Address (Utility Bill)", status: "verified", date: "2024-12-01" },
  { name: "Employment Letter", status: "verified", date: "2024-12-02" },
  { name: "Last 3 Payslips", status: "verified", date: "2024-12-02" },
  { name: "6 Months Bank Statements", status: "verified", date: "2024-12-03" },
  { name: "Tax Return (FY2024)", status: "pending", date: "—" },
];

const MOCK_CUSTOMER_NOTES: Record<string, { author: string; role: string; content: string; date: string; internal: boolean }[]> = {
  "CUST-001": [
    { author: "Sarah K.", role: "Senior Underwriter", content: "Premium client with strong financial profile. Approved for $650k purchase loan at 6.24% p.a. Eligible for rate review in 12 months.", date: "2024-12-04", internal: true },
    { author: "James R.", role: "Credit Manager", content: "Client contacted by phone regarding settlement timeline. Advised 2–3 weeks. No concerns raised.", date: "2024-12-03", internal: false },
  ],
  "CUST-002": [
    { author: "James R.", role: "Credit Manager", content: "Self-employed client — variable income. Investment loan under credit assessment. Waiting on FY2024 tax returns before proceeding.", date: "2024-12-03", internal: true },
  ],
  "CUST-003": [
    { author: "Sarah K.", role: "Senior Underwriter", content: "Exceptional credit profile. Fast-tracked for same-day approval. Priority client in premium segment.", date: "2024-12-04", internal: true },
  ],
  "CUST-004": [
    { author: "System", role: "Automated", content: "Application APP-2024-004 declined due to multiple risk factors. Default history noted on file.", date: "2024-11-28", internal: false },
  ],
  "CUST-005": [
    { author: "Sarah K.", role: "Senior Underwriter", content: "New premium client onboarded via Apex Finance Group. Application pending initial assessment. Strong financials.", date: "2024-12-05", internal: true },
  ],
};

function CustomerProfileContent({ customerId }: { customerId: string }) {
  const searchParams = useSearchParams();
  const activeTab = (searchParams.get("tab") as TabKey) || "overview";

  const cust = mockCustomers.find((c) => c.id === customerId);
  if (!cust) notFound();

  const creditHistory = getCreditHistory(cust);
  const maxScore = Math.max(...creditHistory);
  const minScore = Math.min(...creditHistory);
  const range = maxScore - minScore || 1;

  // Match applications by name
  const custApps = mockApplications.filter(
    (a) => a.applicantName === `${cust.firstName} ${cust.lastName}`
  );
  const custQueue = mockQueue.filter((a) =>
    cust.applicationIds.includes(a.id)
  );

  const dti = cust.annualIncome > 0
    ? (((cust.totalBorrowed * 0.05) / cust.annualIncome) * 100).toFixed(1)
    : "—";

  const notes = MOCK_CUSTOMER_NOTES[cust.id] ?? [];

  const tabs: { key: TabKey; label: string }[] = [
    { key: "overview", label: "Overview" },
    { key: "applications", label: `Applications (${custApps.length})` },
    { key: "documents", label: "Documents" },
    { key: "notes", label: `Notes (${notes.length})` },
  ];

  return (
    <AppShell>
      <div className="p-6 max-w-screen-2xl mx-auto">
        {/* Back link */}
        <Link
          href="/customers"
          className="inline-flex items-center gap-1.5 text-xs mb-4 transition-colors hover:opacity-80"
          style={{ color: "var(--text-muted)" }}
        >
          <ArrowLeft size={13} />
          Back to Customers
        </Link>

        {/* Header card */}
        <div
          className="rounded border p-5 mb-5"
          style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold text-white flex-shrink-0"
                style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}
              >
                {getInitials(cust.firstName, cust.lastName)}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>
                    {cust.firstName} {cust.lastName}
                  </h1>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border capitalize ${segmentColors[cust.segment]}`}
                  >
                    {cust.segment}
                  </span>
                  <span
                    className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold border font-mono"
                    style={{ color: creditScoreColor(cust.creditScore), borderColor: creditScoreColor(cust.creditScore) + "44", background: creditScoreColor(cust.creditScore) + "15" }}
                  >
                    {cust.creditScore}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs" style={{ color: "var(--text-muted)" }}>
                  <span className="flex items-center gap-1"><Mail size={11} />{cust.email}</span>
                  <span className="flex items-center gap-1"><Phone size={11} />{cust.phone}</span>
                  <span className="flex items-center gap-1"><Calendar size={11} />{cust.dateOfBirth}</span>
                  <span className="flex items-center gap-1"><MapPin size={11} />{cust.address}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={`/applications`}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded text-xs font-medium text-white transition-opacity hover:opacity-80"
                style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}
              >
                <FileText size={12} />
                New Application
              </Link>
              <button
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded text-xs font-medium transition-opacity hover:opacity-80"
                style={{ background: "var(--bg-panel)", border: "1px solid var(--border)", color: "var(--text-secondary)" }}
              >
                <User size={12} />
                Edit Profile
              </button>
            </div>
          </div>
        </div>

        {/* Two-column layout */}
        <div className="flex gap-5">
          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Tabs */}
            <div className="flex items-center gap-1 border-b mb-0" style={{ borderColor: "var(--border)" }}>
              {tabs.map((tab) => (
                <Link
                  key={tab.key}
                  href={`/customers/${cust.id}?tab=${tab.key}`}
                  className="px-4 py-2.5 text-xs font-medium transition-colors"
                  style={{
                    color: activeTab === tab.key ? "#93c5fd" : "#64748b",
                    borderBottom: activeTab === tab.key ? "2px solid #3b82f6" : "2px solid transparent",
                  }}
                >
                  {tab.label}
                </Link>
              ))}
            </div>

            <div
              className="rounded-b-xl border border-t-0 p-5"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
            >
              {/* ── Overview Tab ── */}
              {activeTab === "overview" && (
                <div className="space-y-5">
                  {/* Financial Snapshot */}
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--text-faint)" }}>Financial Snapshot</p>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { label: "Annual Income", value: formatCurrency(cust.annualIncome), color: "#10b981" },
                        { label: "Credit Score", value: cust.creditScore.toString(), color: creditScoreColor(cust.creditScore) },
                        { label: "Est. DTI Ratio", value: cust.totalBorrowed > 0 ? `${dti}%` : "N/A", color: "#3b82f6" },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="rounded border p-3"
                          style={{ background: "var(--bg-panel)", borderColor: "var(--border)" }}
                        >
                          <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>{item.label}</p>
                          <p className="text-xl font-bold font-mono" style={{ color: item.color }}>{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Employment Details */}
                  <div
                    className="rounded border p-4"
                    style={{ background: "var(--bg-panel)", borderColor: "var(--border)" }}
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--text-faint)" }}>Employment Details</p>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-xs mb-0.5" style={{ color: "var(--text-muted)" }}>Employer</p>
                        <p className="text-sm font-medium text-white flex items-center gap-1.5">
                          <Building2 size={12} style={{ color: "#3b82f6" }} />
                          {cust.employerName}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs mb-0.5" style={{ color: "var(--text-muted)" }}>Employment Type</p>
                        <p className="text-sm font-medium text-white">{cust.employmentType}</p>
                      </div>
                      <div>
                        <p className="text-xs mb-0.5" style={{ color: "var(--text-muted)" }}>Estimated Tenure</p>
                        <p className="text-sm font-medium text-white">5 years</p>
                      </div>
                      <div>
                        <p className="text-xs mb-0.5" style={{ color: "var(--text-muted)" }}>Current Address</p>
                        <p className="text-sm font-medium text-white">{cust.address}</p>
                      </div>
                    </div>
                  </div>

                  {/* Credit Score Trend */}
                  <div
                    className="rounded border p-4"
                    style={{ background: "var(--bg-panel)", borderColor: "var(--border)" }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>Credit Score Trend</p>
                      <span className="text-xs flex items-center gap-1" style={{ color: trendColor(cust.creditScoreTrend) }}>
                        <TrendIcon trend={cust.creditScoreTrend} />
                        {cust.creditScoreTrend.charAt(0).toUpperCase() + cust.creditScoreTrend.slice(1)}
                      </span>
                    </div>
                    <div className="flex items-end gap-1.5 h-16">
                      {creditHistory.map((score, i) => {
                        const heightPct = ((score - minScore) / range) * 60 + 20;
                        return (
                          <div key={i} className="flex-1 flex flex-col items-center gap-1">
                            <span className="text-xs font-mono" style={{ color: "var(--text-muted)", fontSize: "9px" }}>{score}</span>
                            <div
                              className="w-full rounded-t"
                              style={{
                                height: `${heightPct}%`,
                                background: i === 5
                                  ? creditScoreColor(score)
                                  : `${creditScoreColor(score)}60`,
                                minHeight: "8px",
                              }}
                            />
                            <span className="text-xs" style={{ color: "var(--text-faint)", fontSize: "9px" }}>{MONTHS[i]}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* ── Applications Tab ── */}
              {activeTab === "applications" && (
                <div>
                  {custApps.length === 0 ? (
                    <div className="text-center py-12">
                      <FileText size={32} className="mx-auto mb-3" style={{ color: "#334155" }} />
                      <p className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>No applications on file</p>
                      <p className="text-xs mt-1" style={{ color: "var(--text-faint)" }}>Create a new application to get started.</p>
                    </div>
                  ) : (
                    <table className="w-full text-xs">
                      <thead>
                        <tr style={{ borderBottom: "1px solid var(--border)" }}>
                          {["ID", "Amount", "Type", "Status", "Submitted", "Actions"].map((col) => (
                            <th
                              key={col}
                              className="pb-2 text-left font-semibold uppercase tracking-wider"
                              style={{ color: "var(--text-faint)", fontSize: "10px" }}
                            >
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {custApps.map((app) => {
                          const queueItem = custQueue.find((q) => q.id === app.id);
                          return (
                            <tr
                              key={app.id}
                              className="hover:bg-black/[0.02] dark:hover:bg-white/5 transition-colors"
                              style={{ borderBottom: "1px solid var(--border)" }}
                            >
                              <td className="py-2.5 pr-3">
                                <span className="font-mono font-semibold" style={{ color: "#3b82f6" }}>{app.id}</span>
                              </td>
                              <td className="py-2.5 pr-3 font-medium "style={{ color: "var(--text-primary)" }}>{formatCurrency(app.loanAmount)}</td>
                              <td className="py-2.5 pr-3 capitalize" style={{ color: "var(--text-secondary)" }}>{app.loanType}</td>
                              <td className="py-2.5 pr-3">
                                {queueItem ? (
                                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${workflowStatusColors[queueItem.workflowStatus]}`}>
                                    {workflowStatusLabels[queueItem.workflowStatus]}
                                  </span>
                                ) : (
                                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${statusColors[app.status]}`}>
                                    {statusLabels[app.status]}
                                  </span>
                                )}
                              </td>
                              <td className="py-2.5 pr-3" style={{ color: "var(--text-muted)" }}>{app.submittedAt}</td>
                              <td className="py-2.5">
                                <Link
                                  href={`/applications/${app.id}`}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-opacity hover:opacity-80"
                                  style={{ background: "rgba(59,130,246,0.15)", color: "#93c5fd", border: "1px solid rgba(59,130,246,0.3)" }}
                                >
                                  <ExternalLink size={10} />
                                  Open
                                </Link>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  )}
                </div>
              )}

              {/* ── Documents Tab ── */}
              {activeTab === "documents" && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--text-faint)" }}>Customer Documents</p>
                  {MOCK_DOCS.map((doc, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between px-3 py-2.5 rounded border"
                      style={{ background: "var(--bg-panel)", borderColor: "var(--border)" }}
                    >
                      <div className="flex items-center gap-2.5">
                        <FileText size={13} style={{ color: doc.status === "verified" ? "#10b981" : "#f59e0b" }} />
                        <span className="text-xs text-white">{doc.name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs" style={{ color: "var(--text-muted)" }}>{doc.date}</span>
                        <span
                          className="text-xs px-2 py-0.5 rounded-full font-medium capitalize"
                          style={{
                            color: doc.status === "verified" ? "#10b981" : "#f59e0b",
                            background: doc.status === "verified" ? "rgba(16,185,129,0.1)" : "rgba(245,158,11,0.1)",
                          }}
                        >
                          {doc.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* ── Notes Tab ── */}
              {activeTab === "notes" && (
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--text-faint)" }}>Notes Feed</p>
                  {notes.length === 0 ? (
                    <p className="text-xs text-center py-8" style={{ color: "var(--text-muted)" }}>No notes on file.</p>
                  ) : (
                    notes.map((note, i) => (
                      <div
                        key={i}
                        className="rounded border p-3"
                        style={{
                          background: "var(--bg-panel)",
                          borderColor: note.internal ? "rgba(59,130,246,0.25)" : "#1e2a3a",
                          borderLeft: note.internal ? "3px solid #3b82f6" : "3px solid #1e2a3a",
                        }}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-white">{note.author}</span>
                            <span className="text-xs" style={{ color: "var(--text-muted)" }}>·</span>
                            <span className="text-xs" style={{ color: "var(--text-muted)" }}>{note.role}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            {note.internal && (
                              <span className="text-xs px-1.5 py-0.5 rounded font-medium" style={{ color: "#3b82f6", background: "rgba(59,130,246,0.1)" }}>
                                Internal
                              </span>
                            )}
                            <span className="text-xs" style={{ color: "var(--text-faint)" }}>{note.date}</span>
                          </div>
                        </div>
                        <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>{note.content}</p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right panel */}
          <div className="w-72 flex-shrink-0 space-y-4">
            {/* Quick Stats */}
            <div
              className="rounded border p-4"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--text-faint)" }}>Quick Stats</p>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>Credit Score</span>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold font-mono text-sm" style={{ color: creditScoreColor(cust.creditScore) }}>{cust.creditScore}</span>
                    <TrendIcon trend={cust.creditScoreTrend} />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>Annual Income</span>
                  <span className="text-xs font-medium text-white">{formatCurrency(cust.annualIncome)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>Active Loans</span>
                  <span className="text-xs font-bold" style={{ color: cust.activeLoans > 0 ? "#3b82f6" : "#64748b" }}>
                    {cust.activeLoans}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>Total Borrowed</span>
                  <span className="text-xs font-medium text-white">
                    {cust.totalBorrowed > 0 ? formatCurrency(cust.totalBorrowed) : "—"}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: "var(--border)" }}>
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>Default History</span>
                  {cust.defaultHistory ? (
                    <span className="inline-flex items-center gap-1 text-xs font-medium" style={{ color: "#ef4444" }}>
                      <AlertTriangle size={11} />
                      Yes
                    </span>
                  ) : (
                    <span className="text-xs font-medium" style={{ color: "#10b981" }}>None</span>
                  )}
                </div>
              </div>
            </div>

            {/* Relationship Manager */}
            <div
              className="rounded border p-4"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--text-faint)" }}>Relationship Manager</p>
              {cust.relationshipManager ? (
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                    style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}
                  >
                    {cust.relationshipManager.split(" ").map((n) => n[0]).join("").toUpperCase()}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-white">{cust.relationshipManager}</p>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>Senior Underwriter</p>
                  </div>
                </div>
              ) : (
                <p className="text-xs" style={{ color: "#f59e0b" }}>Unassigned</p>
              )}
              <button
                className="mt-3 w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded text-xs font-medium transition-opacity hover:opacity-80"
                style={{ background: "var(--bg-panel)", border: "1px solid var(--border)", color: "var(--text-secondary)" }}
              >
                <MessageSquare size={12} />
                Send Message
              </button>
            </div>

            {/* Risk Summary */}
            <div
              className="rounded border p-4"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--text-faint)" }}>Risk Summary</p>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>Segment</span>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border capitalize ${segmentColors[cust.segment]}`}>
                    {cust.segment}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>Employment</span>
                  <span className="text-xs text-white">{cust.employmentType}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>Onboarded</span>
                  <span className="text-xs text-white">{cust.onboardedAt}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>Customer ID</span>
                  <span className="text-xs font-mono" style={{ color: "#3b82f6" }}>{cust.id}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

export default function CustomerProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = React.use(params as unknown as Promise<{ id: string }>);
  return <CustomerProfileContent customerId={resolvedParams.id} />;
}
