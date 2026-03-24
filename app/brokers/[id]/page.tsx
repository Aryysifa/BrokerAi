"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { notFound } from "next/navigation";
import AppShell from "@/components/AppShell";
import {
  mockBrokers,
  mockQueue,
  formatCurrency,
  tierColors,
  accreditationColors,
  workflowStatusColors,
  workflowStatusLabels,
  type BrokerProfile,
} from "@/lib/data";
import WorkflowBadge from "@/components/WorkflowBadge";
import Link from "next/link";
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Shield,
  Calendar,
  FileText,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function defaultRateColor(rate: number): string {
  if (rate < 1.5) return "#10b981";
  if (rate < 3) return "#f59e0b";
  return "#ef4444";
}

function formatVolume(v: number): string {
  if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(1)}M`;
  return formatCurrency(v);
}

const PLATFORM_APPROVAL_RATE = 83;
const PLATFORM_DEFAULT_RATE = 1.2;
const PLATFORM_TURNAROUND = 3.9;

const MONTHLY_PERF = [
  { month: "Jul 2024", lodged: 18, approved: 15, settled: 14, volume: 10200000 },
  { month: "Aug 2024", lodged: 22, approved: 19, settled: 18, volume: 13100000 },
  { month: "Sep 2024", lodged: 25, approved: 21, settled: 20, volume: 14800000 },
  { month: "Oct 2024", lodged: 20, approved: 17, settled: 16, volume: 11400000 },
  { month: "Nov 2024", lodged: 28, approved: 24, settled: 23, volume: 17200000 },
  { month: "Dec 2024", lodged: 29, approved: 22, settled: 23, volume: 20700000 },
];

const TIER_INFO: Record<BrokerProfile["tier"], { label: string; desc: string; color: string }> = {
  platinum: {
    label: "Platinum",
    desc: "Top-tier brokers with >$50M annual volume, <1.5% default rate, and >80% approval rate. Priority support and dedicated account manager.",
    color: "#06b6d4",
  },
  gold: {
    label: "Gold",
    desc: "High-performing brokers with $20M–$50M annual volume and consistent quality submissions. Enhanced SLA and direct underwriter access.",
    color: "#eab308",
  },
  silver: {
    label: "Silver",
    desc: "Established brokers meeting baseline quality standards. Standard processing with access to broker portal.",
    color: "var(--text-secondary)",
  },
  standard: {
    label: "Standard",
    desc: "New or lower-volume brokers. Standard accreditation terms apply. Eligible for tier review after 12 months.",
    color: "var(--text-muted)",
  },
};

type TabKey = "overview" | "applications" | "performance";

function BrokerProfileContent({ brokerId }: { brokerId: string }) {
  const searchParams = useSearchParams();
  const activeTab = (searchParams.get("tab") as TabKey) || "overview";

  const broker = mockBrokers.find((b) => b.id === brokerId);
  if (!broker) notFound();

  const approvalPct = broker.totalLodged > 0
    ? Math.round((broker.totalApproved / broker.totalLodged) * 100)
    : 0;

  const brokerApps = mockQueue.filter((q) => broker.applicationIds.includes(q.id));
  const tierInfo = TIER_INFO[broker.tier];

  const tabs: { key: TabKey; label: string }[] = [
    { key: "overview", label: "Overview" },
    { key: "applications", label: `Applications (${brokerApps.length})` },
    { key: "performance", label: "Performance" },
  ];

  return (
    <AppShell>
      <div className="p-6 max-w-screen-2xl mx-auto">
        {/* Back link */}
        <Link
          href="/brokers"
          className="inline-flex items-center gap-1.5 text-xs mb-4 transition-colors hover:opacity-80"
          style={{ color: "var(--text-muted)" }}
        >
          <ArrowLeft size={13} />
          Back to Brokers
        </Link>

        {/* Header */}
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
                {getInitials(broker.name)}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>{broker.name}</h1>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border capitalize ${tierColors[broker.tier]}`}>
                    {broker.tier}
                  </span>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border capitalize ${accreditationColors[broker.accreditationStatus]}`}>
                    {broker.accreditationStatus}
                  </span>
                </div>
                <p className="text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>{broker.company}</p>
                <div className="flex flex-wrap items-center gap-3 text-xs" style={{ color: "var(--text-muted)" }}>
                  <span className="flex items-center gap-1"><Shield size={11} />{broker.licenceNumber}</span>
                  <span className="flex items-center gap-1"><FileText size={11} />{broker.aggregatorGroup}</span>
                  <span className="flex items-center gap-1"><Mail size={11} />{broker.email}</span>
                  <span className="flex items-center gap-1"><Phone size={11} />{broker.phone}</span>
                  <span className="flex items-center gap-1"><Calendar size={11} />Accredited {broker.accreditedSince}</span>
                </div>
              </div>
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
                  href={`/brokers/${broker.id}?tab=${tab.key}`}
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
                  {/* Accreditation details */}
                  <div
                    className="rounded border p-4"
                    style={{ background: "var(--bg-panel)", borderColor: "var(--border)" }}
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--text-faint)" }}>Accreditation Details</p>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-xs mb-0.5" style={{ color: "var(--text-muted)" }}>Licence Number</p>
                        <p className="text-sm font-mono font-medium" style={{ color: "#3b82f6" }}>{broker.licenceNumber}</p>
                      </div>
                      <div>
                        <p className="text-xs mb-0.5" style={{ color: "var(--text-muted)" }}>Aggregator Group</p>
                        <p className="text-sm font-medium text-white">{broker.aggregatorGroup}</p>
                      </div>
                      <div>
                        <p className="text-xs mb-0.5" style={{ color: "var(--text-muted)" }}>Status</p>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border capitalize ${accreditationColors[broker.accreditationStatus]}`}>
                          {broker.accreditationStatus}
                        </span>
                      </div>
                      <div>
                        <p className="text-xs mb-0.5" style={{ color: "var(--text-muted)" }}>Accredited Since</p>
                        <p className="text-sm font-medium text-white">{broker.accreditedSince}</p>
                      </div>
                      <div>
                        <p className="text-xs mb-0.5" style={{ color: "var(--text-muted)" }}>Tier</p>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border capitalize ${tierColors[broker.tier]}`}>
                          {broker.tier}
                        </span>
                      </div>
                      <div>
                        <p className="text-xs mb-0.5" style={{ color: "var(--text-muted)" }}>State</p>
                        <p className="text-sm font-medium text-white">{broker.state}</p>
                      </div>
                    </div>
                  </div>

                  {/* Performance Summary */}
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--text-faint)" }}>Performance Summary</p>
                    <div className="grid grid-cols-4 gap-3">
                      {[
                        { label: "Lodged", value: broker.totalLodged, color: "#3b82f6" },
                        { label: "Approved", value: broker.totalApproved, color: "#10b981" },
                        { label: "Settled", value: broker.totalSettled, color: "#8b5cf6" },
                        { label: "Volume", value: formatVolume(broker.totalVolume), color: "#06b6d4" },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="rounded border p-3"
                          style={{ background: "var(--bg-panel)", borderColor: "var(--border)" }}
                        >
                          <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>{item.label}</p>
                          <p className="text-xl font-bold font-mono" style={{ color: item.color }}>
                            {item.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tier explanation */}
                  <div
                    className="rounded border p-4"
                    style={{
                      background: "var(--bg-panel)",
                      borderColor: `${tierInfo.color}30`,
                      borderLeft: `3px solid ${tierInfo.color}`,
                    }}
                  >
                    <p className="text-xs font-semibold mb-1" style={{ color: tierInfo.color }}>
                      {tierInfo.label} Tier
                    </p>
                    <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      {tierInfo.desc}
                    </p>
                  </div>

                  {/* Notes */}
                  <div
                    className="rounded border p-4"
                    style={{ background: "var(--bg-panel)", borderColor: "var(--border)" }}
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--text-faint)" }}>Notes</p>
                    {broker.notes ? (
                      <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>{broker.notes}</p>
                    ) : (
                      <p className="text-xs" style={{ color: "var(--text-muted)" }}>No notes on file.</p>
                    )}
                  </div>
                </div>
              )}

              {/* ── Applications Tab ── */}
              {activeTab === "applications" && (
                <div>
                  {brokerApps.length === 0 ? (
                    <div className="text-center py-12">
                      <FileText size={32} className="mx-auto mb-3" style={{ color: "#334155" }} />
                      <p className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>No active applications</p>
                      <p className="text-xs mt-1" style={{ color: "var(--text-faint)" }}>This broker has no applications in the current pipeline.</p>
                    </div>
                  ) : (
                    <table className="w-full text-xs">
                      <thead>
                        <tr style={{ borderBottom: "1px solid var(--border)" }}>
                          {["ID", "Applicant", "Amount", "Workflow Status", "SLA", "Risk Score", "Submitted"].map((col) => (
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
                        {brokerApps.map((app) => (
                          <tr
                            key={app.id}
                            className="hover:bg-black/[0.02] dark:hover:bg-white/5 transition-colors"
                            style={{ borderBottom: "1px solid var(--border)" }}
                          >
                            <td className="py-2.5 pr-3">
                              <Link
                                href={`/applications/${app.id}`}
                                className="font-mono font-semibold hover:opacity-80"
                                style={{ color: "#3b82f6" }}
                              >
                                {app.id}
                              </Link>
                            </td>
                            <td className="py-2.5 pr-3 font-medium "style={{ color: "var(--text-primary)" }}>{app.applicantName}</td>
                            <td className="py-2.5 pr-3 "style={{ color: "var(--text-primary)" }}>{formatCurrency(app.loanAmount)}</td>
                            <td className="py-2.5 pr-3">
                              <WorkflowBadge status={app.workflowStatus} />
                            </td>
                            <td className="py-2.5 pr-3">
                              {app.slaBreached ? (
                                <span className="inline-flex items-center gap-1 text-xs font-semibold" style={{ color: "#ef4444" }}>
                                  <AlertTriangle size={10} />
                                  Breached
                                </span>
                              ) : (
                                <span className="text-xs" style={{ color: "var(--text-muted)" }}>On track</span>
                              )}
                            </td>
                            <td className="py-2.5 pr-3">
                              <span
                                className="font-bold font-mono text-sm"
                                style={{
                                  color: app.riskScore >= 80 ? "#10b981" : app.riskScore >= 60 ? "#f59e0b" : "#ef4444",
                                }}
                              >
                                {app.riskScore > 0 ? app.riskScore : "—"}
                              </span>
                            </td>
                            <td className="py-2.5" style={{ color: "var(--text-muted)" }}>
                              {app.submittedAt.split("T")[0]}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}

              {/* ── Performance Tab ── */}
              {activeTab === "performance" && (
                <div className="space-y-5">
                  {/* Metric cards */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Approval Rate", value: `${approvalPct}%`, platformAvg: `${PLATFORM_APPROVAL_RATE}%`, color: approvalPct >= PLATFORM_APPROVAL_RATE ? "#10b981" : "#f59e0b" },
                      { label: "Default Rate", value: `${broker.defaultRate.toFixed(1)}%`, platformAvg: `${PLATFORM_DEFAULT_RATE}%`, color: defaultRateColor(broker.defaultRate) },
                      { label: "Avg Turnaround", value: `${broker.avgTurnaroundDays}d`, platformAvg: `${PLATFORM_TURNAROUND}d`, color: broker.avgTurnaroundDays <= PLATFORM_TURNAROUND ? "#10b981" : "#f59e0b" },
                    ].map((m) => (
                      <div
                        key={m.label}
                        className="rounded border p-3"
                        style={{ background: "var(--bg-panel)", borderColor: "var(--border)" }}
                      >
                        <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>{m.label}</p>
                        <p className="text-2xl font-bold font-mono" style={{ color: m.color }}>{m.value}</p>
                        <p className="text-xs mt-1" style={{ color: "var(--text-faint)" }}>Platform avg: {m.platformAvg}</p>
                      </div>
                    ))}
                  </div>

                  {/* Comparison bars */}
                  <div
                    className="rounded border p-4"
                    style={{ background: "var(--bg-panel)", borderColor: "var(--border)" }}
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "var(--text-faint)" }}>
                      Platform Comparison
                    </p>
                    <div className="space-y-4">
                      {/* Approval Rate */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-xs" style={{ color: "var(--text-secondary)" }}>Approval Rate</span>
                          <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                            This broker: <span style={{ color: approvalPct >= PLATFORM_APPROVAL_RATE ? "#10b981" : "#f59e0b" }}>{approvalPct}%</span>
                            {" · "}Platform: {PLATFORM_APPROVAL_RATE}%
                          </span>
                        </div>
                        <div className="relative h-3 rounded-full" style={{ background: "#1e2a3a" }}>
                          <div
                            className="absolute left-0 top-0 h-3 rounded-full"
                            style={{ width: `${PLATFORM_APPROVAL_RATE}%`, background: "rgba(100,116,139,0.4)" }}
                          />
                          <div
                            className="absolute left-0 top-0 h-3 rounded-full"
                            style={{ width: `${Math.min(approvalPct, 100)}%`, background: approvalPct >= PLATFORM_APPROVAL_RATE ? "#10b981" : "#f59e0b", opacity: 0.8 }}
                          />
                        </div>
                      </div>

                      {/* Default Rate — lower is better */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-xs" style={{ color: "var(--text-secondary)" }}>Default Rate (lower = better)</span>
                          <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                            This broker: <span style={{ color: defaultRateColor(broker.defaultRate) }}>{broker.defaultRate.toFixed(1)}%</span>
                            {" · "}Platform: {PLATFORM_DEFAULT_RATE}%
                          </span>
                        </div>
                        <div className="relative h-3 rounded-full" style={{ background: "#1e2a3a" }}>
                          <div
                            className="absolute left-0 top-0 h-3 rounded-full"
                            style={{ width: `${(PLATFORM_DEFAULT_RATE / 5) * 100}%`, background: "rgba(100,116,139,0.4)" }}
                          />
                          <div
                            className="absolute left-0 top-0 h-3 rounded-full"
                            style={{ width: `${Math.min((broker.defaultRate / 5) * 100, 100)}%`, background: defaultRateColor(broker.defaultRate), opacity: 0.8 }}
                          />
                        </div>
                      </div>

                      {/* Turnaround */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-xs" style={{ color: "var(--text-secondary)" }}>Avg Turnaround (days, lower = better)</span>
                          <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                            This broker: <span style={{ color: broker.avgTurnaroundDays <= PLATFORM_TURNAROUND ? "#10b981" : "#f59e0b" }}>{broker.avgTurnaroundDays}d</span>
                            {" · "}Platform: {PLATFORM_TURNAROUND}d
                          </span>
                        </div>
                        <div className="relative h-3 rounded-full" style={{ background: "#1e2a3a" }}>
                          <div
                            className="absolute left-0 top-0 h-3 rounded-full"
                            style={{ width: `${(PLATFORM_TURNAROUND / 10) * 100}%`, background: "rgba(100,116,139,0.4)" }}
                          />
                          <div
                            className="absolute left-0 top-0 h-3 rounded-full"
                            style={{ width: `${Math.min((broker.avgTurnaroundDays / 10) * 100, 100)}%`, background: broker.avgTurnaroundDays <= PLATFORM_TURNAROUND ? "#10b981" : "#f59e0b", opacity: 0.8 }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Monthly performance table */}
                  <div
                    className="rounded border"
                    style={{ background: "var(--bg-panel)", borderColor: "var(--border)" }}
                  >
                    <div className="px-4 py-3 border-b" style={{ borderColor: "var(--border)" }}>
                      <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>Monthly Performance (Last 6 Months)</p>
                    </div>
                    <table className="w-full text-xs">
                      <thead>
                        <tr style={{ borderBottom: "1px solid var(--border)" }}>
                          {["Month", "Lodged", "Approved", "Settled", "Volume"].map((col) => (
                            <th
                              key={col}
                              className="px-4 py-2.5 text-left font-semibold uppercase tracking-wider"
                              style={{ color: "var(--text-faint)", fontSize: "10px" }}
                            >
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {MONTHLY_PERF.map((row) => (
                          <tr
                            key={row.month}
                            className="hover:bg-black/[0.02] dark:hover:bg-white/5 transition-colors"
                            style={{ borderBottom: "1px solid var(--border)" }}
                          >
                            <td className="px-4 py-2.5 "style={{ color: "var(--text-primary)" }}>{row.month}</td>
                            <td className="px-4 py-2.5" style={{ color: "#3b82f6" }}>{row.lodged}</td>
                            <td className="px-4 py-2.5" style={{ color: "#10b981" }}>{row.approved}</td>
                            <td className="px-4 py-2.5" style={{ color: "#8b5cf6" }}>{row.settled}</td>
                            <td className="px-4 py-2.5 font-medium "style={{ color: "var(--text-primary)" }}>{formatVolume(row.volume)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right panel */}
          <div className="w-72 flex-shrink-0 space-y-4">
            {/* Performance Snapshot */}
            <div
              className="rounded border p-4"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--text-faint)" }}>Performance Snapshot</p>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>Total Lodged</span>
                  <span className="font-bold font-mono text-sm" style={{ color: "#3b82f6" }}>{broker.totalLodged}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>Total Approved</span>
                  <span className="font-bold font-mono text-sm" style={{ color: "#10b981" }}>{broker.totalApproved}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>Approval Rate</span>
                  <span className="font-bold font-mono text-sm" style={{ color: approvalPct >= 80 ? "#10b981" : "#f59e0b" }}>{approvalPct}%</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: "var(--border)" }}>
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>Settled Volume</span>
                  <span className="font-bold text-sm text-white">{formatVolume(broker.totalVolume)}</span>
                </div>
              </div>
            </div>

            {/* Risk Metrics */}
            <div
              className="rounded border p-4"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--text-faint)" }}>Risk Metrics</p>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>Default Rate</span>
                  <span className="font-bold font-mono text-sm" style={{ color: defaultRateColor(broker.defaultRate) }}>
                    {broker.defaultRate.toFixed(1)}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>Avg Turnaround</span>
                  <span className="font-bold font-mono text-sm text-white">{broker.avgTurnaroundDays}d</span>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div
              className="rounded border p-4"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--text-faint)" }}>Contact</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Mail size={11} style={{ color: "var(--text-muted)" }} />
                  <span className="text-xs" style={{ color: "var(--text-secondary)" }}>{broker.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={11} style={{ color: "var(--text-muted)" }} />
                  <span className="text-xs" style={{ color: "var(--text-secondary)" }}>{broker.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={11} style={{ color: "var(--text-muted)" }} />
                  <span className="text-xs" style={{ color: "var(--text-secondary)" }}>{broker.state}, Australia</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

export default function BrokerProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = React.use(params as unknown as Promise<{ id: string }>);
  return <BrokerProfileContent brokerId={resolvedParams.id} />;
}
