"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";
import WorkflowBadge from "@/components/WorkflowBadge";
import {
  mockQueue,
  formatCurrency,
  workflowStatusLabels,
  getAgeHours,
  type QueueApplication,
  type WorkflowStatus,
} from "@/lib/data";
import {
  Flag,
  ExternalLink,
  MoreHorizontal,
  ChevronUp,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

// ─── Workflow pipeline stages ──────────────────────────────────────────────

const pipelineStages: WorkflowStatus[] = [
  "new_submission",
  "initial_assessment",
  "awaiting_documents",
  "credit_assessment",
  "conditionally_approved",
  "formally_approved",
];

// ─── SLA display helper ────────────────────────────────────────────────────

function SLACell({ app }: { app: QueueApplication }) {
  const now = new Date("2024-12-05T12:00:00");
  const deadline = new Date(app.slaDeadline);
  const diffMs = deadline.getTime() - now.getTime();
  const diffH = Math.abs(Math.round(diffMs / 3600000));

  if (app.slaBreached) {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-400">
        <AlertTriangle size={11} />
        {diffH}h overdue
      </span>
    );
  }
  if (diffMs < 0) {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-400">
        <AlertTriangle size={11} />
        BREACHED
      </span>
    );
  }
  const color = diffH <= 4 ? "text-amber-400" : "text-slate-400";
  return <span className={`text-xs ${color}`}>{diffH}h remaining</span>;
}

// ─── Risk score color ──────────────────────────────────────────────────────

function riskColor(score: number): string {
  if (score === 0) return "#64748b";
  if (score >= 80) return "#10b981";
  if (score >= 60) return "#f59e0b";
  return "#ef4444";
}

// ─── Tab filter types ──────────────────────────────────────────────────────

type TabKey = "all" | "mine" | "flagged" | "sla_breached";

const MOCK_ME = "Sarah K.";

function filterApps(apps: QueueApplication[], tab: TabKey): QueueApplication[] {
  switch (tab) {
    case "mine":
      return apps.filter((a) => a.assignedTo === MOCK_ME);
    case "flagged":
      return apps.filter((a) => a.flagged);
    case "sla_breached":
      return apps.filter((a) => a.slaBreached);
    default:
      return apps;
  }
}

// ─── Component ────────────────────────────────────────────────────────────

export default function WorkQueuePage() {
  const [activeTab, setActiveTab] = useState<TabKey>("all");

  const mineCount = mockQueue.filter((a) => a.assignedTo === MOCK_ME).length;
  const flaggedCount = mockQueue.filter((a) => a.flagged).length;
  const slaBreachedCount = mockQueue.filter((a) => a.slaBreached).length;
  const awaitingDocsCount = mockQueue.filter(
    (a) => a.workflowStatus === "awaiting_documents"
  ).length;
  const unassignedCount = mockQueue.filter(
    (a) => a.assignedTo === "Unassigned"
  ).length;

  const filtered = filterApps(mockQueue, activeTab);

  const tabs: { key: TabKey; label: string; count: number }[] = [
    { key: "all", label: "All Applications", count: mockQueue.length },
    { key: "mine", label: "My Queue", count: mineCount },
    { key: "flagged", label: "Flagged", count: flaggedCount },
    { key: "sla_breached", label: "SLA Breached", count: slaBreachedCount },
  ];

  return (
    <AppShell>
      <div className="p-6 max-w-screen-2xl mx-auto">
        {/* Page header */}
        <div className="mb-5">
          <h1 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>Work Queue</h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
            Active lending pipeline — {mockQueue.length} applications
          </p>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-4 gap-3 mb-5">
          {[
            {
              label: "Total Active",
              value: mockQueue.length,
              color: "#3b82f6",
            },
            {
              label: "SLA Breached",
              value: slaBreachedCount,
              color: "#ef4444",
            },
            {
              label: "Awaiting Docs",
              value: awaitingDocsCount,
              color: "#f59e0b",
            },
            {
              label: "Pending Assignment",
              value: unassignedCount,
              color: "#8b5cf6",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded px-4 py-3 border flex items-center justify-between"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow)" }}
            >
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                {stat.label}
              </span>
              <span
                className="text-lg font-bold"
                style={{ color: stat.color }}
              >
                {stat.value}
              </span>
            </div>
          ))}
        </div>

        {/* Pipeline visual */}
        <div
          className="rounded border p-3 mb-5"
          style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow)" }}
        >
          <p className="text-xs font-semibold mb-2.5 uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>
            Pipeline
          </p>
          <div className="flex items-center gap-1">
            {pipelineStages.map((stage, i) => {
              const count = mockQueue.filter(
                (a) => a.workflowStatus === stage
              ).length;
              const active = count > 0;
              return (
                <div key={stage} className="flex items-center flex-1 min-w-0">
                  <div
                    className="flex-1 rounded px-2 py-1.5 text-center min-w-0"
                    style={{
                      background: active
                        ? "rgba(59,130,246,0.08)"
                        : "var(--bg-panel)",
                      border: active
                        ? "1px solid rgba(59,130,246,0.25)"
                        : "1px solid var(--border)",
                    }}
                  >
                    <p
                      className="text-xs font-semibold leading-tight truncate"
                      style={{ color: active ? "#3b82f6" : "var(--text-faint)" }}
                    >
                      {workflowStatusLabels[stage]}
                    </p>
                    <p
                      className="text-sm font-bold mt-0.5"
                      style={{ color: active ? "#3b82f6" : "var(--text-faint)" }}
                    >
                      {count}
                    </p>
                  </div>
                  {i < pipelineStages.length - 1 && (
                    <ArrowRight
                      size={12}
                      className="flex-shrink-0 mx-1"
                      style={{ color: "var(--text-faint)" }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Filter tabs */}
        <div
          className="flex items-center gap-1 mb-0 border-b"
          style={{ borderColor: "var(--border)" }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className="px-4 py-2.5 text-xs font-medium transition-colors relative flex items-center gap-2"
              style={{
                color: activeTab === tab.key ? "#3b82f6" : "var(--text-muted)",
                borderBottom:
                  activeTab === tab.key
                    ? "2px solid #3b82f6"
                    : "2px solid transparent",
              }}
            >
              {tab.label}
              <span
                className="px-1.5 py-0.5 rounded text-xs font-semibold"
                style={{
                  background:
                    activeTab === tab.key
                      ? "rgba(59,130,246,0.12)"
                      : "var(--bg-panel)",
                  color: activeTab === tab.key ? "#3b82f6" : "var(--text-muted)",
                  border: "1px solid var(--border)",
                }}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Table */}
        <div
          className="rounded-b border border-t-0"
          style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
        >
          <table className="w-full text-xs">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)", background: "var(--bg-panel)" }}>
                {[
                  "",
                  "Application",
                  "Loan",
                  "Property",
                  "Workflow Status",
                  "SLA",
                  "Assigned To",
                  "Risk",
                  "Broker",
                  "Actions",
                ].map((col, i) => (
                  <th
                    key={i}
                    className="px-3 py-3 text-left font-semibold uppercase tracking-wider"
                    style={{ color: "var(--text-faint)", fontSize: "10px" }}
                  >
                    <span className="flex items-center gap-1">
                      {col}
                      {i > 0 && i < 9 && col && (
                        <ChevronUp size={10} style={{ color: "var(--text-faint)" }} />
                      )}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((app) => {
                const ageH = getAgeHours(app.submittedAt);
                return (
                  <tr
                    key={app.id}
                    className="transition-colors hover:bg-black/[0.02] dark:hover:bg-white/5 group"
                    style={{
                      borderBottom: "1px solid var(--border)",
                      borderLeft: app.slaBreached
                        ? "2px solid #ef4444"
                        : "2px solid transparent",
                    }}
                  >
                    {/* Priority indicator */}
                    <td className="pl-3 pr-1 py-3 w-6">
                      {app.flagged && (
                        <span title={app.flagReason}>
                          <Flag
                            size={12}
                            style={{ color: "#ef4444" }}
                          />
                        </span>
                      )}
                    </td>

                    {/* Application */}
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="font-mono font-semibold"
                          style={{ color: "#3b82f6", fontSize: "11px" }}
                        >
                          {app.id}
                        </span>
                        {app.flagged && (
                          <span
                            className="text-xs px-1.5 py-0.5 rounded border font-medium"
                            style={{
                              color: "#f87171",
                              background: "rgba(239,68,68,0.08)",
                              borderColor: "rgba(239,68,68,0.25)",
                              fontSize: "10px",
                            }}
                          >
                            {app.priority.toUpperCase()}
                          </span>
                        )}
                      </div>
                      <p
                        className="font-medium mt-0.5 whitespace-nowrap"
                        style={{ color: "var(--text-primary)", fontSize: "12px" }}
                      >
                        {app.applicantName}
                      </p>
                      <p style={{ color: "var(--text-faint)", fontSize: "10px" }}>
                        {ageH}h ago
                      </p>
                    </td>

                    {/* Loan */}
                    <td className="px-3 py-3 whitespace-nowrap">
                      <p className="font-bold" style={{ fontSize: "12px", color: "var(--text-primary)" }}>
                        {formatCurrency(app.loanAmount)}
                      </p>
                      <p
                        className="capitalize mt-0.5"
                        style={{ color: "var(--text-muted)", fontSize: "11px" }}
                      >
                        {app.loanType}
                      </p>
                    </td>

                    {/* Property */}
                    <td
                      className="px-3 py-3 max-w-[160px]"
                      style={{ color: "var(--text-secondary)", fontSize: "11px" }}
                    >
                      <span className="truncate block">{app.propertyAddress}</span>
                    </td>

                    {/* Workflow Status */}
                    <td className="px-3 py-3">
                      <WorkflowBadge status={app.workflowStatus} />
                    </td>

                    {/* SLA */}
                    <td className="px-3 py-3 whitespace-nowrap">
                      <SLACell app={app} />
                    </td>

                    {/* Assigned To */}
                    <td className="px-3 py-3 whitespace-nowrap">
                      <span
                        className="text-xs font-medium"
                        style={{
                          color:
                            app.assignedTo === "Unassigned"
                              ? "#f59e0b"
                              : "var(--text-primary)",
                        }}
                      >
                        {app.assignedTo}
                      </span>
                    </td>

                    {/* Risk */}
                    <td className="px-3 py-3 whitespace-nowrap">
                      {app.riskScore === 0 ? (
                        <span style={{ color: "var(--text-faint)" }}>—</span>
                      ) : (
                        <span
                          className="font-bold font-mono text-sm"
                          style={{ color: riskColor(app.riskScore) }}
                        >
                          {app.riskScore}
                        </span>
                      )}
                    </td>

                    {/* Broker */}
                    <td
                      className="px-3 py-3"
                      style={{ color: "var(--text-muted)", fontSize: "11px" }}
                    >
                      <span className="truncate block max-w-[120px]">
                        {app.brokerName}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1.5">
                        <Link
                          href={`/applications/${app.id}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded text-xs font-medium text-white transition-colors hover:opacity-90"
                          style={{ background: "rgba(59,130,246,0.2)", border: "1px solid rgba(59,130,246,0.3)" }}
                        >
                          <ExternalLink size={11} />
                          Open
                        </Link>
                        <button
                          className="w-6 h-6 flex items-center justify-center rounded transition-colors hover:bg-black/5 dark:hover:bg-white/10"
                          style={{ color: "var(--text-muted)" }}
                        >
                          <MoreHorizontal size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Pagination footer */}
          <div
            className="flex items-center justify-between px-4 py-3 border-t"
            style={{ borderColor: "var(--border)" }}
          >
            <p className="text-xs" style={{ color: "var(--text-faint)" }}>
              Showing {filtered.length} of {mockQueue.length} applications
            </p>
            <div className="flex items-center gap-1">
              {[1].map((p) => (
                <button
                  key={p}
                  className="w-7 h-7 rounded text-xs font-medium"
                  style={{
                    background: "rgba(59,130,246,0.12)",
                    color: "#3b82f6",
                    border: "1px solid rgba(59,130,246,0.25)",
                  }}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
