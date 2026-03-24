"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";
import {
  monthlyReportData,
  mockBrokers,
  formatCurrency,
  tierColors,
  accreditationColors,
} from "@/lib/data";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import { Download, Brain, CheckCircle, AlertCircle, Clock } from "lucide-react";

type ReportType =
  | "portfolio_summary"
  | "application_volume"
  | "default_arrears"
  | "broker_performance"
  | "compliance";

const REPORT_TABS: { key: ReportType; label: string }[] = [
  { key: "portfolio_summary", label: "Portfolio Summary" },
  { key: "application_volume", label: "Application Volume" },
  { key: "default_arrears", label: "Default & Arrears" },
  { key: "broker_performance", label: "Broker Performance" },
  { key: "compliance", label: "Compliance" },
];

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded border p-3" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
        <p className="text-xs font-medium text-white mb-2">{label}</p>
        {payload.map((p, i) => (
          <p key={i} className="text-xs" style={{ color: p.color }}>
            {p.name}:{" "}
            {typeof p.value === "number" && p.name === "Volume"
              ? `$${(p.value / 1_000_000).toFixed(1)}M`
              : p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

function defaultRateColor(rate: number): string {
  if (rate < 1) return "#10b981";
  if (rate <= 2) return "#f59e0b";
  return "#ef4444";
}

function formatVolume(v: number): string {
  if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(1)}M`;
  return formatCurrency(v);
}

// Totals
const totalVolume = monthlyReportData.reduce((s, m) => s + m.volume, 0);
const totalSettled = monthlyReportData.reduce((s, m) => s + m.settlements, 0);
const avgApprovalRate = (
  monthlyReportData.reduce((s, m) => s + (m.approvals / m.lodgements) * 100, 0) /
  monthlyReportData.length
).toFixed(1);
const avgDefaultRate = (
  monthlyReportData.reduce((s, m) => s + m.defaultRate, 0) / monthlyReportData.length
).toFixed(2);

const COMPLIANCE_ITEMS = [
  { req: "AML/CTF Policy Review", status: "Compliant", lastReviewed: "2024-10-01", nextReview: "2025-04-01", owner: "Risk Team" },
  { req: "Responsible Lending Assessment", status: "Compliant", lastReviewed: "2024-11-15", nextReview: "2025-05-15", owner: "Credit Team" },
  { req: "APRA Prudential Standards (APS 220)", status: "Compliant", lastReviewed: "2024-09-01", nextReview: "2025-03-01", owner: "Risk Team" },
  { req: "Privacy Policy (APPs)", status: "Under Review", lastReviewed: "2024-08-01", nextReview: "2025-02-01", owner: "Legal" },
  { req: "Fair Lending Assessment", status: "Compliant", lastReviewed: "2024-10-15", nextReview: "2025-04-15", owner: "Compliance Team" },
];

const ARREARS_BUCKETS = [
  { bucket: "30 Days", count: 8, color: "#f59e0b" },
  { bucket: "60 Days", count: 3, color: "#f97316" },
  { bucket: "90 Days+", count: 1, color: "#ef4444" },
];

const LOAN_TYPE_BREAKDOWN = [
  { type: "Purchase", pct: 60, color: "#3b82f6" },
  { type: "Refinance", pct: 25, color: "#8b5cf6" },
  { type: "Investment", pct: 15, color: "#06b6d4" },
];

const defaultArrearsData = monthlyReportData.map((m, i, arr) => {
  const defaults = Math.round(m.approvals * (m.defaultRate / 100));
  const prior = i > 0 ? arr[i - 1].defaultRate : m.defaultRate;
  const change = (m.defaultRate - prior).toFixed(2);
  return { ...m, defaults, change: parseFloat(change) };
});

export default function ReportsPage() {
  const [activeReport, setActiveReport] = useState<ReportType>("portfolio_summary");

  return (
    <AppShell>
      <div className="p-6 max-w-screen-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>Reports</h1>
            <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
              Jul – Dec 2024 · Lending analytics and compliance reporting
            </p>
          </div>
          <button
            className="inline-flex items-center gap-2 px-4 py-2 rounded text-sm font-medium transition-opacity hover:opacity-80"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-secondary)" }}
          >
            <Download size={14} />
            Export
          </button>
        </div>

        <div className="flex gap-5">
          {/* Left nav */}
          <div
            className="w-52 flex-shrink-0 rounded border p-2 h-fit"
            style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
          >
            {REPORT_TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveReport(tab.key)}
                className="w-full text-left px-3 py-2.5 rounded text-xs font-medium transition-all mb-0.5"
                style={{
                  background: activeReport === tab.key ? "rgba(29,78,216,0.15)" : "transparent",
                  color: activeReport === tab.key ? "#93c5fd" : "#64748b",
                  border: activeReport === tab.key ? "1px solid rgba(29,78,216,0.25)" : "1px solid transparent",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Report content */}
          <div className="flex-1 min-w-0">

            {/* ── Portfolio Summary ── */}
            {activeReport === "portfolio_summary" && (
              <div className="space-y-5">
                {/* KPIs */}
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { label: "Total Volume", value: formatVolume(totalVolume), color: "#3b82f6" },
                    { label: "Total Settled", value: totalSettled.toString(), color: "#10b981" },
                    { label: "Avg Approval Rate", value: `${avgApprovalRate}%`, color: "#8b5cf6" },
                    { label: "Avg Default Rate", value: `${avgDefaultRate}%`, color: "#f59e0b" },
                  ].map((k) => (
                    <div
                      key={k.label}
                      className="rounded border px-4 py-3"
                      style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
                    >
                      <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>{k.label}</p>
                      <p className="text-xl font-bold font-mono" style={{ color: k.color }}>{k.value}</p>
                    </div>
                  ))}
                </div>

                {/* Chart */}
                <div
                  className="rounded border p-5"
                  style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
                >
                  <h3 className="text-sm font-semibold  mb-4">Lodgements vs Approvals vs Settlements</h3>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={monthlyReportData} barGap={4}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                      <XAxis dataKey="month" tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="lodgements" name="Lodgements" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                      <Bar dataKey="approvals" name="Approvals" fill="#10b981" radius={[3, 3, 0, 0]} />
                      <Bar dataKey="settlements" name="Settlements" fill="#8b5cf6" radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Data table */}
                <div
                  className="rounded border"
                  style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
                >
                  <div className="px-4 py-3 border-b" style={{ borderColor: "var(--border)" }}>
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>Monthly Breakdown</p>
                  </div>
                  <table className="w-full text-xs">
                    <thead>
                      <tr style={{ borderBottom: "1px solid var(--border)" }}>
                        {["Month", "Lodgements", "Approvals", "Declines", "Settlements", "Volume", "Avg Loan", "Default Rate"].map((col) => (
                          <th key={col} className="px-4 py-2.5 text-left font-semibold uppercase tracking-wider" style={{ color: "var(--text-faint)", fontSize: "10px" }}>
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {monthlyReportData.map((row) => (
                        <tr key={row.month} className="hover:bg-black/[0.02] dark:hover:bg-white/5 transition-colors" style={{ borderBottom: "1px solid var(--border)" }}>
                          <td className="px-4 py-2.5 font-medium "style={{ color: "var(--text-primary)" }}>{row.month}</td>
                          <td className="px-4 py-2.5" style={{ color: "#3b82f6" }}>{row.lodgements}</td>
                          <td className="px-4 py-2.5" style={{ color: "#10b981" }}>{row.approvals}</td>
                          <td className="px-4 py-2.5" style={{ color: "#ef4444" }}>{row.declines}</td>
                          <td className="px-4 py-2.5" style={{ color: "#8b5cf6" }}>{row.settlements}</td>
                          <td className="px-4 py-2.5 font-medium "style={{ color: "var(--text-primary)" }}>{formatVolume(row.volume)}</td>
                          <td className="px-4 py-2.5" style={{ color: "var(--text-secondary)" }}>{formatCurrency(row.avgLoanSize)}</td>
                          <td className="px-4 py-2.5 font-mono" style={{ color: defaultRateColor(row.defaultRate) }}>{row.defaultRate}%</td>
                        </tr>
                      ))}
                      {/* Totals row */}
                      <tr style={{ background: "var(--bg-panel)", borderTop: "1px solid var(--border)" }}>
                        <td className="px-4 py-2.5 font-bold "style={{ color: "var(--text-primary)" }}>Total</td>
                        <td className="px-4 py-2.5 font-bold" style={{ color: "#3b82f6" }}>
                          {monthlyReportData.reduce((s, m) => s + m.lodgements, 0)}
                        </td>
                        <td className="px-4 py-2.5 font-bold" style={{ color: "#10b981" }}>
                          {monthlyReportData.reduce((s, m) => s + m.approvals, 0)}
                        </td>
                        <td className="px-4 py-2.5 font-bold" style={{ color: "#ef4444" }}>
                          {monthlyReportData.reduce((s, m) => s + m.declines, 0)}
                        </td>
                        <td className="px-4 py-2.5 font-bold" style={{ color: "#8b5cf6" }}>
                          {totalSettled}
                        </td>
                        <td className="px-4 py-2.5 font-bold "style={{ color: "var(--text-primary)" }}>{formatVolume(totalVolume)}</td>
                        <td className="px-4 py-2.5 font-bold" style={{ color: "var(--text-secondary)" }}>
                          {formatCurrency(Math.round(monthlyReportData.reduce((s, m) => s + m.avgLoanSize, 0) / monthlyReportData.length))}
                        </td>
                        <td className="px-4 py-2.5 font-bold font-mono" style={{ color: "#f59e0b" }}>{avgDefaultRate}%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ── Application Volume ── */}
            {activeReport === "application_volume" && (
              <div className="space-y-5">
                {/* Area chart */}
                <div
                  className="rounded border p-5"
                  style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
                >
                  <h3 className="text-sm font-semibold  mb-4">Monthly Volume Trend</h3>
                  <ResponsiveContainer width="100%" height={220}>
                    <AreaChart data={monthlyReportData}>
                      <defs>
                        <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                      <XAxis dataKey="month" tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis
                        tick={{ fill: "#475569", fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(v: number) => `$${(v / 1_000_000).toFixed(0)}M`}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Area type="monotone" dataKey="volume" name="Volume" stroke="#3b82f6" fill="url(#volGrad)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Breakdown by loan type */}
                <div
                  className="rounded border p-5"
                  style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
                >
                  <h3 className="text-sm font-semibold  mb-4">Breakdown by Loan Type</h3>
                  <div className="space-y-3">
                    {LOAN_TYPE_BREAKDOWN.map((item) => (
                      <div key={item.type}>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-xs" style={{ color: "var(--text-secondary)" }}>{item.type}</span>
                          <span className="text-xs font-semibold" style={{ color: item.color }}>{item.pct}%</span>
                        </div>
                        <div className="h-2.5 rounded-full" style={{ background: "#1e2a3a" }}>
                          <div
                            className="h-2.5 rounded-full"
                            style={{ width: `${item.pct}%`, background: item.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Volume table */}
                <div
                  className="rounded border"
                  style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
                >
                  <div className="px-4 py-3 border-b" style={{ borderColor: "var(--border)" }}>
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>Volume by Month</p>
                  </div>
                  <table className="w-full text-xs">
                    <thead>
                      <tr style={{ borderBottom: "1px solid var(--border)" }}>
                        {["Month", "Lodgements", "Volume", "Avg Loan Size", "Settlements"].map((col) => (
                          <th key={col} className="px-4 py-2.5 text-left font-semibold uppercase tracking-wider" style={{ color: "var(--text-faint)", fontSize: "10px" }}>
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {monthlyReportData.map((row) => (
                        <tr key={row.month} className="hover:bg-black/[0.02] dark:hover:bg-white/5 transition-colors" style={{ borderBottom: "1px solid var(--border)" }}>
                          <td className="px-4 py-2.5 font-medium "style={{ color: "var(--text-primary)" }}>{row.month}</td>
                          <td className="px-4 py-2.5" style={{ color: "#3b82f6" }}>{row.lodgements}</td>
                          <td className="px-4 py-2.5 font-medium "style={{ color: "var(--text-primary)" }}>{formatVolume(row.volume)}</td>
                          <td className="px-4 py-2.5" style={{ color: "var(--text-secondary)" }}>{formatCurrency(row.avgLoanSize)}</td>
                          <td className="px-4 py-2.5" style={{ color: "#8b5cf6" }}>{row.settlements}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ── Default & Arrears ── */}
            {activeReport === "default_arrears" && (
              <div className="space-y-5">
                {/* AI Insight */}
                <div
                  className="rounded border p-4 flex items-start gap-3"
                  style={{ background: "rgba(59,130,246,0.05)", borderColor: "rgba(59,130,246,0.3)" }}
                >
                  <Brain size={16} style={{ color: "#3b82f6", flexShrink: 0, marginTop: 1 }} />
                  <p className="text-xs leading-relaxed" style={{ color: "#93c5fd" }}>
                    The model predicts default rates will continue declining based on recent criteria refinements applied in Q4 2024.
                  </p>
                </div>

                {/* Default table */}
                <div
                  className="rounded border"
                  style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
                >
                  <div className="px-4 py-3 border-b" style={{ borderColor: "var(--border)" }}>
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>Default Rate by Month</p>
                  </div>
                  <table className="w-full text-xs">
                    <thead>
                      <tr style={{ borderBottom: "1px solid var(--border)" }}>
                        {["Month", "Approvals", "Est. Defaults", "Default Rate", "Change vs Prior"].map((col) => (
                          <th key={col} className="px-4 py-2.5 text-left font-semibold uppercase tracking-wider" style={{ color: "var(--text-faint)", fontSize: "10px" }}>
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {defaultArrearsData.map((row, i) => (
                        <tr key={row.month} className="hover:bg-black/[0.02] dark:hover:bg-white/5 transition-colors" style={{ borderBottom: "1px solid var(--border)" }}>
                          <td className="px-4 py-2.5 font-medium "style={{ color: "var(--text-primary)" }}>{row.month}</td>
                          <td className="px-4 py-2.5" style={{ color: "#10b981" }}>{row.approvals}</td>
                          <td className="px-4 py-2.5 font-mono" style={{ color: "#ef4444" }}>{row.defaults}</td>
                          <td className="px-4 py-2.5 font-mono font-bold" style={{ color: defaultRateColor(row.defaultRate) }}>
                            {row.defaultRate}%
                          </td>
                          <td className="px-4 py-2.5 font-mono">
                            {i === 0 ? (
                              <span style={{ color: "var(--text-muted)" }}>—</span>
                            ) : row.change < 0 ? (
                              <span style={{ color: "#10b981" }}>{row.change}%</span>
                            ) : row.change > 0 ? (
                              <span style={{ color: "#ef4444" }}>+{row.change}%</span>
                            ) : (
                              <span style={{ color: "var(--text-muted)" }}>0%</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Arrears buckets */}
                <div
                  className="rounded border p-5"
                  style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
                >
                  <h3 className="text-sm font-semibold  mb-4">Current Arrears Buckets</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {ARREARS_BUCKETS.map((bucket) => (
                      <div
                        key={bucket.bucket}
                        className="rounded border p-3 text-center"
                        style={{ background: "var(--bg-panel)", borderColor: `${bucket.color}30` }}
                      >
                        <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>{bucket.bucket}</p>
                        <p className="text-3xl font-bold" style={{ color: bucket.color }}>{bucket.count}</p>
                        <p className="text-xs mt-1" style={{ color: "var(--text-faint)" }}>loans</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ── Broker Performance ── */}
            {activeReport === "broker_performance" && (
              <div className="space-y-5">
                <div
                  className="rounded border"
                  style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
                >
                  <div className="px-4 py-3 border-b flex items-center justify-between" style={{ borderColor: "var(--border)" }}>
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>Broker Leaderboard</p>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>Sorted by settled volume</p>
                  </div>
                  <table className="w-full text-xs">
                    <thead>
                      <tr style={{ borderBottom: "1px solid var(--border)" }}>
                        {["Broker", "Company", "Tier", "Lodged", "Approval %", "Default Rate", "Volume", "Turnaround"].map((col) => (
                          <th key={col} className="px-4 py-2.5 text-left font-semibold uppercase tracking-wider" style={{ color: "var(--text-faint)", fontSize: "10px" }}>
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[...mockBrokers]
                        .sort((a, b) => b.totalVolume - a.totalVolume)
                        .map((broker, idx) => {
                          const approvalPct = broker.totalLodged > 0
                            ? Math.round((broker.totalApproved / broker.totalLodged) * 100)
                            : 0;
                          const isTop = idx === 0;
                          return (
                            <tr
                              key={broker.id}
                              className="hover:bg-black/[0.02] dark:hover:bg-white/5 transition-colors"
                              style={{
                                borderBottom: "1px solid var(--border)",
                                background: isTop ? "rgba(6,182,212,0.04)" : "transparent",
                              }}
                            >
                              <td className="px-4 py-2.5">
                                <div className="flex items-center gap-2">
                                  {isTop && <span className="text-xs" style={{ color: "#06b6d4" }}>★</span>}
                                  <span className="font-medium" style={{ color: "var(--text-primary)" }}>{broker.name}</span>
                                </div>
                              </td>
                              <td className="px-4 py-2.5" style={{ color: "var(--text-muted)" }}>{broker.company}</td>
                              <td className="px-4 py-2.5">
                                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border capitalize ${tierColors[broker.tier]}`}>
                                  {broker.tier}
                                </span>
                              </td>
                              <td className="px-4 py-2.5" style={{ color: "#3b82f6" }}>{broker.totalLodged}</td>
                              <td className="px-4 py-2.5 font-semibold" style={{ color: approvalPct >= 80 ? "#10b981" : "#f59e0b" }}>
                                {approvalPct}%
                              </td>
                              <td className="px-4 py-2.5 font-mono" style={{ color: broker.defaultRate < 1.5 ? "#10b981" : broker.defaultRate < 3 ? "#f59e0b" : "#ef4444" }}>
                                {broker.defaultRate.toFixed(1)}%
                              </td>
                              <td className="px-4 py-2.5 font-medium "style={{ color: "var(--text-primary)" }}>
                                {formatVolume(broker.totalVolume)}
                              </td>
                              <td className="px-4 py-2.5 font-mono "style={{ color: "var(--text-primary)" }}>
                                {broker.avgTurnaroundDays}d
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ── Compliance ── */}
            {activeReport === "compliance" && (
              <div className="space-y-5">
                <div
                  className="rounded border"
                  style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
                >
                  <div className="px-4 py-3 border-b" style={{ borderColor: "var(--border)" }}>
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>Compliance Register</p>
                  </div>
                  <table className="w-full text-xs">
                    <thead>
                      <tr style={{ borderBottom: "1px solid var(--border)" }}>
                        {["Requirement", "Status", "Last Reviewed", "Next Review", "Owner"].map((col) => (
                          <th key={col} className="px-4 py-2.5 text-left font-semibold uppercase tracking-wider" style={{ color: "var(--text-faint)", fontSize: "10px" }}>
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {COMPLIANCE_ITEMS.map((item, i) => {
                        const isCompliant = item.status === "Compliant";
                        const isUnderReview = item.status === "Under Review";
                        const statusColor = isCompliant ? "#10b981" : isUnderReview ? "#f59e0b" : "#ef4444";
                        const statusBg = isCompliant ? "rgba(16,185,129,0.1)" : isUnderReview ? "rgba(245,158,11,0.1)" : "rgba(239,68,68,0.1)";
                        const StatusIcon = isCompliant ? CheckCircle : isUnderReview ? Clock : AlertCircle;
                        return (
                          <tr
                            key={i}
                            className="hover:bg-black/[0.02] dark:hover:bg-white/5 transition-colors"
                            style={{ borderBottom: "1px solid var(--border)" }}
                          >
                            <td className="px-4 py-3">
                              <span className="font-medium" style={{ color: "var(--text-primary)" }}>{item.req}</span>
                            </td>
                            <td className="px-4 py-3">
                              <span
                                className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium"
                                style={{ color: statusColor, background: statusBg }}
                              >
                                <StatusIcon size={10} />
                                {item.status}
                              </span>
                            </td>
                            <td className="px-4 py-3" style={{ color: "var(--text-muted)" }}>{item.lastReviewed}</td>
                            <td className="px-4 py-3" style={{ color: "var(--text-secondary)" }}>{item.nextReview}</td>
                            <td className="px-4 py-3" style={{ color: "var(--text-muted)" }}>{item.owner}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </AppShell>
  );
}
