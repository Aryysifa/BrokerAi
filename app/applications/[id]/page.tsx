"use client";

import React, { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import AppShell from "@/components/AppShell";
import WorkflowBadge from "@/components/WorkflowBadge";
import {
  mockApplications,
  mockQueue,
  mockConditions,
  mockNotes,
  mockAudit,
  formatCurrency,
  workflowStatusLabels,
  workflowStatusColors,
  priorityColors,
  type WorkflowStatus,
  type Condition,
  type Note,
  type AuditEvent,
} from "@/lib/data";
import {
  ArrowLeft,
  Brain,
  CheckCircle2,
  XCircle,
  MapPin,
  User,
  Briefcase,
  DollarSign,
  Shield,
  Upload,
  Download,
  Lock,
  ChevronDown,
  ChevronRight,
  AlertTriangle,
  Clock,
  FileText,
  Flag,
  MoreHorizontal,
} from "lucide-react";
import Link from "next/link";

// ─── Types ─────────────────────────────────────────────────────────────────

type TabKey =
  | "summary"
  | "financials"
  | "security"
  | "documents"
  | "conditions"
  | "notes"
  | "audit";

const TABS: { key: TabKey; label: string }[] = [
  { key: "summary", label: "Summary" },
  { key: "financials", label: "Financials" },
  { key: "security", label: "Security" },
  { key: "documents", label: "Documents" },
  { key: "conditions", label: "Conditions" },
  { key: "notes", label: "Notes" },
  { key: "audit", label: "Audit Trail" },
];

const WORKFLOW_ORDER: WorkflowStatus[] = [
  "new_submission",
  "initial_assessment",
  "awaiting_documents",
  "credit_assessment",
  "conditionally_approved",
  "formally_approved",
  "settled",
];

// ─── Helpers ───────────────────────────────────────────────────────────────

function riskColor(score: number) {
  if (score >= 80) return "#10b981";
  if (score >= 60) return "#f59e0b";
  return "#ef4444";
}

function fmtDateTime(iso: string) {
  try {
    return new Date(iso).toLocaleString("en-AU", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

function fmtDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("en-AU", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

function conditionStatusBadge(status: Condition["status"]) {
  const map: Record<Condition["status"], { label: string; cls: string }> = {
    outstanding: {
      label: "Outstanding",
      cls: "text-amber-400 bg-amber-400/10 border-amber-400/30",
    },
    received: {
      label: "Received",
      cls: "text-blue-400 bg-blue-400/10 border-blue-400/30",
    },
    satisfied: {
      label: "Satisfied",
      cls: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
    },
    waived: {
      label: "Waived",
      cls: "text-slate-400 bg-slate-400/10 border-slate-400/30",
    },
  };
  const { label, cls } = map[status];
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${cls}`}
    >
      {label}
    </span>
  );
}

function responsibleLabel(p: Condition["responsibleParty"]) {
  return p.charAt(0).toUpperCase() + p.slice(1);
}

// ─── Right Panel ───────────────────────────────────────────────────────────

function RightPanel({
  app,
  queueApp,
}: {
  app: ReturnType<typeof mockApplications.find>;
  queueApp: ReturnType<typeof mockQueue.find>;
}) {
  const loanAmount = app?.loanAmount ?? queueApp?.loanAmount ?? 0;
  const propertyValue = app?.propertyValue ?? 0;
  const lvr = app?.lvr ?? 0;
  const loanType = app?.loanType ?? queueApp?.loanType ?? "purchase";
  const riskScore = app?.riskScore ?? queueApp?.riskScore ?? 0;
  const pd = app?.pd ?? 0;
  const lgd = app?.lgd ?? 0;
  const creditScore = app?.creditScore ?? 0;
  const annualIncome = app?.annualIncome ?? 0;
  const existingDebt = app?.existingDebt ?? 0;
  const dti =
    annualIncome > 0
      ? ((existingDebt / annualIncome) * 100).toFixed(1)
      : "—";

  return (
    <div className="space-y-3">
      {/* Loan Summary */}
      <div
        className="rounded border p-4"
        style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
      >
        <h3
          className="text-xs font-semibold uppercase tracking-wider mb-3"
          style={{ color: "var(--text-faint)" }}
        >
          Loan Summary
        </h3>
        <div className="space-y-2">
          {[
            {
              label: "Loan Amount",
              value: formatCurrency(loanAmount),
              highlight: true,
            },
            { label: "Property Value", value: propertyValue ? formatCurrency(propertyValue) : "—" },
            {
              label: "LVR",
              value: lvr ? `${lvr}%` : "—",
              warn: lvr > 85,
            },
            {
              label: "Loan Type",
              value:
                loanType.charAt(0).toUpperCase() + loanType.slice(1),
            },
            { label: "DTI Ratio", value: dti !== "—" ? `${dti}%` : "—" },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center justify-between py-1.5 border-b last:border-0"
              style={{ borderColor: "var(--border)" }}
            >
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                {item.label}
              </span>
              <span
                className="text-xs font-semibold"
                style={{
                  color: item.highlight
                    ? "#3b82f6"
                    : item.warn
                    ? "#f59e0b"
                    : "#e2e8f0",
                }}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Risk Metrics */}
      <div
        className="rounded border p-4"
        style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
      >
        <h3
          className="text-xs font-semibold uppercase tracking-wider mb-3"
          style={{ color: "var(--text-faint)" }}
        >
          Risk Metrics
        </h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>
              Risk Score
            </span>
            <span
              className="text-sm font-bold font-mono"
              style={{ color: riskColor(riskScore) }}
            >
              {riskScore || "—"}
            </span>
          </div>
          {riskScore > 0 && (
            <div className="h-1.5 rounded-full" style={{ background: "#1e2a3a" }}>
              <div
                className="h-1.5 rounded-full transition-all"
                style={{
                  width: `${riskScore}%`,
                  background: riskColor(riskScore),
                }}
              />
            </div>
          )}
          {pd > 0 && (
            <div className="flex items-center justify-between pt-1">
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                PD
              </span>
              <span
                className="text-xs font-semibold"
                style={{ color: pd < 0.08 ? "#10b981" : "#ef4444" }}
              >
                {(pd * 100).toFixed(1)}%
              </span>
            </div>
          )}
          {lgd > 0 && (
            <div className="flex items-center justify-between">
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                LGD
              </span>
              <span className="text-xs font-semibold text-white">
                {(lgd * 100).toFixed(0)}%
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Borrower Quick Stats */}
      {app && (
        <div
          className="rounded border p-4"
          style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
        >
          <h3
            className="text-xs font-semibold uppercase tracking-wider mb-3"
            style={{ color: "var(--text-faint)" }}
          >
            Borrower
          </h3>
          <div className="space-y-2">
            {[
              { label: "Credit Score", value: creditScore || "—" },
              {
                label: "Annual Income",
                value: annualIncome ? formatCurrency(annualIncome) : "—",
              },
              {
                label: "Employment",
                value: `${app.employmentYears}y`,
              },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {item.label}
                </span>
                <span className="text-xs font-semibold text-white">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Tab: Summary ──────────────────────────────────────────────────────────

function SummaryTab({
  app,
  queueApp,
}: {
  app: ReturnType<typeof mockApplications.find>;
  queueApp: ReturnType<typeof mockQueue.find>;
}) {
  const currentStatus: WorkflowStatus =
    (queueApp?.workflowStatus as WorkflowStatus) ?? "new_submission";
  const currentIdx = WORKFLOW_ORDER.indexOf(currentStatus);

  return (
    <div className="space-y-4">
      {/* AI Assessment */}
      {app && (
        <div
          className="rounded border p-4"
          style={{
            background: "rgba(124,58,237,0.05)",
            borderColor: "rgba(124,58,237,0.2)",
          }}
        >
          <div className="flex items-center gap-2 mb-3">
            <Brain size={15} style={{ color: "#a78bfa" }} />
            <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
              AI Assessment
            </span>
            <span
              className="ml-auto text-xs px-2 py-0.5 rounded-full font-medium"
              style={{
                background: "rgba(124,58,237,0.15)",
                color: "#a78bfa",
                border: "1px solid rgba(124,58,237,0.3)",
              }}
            >
              {app.aiDecision}
            </span>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            {app.aiReasoning}
          </p>
          <div className="mt-3 flex items-center gap-4">
            <div>
              <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>
                Risk Score
              </p>
              <span
                className="text-lg font-bold font-mono"
                style={{ color: riskColor(app.riskScore) }}
              >
                {app.riskScore}
              </span>
            </div>
            <div className="flex-1">
              <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>
                Confidence
              </p>
              <div
                className="h-2 rounded-full"
                style={{ background: "#1e2a3a" }}
              >
                <div
                  className="h-2 rounded-full"
                  style={{
                    width: `${app.riskScore}%`,
                    background: riskColor(app.riskScore),
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Borrower Details */}
      {app && (
        <div
          className="rounded border p-4"
          style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
        >
          <h3 className="text-sm font-semibold  mb-3">
            Borrower Profile
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              {
                icon: <User size={13} />,
                label: "Name",
                value: app.applicantName,
              },
              {
                icon: <FileText size={13} />,
                label: "Email",
                value: app.email,
              },
              {
                icon: <Briefcase size={13} />,
                label: "Employment",
                value: `${app.employmentYears} years`,
              },
              {
                icon: <DollarSign size={13} />,
                label: "Annual Income",
                value: formatCurrency(app.annualIncome),
              },
              {
                icon: <DollarSign size={13} />,
                label: "Existing Debt",
                value: formatCurrency(app.existingDebt),
              },
              {
                icon: <Shield size={13} />,
                label: "Credit Score",
                value: String(app.creditScore),
              },
            ].map((d, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <div
                  className="w-6 h-6 rounded flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{
                    background: "rgba(59,130,246,0.1)",
                    color: "#60a5fa",
                  }}
                >
                  {d.icon}
                </div>
                <div>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {d.label}
                  </p>
                  <p
                    className="text-xs font-medium text-white mt-0.5"
                    style={{ fontSize: "12px" }}
                  >
                    {d.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div
            className="flex items-start gap-2.5 mt-3 pt-3 border-t"
            style={{ borderColor: "var(--border)" }}
          >
            <div
              className="w-6 h-6 rounded flex items-center justify-center flex-shrink-0 mt-0.5"
              style={{ background: "rgba(59,130,246,0.1)", color: "#60a5fa" }}
            >
              <MapPin size={13} />
            </div>
            <div>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                Property Address
              </p>
              <p className="text-xs font-medium text-white mt-0.5">
                {app.propertyAddress}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Workflow Timeline */}
      <div
        className="rounded border p-4"
        style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
      >
        <h3 className="text-sm font-semibold  mb-4">
          Workflow Timeline
        </h3>
        <div className="flex items-center gap-0">
          {WORKFLOW_ORDER.map((stage, i) => {
            const done = i < currentIdx;
            const active = i === currentIdx;
            return (
              <div key={stage} className="flex items-center flex-1 min-w-0">
                <div className="flex flex-col items-center flex-1 min-w-0">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mb-1"
                    style={{
                      background: done
                        ? "#10b981"
                        : active
                        ? "rgba(59,130,246,0.2)"
                        : "rgba(255,255,255,0.05)",
                      border: active
                        ? "2px solid #3b82f6"
                        : done
                        ? "none"
                        : "2px solid #1e2a3a",
                    }}
                  >
                    {done ? (
                      <CheckCircle2 size={14} className="text-white" />
                    ) : active ? (
                      <Clock size={13} style={{ color: "#3b82f6" }} />
                    ) : (
                      <span
                        className="text-xs font-semibold"
                        style={{ color: "#334155" }}
                      >
                        {i + 1}
                      </span>
                    )}
                  </div>
                  <p
                    className="text-center leading-tight px-1 truncate w-full"
                    style={{
                      color: done
                        ? "#10b981"
                        : active
                        ? "#93c5fd"
                        : "#334155",
                      fontSize: "9px",
                      fontWeight: active ? 600 : 400,
                    }}
                  >
                    {workflowStatusLabels[stage]}
                  </p>
                </div>
                {i < WORKFLOW_ORDER.length - 1 && (
                  <div
                    className="h-px flex-shrink-0 w-2 mb-5"
                    style={{
                      background: done ? "#10b981" : "#1e2a3a",
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Tab: Financials ───────────────────────────────────────────────────────

function FinancialsTab({ app }: { app: ReturnType<typeof mockApplications.find> }) {
  if (!app) {
    return (
      <div className="text-center py-12" style={{ color: "var(--text-muted)" }}>
        Financial data not available for this application.
      </div>
    );
  }

  const baseIncome = app.annualIncome;
  const otherIncome = 0;
  const totalGross = baseIncome + otherIncome;
  const shadingPct = 0.8;
  const netIncome = totalGross * shadingPct;
  const netMonthly = netIncome / 12;

  const hem = 2800;
  const existingCommitments = (app.existingDebt * 0.04);
  const proposedRepayment = (app.loanAmount * 0.06 * (1 / 12));
  const totalCommitments = hem + existingCommitments + proposedRepayment;
  const surplus = netMonthly - totalCommitments;
  const servicingRatio = ((totalCommitments / netMonthly) * 100).toFixed(1);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        {/* Income Assessment */}
        <div
          className="rounded border p-4"
          style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
        >
          <h3 className="text-xs font-semibold text-white mb-3 uppercase tracking-wider">
            Income Assessment
          </h3>
          <table className="w-full text-xs">
            <tbody>
              {[
                { label: "Base Salary", value: formatCurrency(baseIncome) },
                { label: "Other Income", value: formatCurrency(otherIncome) },
                {
                  label: "Total Gross Income",
                  value: formatCurrency(totalGross),
                  bold: true,
                },
                {
                  label: "Shading Applied",
                  value: `${(shadingPct * 100).toFixed(0)}%`,
                  muted: true,
                },
                {
                  label: "Net Income for Servicing",
                  value: `${formatCurrency(netMonthly)}/mo`,
                  bold: true,
                  highlight: true,
                },
              ].map((row, i) => (
                <tr
                  key={i}
                  className={
                    row.bold ? "" : ""
                  }
                  style={{
                    borderBottom: i < 4 ? "1px solid #1e2a3a" : "none",
                  }}
                >
                  <td
                    className="py-2 pr-3"
                    style={{ color: row.muted ? "#475569" : "#94a3b8" }}
                  >
                    {row.label}
                  </td>
                  <td
                    className="py-2 text-right font-semibold"
                    style={{
                      color: row.highlight
                        ? "#10b981"
                        : row.bold
                        ? "#e2e8f0"
                        : "#94a3b8",
                    }}
                  >
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Expense & Liability */}
        <div
          className="rounded border p-4"
          style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
        >
          <h3 className="text-xs font-semibold text-white mb-3 uppercase tracking-wider">
            Expenses & Liabilities
          </h3>
          <table className="w-full text-xs">
            <tbody>
              {[
                {
                  label: "Living Expenses (HEM)",
                  value: formatCurrency(hem) + "/mo",
                },
                {
                  label: "Existing Commitments",
                  value: formatCurrency(existingCommitments) + "/mo",
                },
                {
                  label: "Proposed Repayment",
                  value: formatCurrency(proposedRepayment) + "/mo",
                },
                {
                  label: "Total Commitments",
                  value: formatCurrency(totalCommitments) + "/mo",
                  bold: true,
                },
                {
                  label: "Surplus / Deficit",
                  value: formatCurrency(surplus) + "/mo",
                  bold: true,
                  highlight: true,
                  warn: surplus < 0,
                },
              ].map((row, i) => (
                <tr
                  key={i}
                  style={{
                    borderBottom: i < 4 ? "1px solid #1e2a3a" : "none",
                  }}
                >
                  <td className="py-2 pr-3" style={{ color: "var(--text-secondary)" }}>
                    {row.label}
                  </td>
                  <td
                    className="py-2 text-right font-semibold"
                    style={{
                      color: row.warn
                        ? "#ef4444"
                        : row.highlight
                        ? surplus >= 0
                          ? "#10b981"
                          : "#ef4444"
                        : row.bold
                        ? "#e2e8f0"
                        : "#94a3b8",
                    }}
                  >
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Serviceability Summary */}
      <div
        className="rounded border p-4"
        style={{ background: "var(--bg-panel)", borderColor: "var(--border)" }}
      >
        <h3 className="text-xs font-semibold text-white mb-3 uppercase tracking-wider">
          Serviceability Summary
        </h3>
        <div className="grid grid-cols-4 gap-4">
          {[
            {
              label: "Net Monthly Surplus",
              value: formatCurrency(surplus),
              color: surplus >= 0 ? "#10b981" : "#ef4444",
            },
            {
              label: "Serviceability Ratio",
              value: `${servicingRatio}%`,
              color:
                parseFloat(servicingRatio) < 80 ? "#10b981" : "#f59e0b",
            },
            {
              label: "UMI",
              value: formatCurrency(surplus),
              color: "var(--text-secondary)",
            },
            {
              label: "Result",
              value: surplus >= 0 ? "PASS" : "FAIL",
              color: surplus >= 0 ? "#10b981" : "#ef4444",
            },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>
                {item.label}
              </p>
              <p
                className="text-base font-bold"
                style={{ color: item.color }}
              >
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Tab: Security ─────────────────────────────────────────────────────────

function SecurityTab({ app }: { app: ReturnType<typeof mockApplications.find> }) {
  const address = app?.propertyAddress ?? "—";
  const propertyValue = app?.propertyValue ?? 0;
  const loanAmount = app?.loanAmount ?? 0;
  const lvr = app?.lvr ?? 0;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        {/* Property Details */}
        <div
          className="rounded border p-4"
          style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
        >
          <h3 className="text-xs font-semibold text-white mb-3 uppercase tracking-wider">
            Property Details
          </h3>
          <div className="space-y-2.5">
            {[
              { label: "Address", value: address },
              { label: "Property Type", value: "Residential — House" },
              { label: "Land Size", value: "612 m²" },
              { label: "Year Built", value: "2008" },
              { label: "Bedrooms", value: "4" },
              { label: "Zoning", value: "R2 Low Density" },
            ].map((item, i) => (
              <div key={i} className="flex justify-between gap-3">
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {item.label}
                </span>
                <span
                  className="text-xs font-medium text-right"
                  style={{ color: "var(--text-primary)" }}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Valuation */}
        <div
          className="rounded border p-4"
          style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
        >
          <h3 className="text-xs font-semibold text-white mb-3 uppercase tracking-wider">
            Valuation
          </h3>
          <div className="space-y-2.5">
            {[
              {
                label: "Purchase Price",
                value: propertyValue
                  ? formatCurrency(propertyValue)
                  : "—",
              },
              {
                label: "Assessed Value",
                value: propertyValue
                  ? formatCurrency(propertyValue)
                  : "—",
              },
              {
                label: "LVR",
                value: lvr ? `${lvr}%` : "—",
                warn: lvr > 85,
              },
              { label: "Valuation Method", value: "Full Valuation" },
              { label: "Valuation Date", value: "2 Dec 2024" },
              { label: "Valuer", value: "CoreLogic Valuations" },
            ].map((item, i) => (
              <div key={i} className="flex justify-between gap-3">
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {item.label}
                </span>
                <span
                  className="text-xs font-medium text-right"
                  style={{
                    color: item.warn ? "#f59e0b" : "#e2e8f0",
                  }}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mortgage Details */}
      <div
        className="rounded border p-4"
        style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
      >
        <h3 className="text-xs font-semibold text-white mb-3 uppercase tracking-wider">
          Mortgage Details
        </h3>
        <div className="grid grid-cols-3 gap-4">
          {[
            {
              label: "Mortgage Amount",
              value: loanAmount ? formatCurrency(loanAmount) : "—",
            },
            { label: "Mortgage Priority", value: "First Mortgage" },
            { label: "Security Position", value: "1st" },
          ].map((item, i) => (
            <div key={i}>
              <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>
                {item.label}
              </p>
              <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Map placeholder */}
      <div
        className="rounded border flex items-center justify-center"
        style={{
          background: "var(--bg-panel)",
          borderColor: "var(--border)",
          height: "160px",
        }}
      >
        <div className="text-center">
          <MapPin size={24} className="mx-auto mb-2" style={{ color: "#334155" }} />
          <p className="text-xs" style={{ color: "var(--text-faint)" }}>
            Property location — map integration pending
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Tab: Documents ────────────────────────────────────────────────────────

function DocumentsTab() {
  const docs = [
    {
      name: "Payslips (last 2)",
      required: true,
      status: "verified",
      receivedDate: "2 Dec 2024",
      verifiedBy: "Sarah K.",
    },
    {
      name: "Bank Statements (3 months)",
      required: true,
      status: "verified",
      receivedDate: "2 Dec 2024",
      verifiedBy: "Sarah K.",
    },
    {
      name: "Tax Returns (2 years)",
      required: true,
      status: "pending",
      receivedDate: "—",
      verifiedBy: "—",
    },
    {
      name: "Photo ID",
      required: true,
      status: "verified",
      receivedDate: "1 Dec 2024",
      verifiedBy: "System",
    },
    {
      name: "Contract of Sale",
      required: true,
      status: "received",
      receivedDate: "3 Dec 2024",
      verifiedBy: "—",
    },
    {
      name: "Building & Pest Report",
      required: true,
      status: "missing",
      receivedDate: "—",
      verifiedBy: "—",
    },
    {
      name: "Employment Letter",
      required: false,
      status: "not_required",
      receivedDate: "—",
      verifiedBy: "—",
    },
  ];

  const statusBadge = (s: string) => {
    const map: Record<string, { label: string; cls: string }> = {
      verified: {
        label: "Verified",
        cls: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
      },
      received: {
        label: "Received — Review Pending",
        cls: "text-blue-400 bg-blue-400/10 border-blue-400/30",
      },
      pending: {
        label: "Pending",
        cls: "text-amber-400 bg-amber-400/10 border-amber-400/30",
      },
      missing: {
        label: "Not Received",
        cls: "text-red-400 bg-red-400/10 border-red-400/30",
      },
      not_required: {
        label: "Not Required",
        cls: "text-slate-400 bg-slate-400/10 border-slate-400/30",
      },
    };
    const { label, cls } = map[s] ?? map.pending;
    return (
      <span
        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${cls}`}
      >
        {label}
      </span>
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Document Checklist</h3>
        <button
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium text-white"
          style={{
            background: "linear-gradient(135deg,#1d4ed8,#7c3aed)",
          }}
        >
          <Upload size={12} />
          Upload Document
        </button>
      </div>
      <div
        className="rounded border overflow-hidden"
        style={{ borderColor: "var(--border)" }}
      >
        <table className="w-full text-xs">
          <thead>
            <tr style={{ background: "var(--bg-panel)", borderBottom: "1px solid var(--border)" }}>
              {["Document", "Required", "Status", "Received", "Verified By", "Actions"].map(
                (col) => (
                  <th
                    key={col}
                    className="px-3 py-2.5 text-left font-semibold uppercase tracking-wider"
                    style={{ color: "var(--text-faint)", fontSize: "10px" }}
                  >
                    {col}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody style={{ background: "var(--bg-card)" }}>
            {docs.map((doc, i) => (
              <tr
                key={i}
                className="hover:bg-black/[0.02] dark:hover:bg-white/5 transition-colors"
                style={{ borderBottom: "1px solid var(--border)" }}
              >
                <td className="px-3 py-2.5 font-medium "style={{ color: "var(--text-primary)" }}>
                  {doc.name}
                </td>
                <td className="px-3 py-2.5">
                  {doc.required ? (
                    <span className="text-xs text-emerald-400 font-medium">
                      Required
                    </span>
                  ) : (
                    <span className="text-xs" style={{ color: "var(--text-faint)" }}>
                      Optional
                    </span>
                  )}
                </td>
                <td className="px-3 py-2.5">{statusBadge(doc.status)}</td>
                <td
                  className="px-3 py-2.5"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {doc.receivedDate}
                </td>
                <td
                  className="px-3 py-2.5"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {doc.verifiedBy}
                </td>
                <td className="px-3 py-2.5">
                  {doc.status !== "missing" &&
                    doc.status !== "not_required" && (
                      <button
                        className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs transition-colors hover:bg-white/10"
                        style={{ color: "var(--text-muted)" }}
                      >
                        <Download size={11} />
                        View
                      </button>
                    )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Tab: Conditions ───────────────────────────────────────────────────────

function ConditionsTab({ appId }: { appId: string }) {
  const conditions = mockConditions[appId] ?? [];
  const preApproval = conditions.filter((c) => c.type === "pre_approval");
  const preSettlement = conditions.filter((c) => c.type === "pre_settlement");
  const postSettlement = conditions.filter((c) => c.type === "post_settlement");

  const satisfied = conditions.filter((c) => c.status === "satisfied").length;
  const outstanding = conditions.filter(
    (c) => c.status === "outstanding"
  ).length;

  return (
    <div className="space-y-4">
      {/* Header counts */}
      <div className="flex items-center gap-3 flex-wrap">
        {[
          { label: "Pre-Approval", count: preApproval.length, color: "#3b82f6" },
          { label: "Pre-Settlement", count: preSettlement.length, color: "#8b5cf6" },
          { label: "Post-Settlement", count: postSettlement.length, color: "#f59e0b" },
        ].map((item) => (
          <span
            key={item.label}
            className="px-3 py-1 rounded-full text-xs font-semibold border"
            style={{
              color: item.color,
              background: `${item.color}15`,
              borderColor: `${item.color}40`,
            }}
          >
            {item.count} {item.label}
          </span>
        ))}
      </div>

      {/* Sections */}
      {[
        { title: "Pre-Approval Conditions", items: preApproval },
        { title: "Pre-Settlement Conditions", items: preSettlement },
        { title: "Post-Settlement Conditions", items: postSettlement },
      ].map((section) => (
        <ConditionSection
          key={section.title}
          title={section.title}
          items={section.items}
        />
      ))}

      {/* Summary bar */}
      <div
        className="rounded border p-3 flex items-center justify-between"
        style={{ background: "var(--bg-panel)", borderColor: "var(--border)" }}
      >
        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
          <span className="text-white font-semibold">{satisfied}</span> of{" "}
          <span className="text-white font-semibold">{conditions.length}</span>{" "}
          conditions satisfied.{" "}
          <span
            className="font-semibold"
            style={{ color: outstanding > 0 ? "#f59e0b" : "#10b981" }}
          >
            {outstanding} outstanding
          </span>{" "}
          before settlement can proceed.
        </p>
      </div>
    </div>
  );
}

function ConditionSection({
  title,
  items,
}: {
  title: string;
  items: Condition[];
}) {
  const [open, setOpen] = React.useState(true);

  return (
    <div
      className="rounded border overflow-hidden"
      style={{ borderColor: "var(--border)" }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-2.5 text-left hover:bg-black/[0.02] dark:hover:bg-white/5 transition-colors"
        style={{ background: "var(--bg-panel)" }}
      >
        <span className="text-xs font-semibold text-white">{title}</span>
        <div className="flex items-center gap-2">
          <span className="text-xs" style={{ color: "var(--text-muted)" }}>
            {items.length} conditions
          </span>
          {open ? (
            <ChevronDown size={14} style={{ color: "var(--text-muted)" }} />
          ) : (
            <ChevronRight size={14} style={{ color: "var(--text-muted)" }} />
          )}
        </div>
      </button>
      {open && (
        <table className="w-full text-xs" style={{ background: "var(--bg-card)" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)" }}>
              {[
                "#",
                "Condition",
                "Responsible",
                "Due Date",
                "Status",
                "Notes",
                "Actions",
              ].map((col) => (
                <th
                  key={col}
                  className="px-3 py-2 text-left font-semibold uppercase tracking-wider"
                  style={{ color: "var(--text-faint)", fontSize: "10px" }}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-3 py-4 text-center"
                  style={{ color: "var(--text-faint)" }}
                >
                  No conditions in this category.
                </td>
              </tr>
            ) : (
              items.map((c, i) => (
                <tr
                  key={c.id}
                  className="hover:bg-black/[0.02] dark:hover:bg-white/5 transition-colors"
                  style={{ borderBottom: "1px solid var(--border)" }}
                >
                  <td
                    className="px-3 py-2.5 font-mono"
                    style={{ color: "var(--text-faint)" }}
                  >
                    {i + 1}
                  </td>
                  <td className="px-3 py-2.5  max-w-[200px]"style={{ color: "var(--text-primary)" }}>
                    <span className="block leading-snug">{c.description}</span>
                  </td>
                  <td
                    className="px-3 py-2.5"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {responsibleLabel(c.responsibleParty)}
                  </td>
                  <td
                    className="px-3 py-2.5 whitespace-nowrap font-mono"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {fmtDate(c.dueDate)}
                  </td>
                  <td className="px-3 py-2.5">
                    {conditionStatusBadge(c.status)}
                  </td>
                  <td
                    className="px-3 py-2.5"
                    style={{ color: "var(--text-faint)" }}
                  >
                    {c.notes ?? "—"}
                  </td>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-1">
                      <button
                        className="px-2 py-1 rounded text-xs font-medium transition-colors hover:bg-emerald-500/10"
                        style={{
                          color: "#10b981",
                          border: "1px solid rgba(16,185,129,0.3)",
                        }}
                      >
                        Satisfy
                      </button>
                      <button
                        className="px-2 py-1 rounded text-xs font-medium transition-colors hover:bg-white/10"
                        style={{ color: "var(--text-muted)", border: "1px solid var(--border)" }}
                      >
                        Note
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

// ─── Tab: Notes ────────────────────────────────────────────────────────────

function NotesTab({ appId }: { appId: string }) {
  const notes: Note[] = mockNotes[appId] ?? [];

  return (
    <div className="space-y-4">
      {/* New note input */}
      <div
        className="rounded border p-4"
        style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
      >
        <textarea
          className="w-full bg-transparent text-sm resize-none outline-none"
          style={{ color: "var(--text-primary)", minHeight: "80px" }}
          placeholder="Add internal note..."
        />
        <div
          className="flex items-center justify-between mt-3 pt-3 border-t"
          style={{ borderColor: "var(--border)" }}
        >
          <label className="flex items-center gap-2 text-xs cursor-pointer" style={{ color: "var(--text-secondary)" }}>
            <input type="checkbox" className="accent-blue-500" defaultChecked />
            <Lock size={11} />
            Internal only
          </label>
          <button
            className="px-3 py-1.5 rounded text-xs font-medium text-white transition-opacity hover:opacity-90"
            style={{ background: "linear-gradient(135deg,#1d4ed8,#7c3aed)" }}
          >
            Post Note
          </button>
        </div>
      </div>

      {/* Notes feed */}
      <div className="space-y-3">
        {notes.length === 0 && (
          <div className="text-center py-8" style={{ color: "var(--text-faint)" }}>
            No notes yet.
          </div>
        )}
        {[...notes].reverse().map((note) => {
          const isSystem = note.author === "System";
          const initials = isSystem
            ? "SYS"
            : note.author
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)
                .toUpperCase();

          return (
            <div
              key={note.id}
              className="rounded border p-4"
              style={{
                background: isSystem
                  ? "rgba(59,130,246,0.04)"
                  : note.isInternal
                  ? "rgba(124,58,237,0.05)"
                  : "var(--bg-card)",
                borderColor: isSystem
                  ? "rgba(59,130,246,0.2)"
                  : note.isInternal
                  ? "rgba(124,58,237,0.2)"
                  : "#1e2a3a",
              }}
            >
              <div className="flex items-start gap-3">
                {isSystem ? (
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(59,130,246,0.15)" }}
                  >
                    <Brain size={13} style={{ color: "#3b82f6" }} />
                  </div>
                ) : (
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                    style={{
                      background: note.isInternal
                        ? "linear-gradient(135deg,#7c3aed,#1d4ed8)"
                        : "linear-gradient(135deg,#1d4ed8,#0d9488)",
                    }}
                  >
                    {initials}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="text-xs font-semibold text-white">
                      {note.author}
                    </span>
                    <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                      {note.authorRole}
                    </span>
                    {note.isInternal && !isSystem && (
                      <span
                        className="inline-flex items-center gap-1 text-xs px-1.5 py-0.5 rounded"
                        style={{
                          color: "#a78bfa",
                          background: "rgba(124,58,237,0.12)",
                        }}
                      >
                        <Lock size={9} />
                        Internal
                      </span>
                    )}
                    <span
                      className="text-xs ml-auto font-mono"
                      style={{ color: "var(--text-faint)" }}
                    >
                      {fmtDateTime(note.createdAt)}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {note.content}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Tab: Audit Trail ──────────────────────────────────────────────────────

function AuditTab({ appId }: { appId: string }) {
  const events: AuditEvent[] = mockAudit[appId] ?? [];

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Audit Trail</h3>
        <button
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors hover:bg-black/[0.02] dark:hover:bg-white/5"
          style={{ color: "var(--text-muted)", border: "1px solid var(--border)" }}
        >
          <Download size={12} />
          Export
        </button>
      </div>
      <div
        className="rounded border overflow-hidden"
        style={{ borderColor: "var(--border)" }}
      >
        <table className="w-full text-xs">
          <thead>
            <tr style={{ background: "var(--bg-panel)", borderBottom: "1px solid var(--border)" }}>
              {[
                "Timestamp",
                "Action",
                "Performed By",
                "Detail",
                "Field Changed",
                "Change",
              ].map((col) => (
                <th
                  key={col}
                  className="px-3 py-2.5 text-left font-semibold uppercase tracking-wider"
                  style={{ color: "var(--text-faint)", fontSize: "10px" }}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {events.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-3 py-6 text-center"
                  style={{ color: "var(--text-faint)", background: "var(--bg-card)" }}
                >
                  No audit events recorded.
                </td>
              </tr>
            ) : (
              events.map((evt, i) => (
                <tr
                  key={evt.id}
                  className="hover:bg-black/[0.02] dark:hover:bg-white/5 transition-colors"
                  style={{
                    background: i % 2 === 0 ? "#0d1117" : "rgba(255,255,255,0.015)",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <td
                    className="px-3 py-2.5 font-mono whitespace-nowrap"
                    style={{ color: "var(--text-muted)", fontSize: "10px" }}
                  >
                    {fmtDateTime(evt.performedAt)}
                  </td>
                  <td className="px-3 py-2.5 font-semibold  whitespace-nowrap"style={{ color: "var(--text-primary)" }}>
                    {evt.action}
                  </td>
                  <td
                    className="px-3 py-2.5 whitespace-nowrap"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {evt.performedBy}
                  </td>
                  <td className="px-3 py-2.5" style={{ color: "var(--text-secondary)" }}>
                    {evt.detail}
                  </td>
                  <td
                    className="px-3 py-2.5 font-mono"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {evt.fieldChanged ?? "—"}
                  </td>
                  <td className="px-3 py-2.5">
                    {evt.oldValue && evt.newValue ? (
                      <span className="inline-flex items-center gap-1">
                        <span
                          className="line-through text-xs"
                          style={{ color: "#ef4444" }}
                        >
                          {evt.oldValue}
                        </span>
                        <ChevronRight
                          size={11}
                          style={{ color: "var(--text-faint)" }}
                        />
                        <span
                          className="text-xs font-medium"
                          style={{ color: "#10b981" }}
                        >
                          {evt.newValue}
                        </span>
                      </span>
                    ) : (
                      <span style={{ color: "#334155" }}>—</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── SLA display helper ────────────────────────────────────────────────────

function SLADisplay({ deadline, breached }: { deadline: string; breached: boolean }) {
  const now = new Date("2024-12-05T12:00:00");
  const dl = new Date(deadline);
  const diffMs = dl.getTime() - now.getTime();
  const diffH = Math.abs(Math.round(diffMs / 3600000));
  const diffD = Math.floor(diffH / 24);

  if (breached || diffMs < 0) {
    return (
      <span
        className="inline-flex items-center gap-1 text-xs font-semibold text-red-400"
      >
        <AlertTriangle size={11} />
        SLA Breached
      </span>
    );
  }
  const label =
    diffD > 0 ? `${diffD}d remaining` : `${diffH}h remaining`;
  return (
    <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
      SLA: {label}
    </span>
  );
}

// ─── Inner page (uses useSearchParams) ────────────────────────────────────

function ApplicationDetailInner({ id }: { id: string }) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const rawTab = searchParams.get("tab") as TabKey | null;
  const activeTab: TabKey =
    rawTab && TABS.some((t) => t.key === rawTab) ? rawTab : "summary";

  const setTab = (tab: TabKey) => {
    router.push(`?tab=${tab}`, { scroll: false });
  };

  // Find application data
  const app = mockApplications.find((a) => a.id === id);
  const queueApp = mockQueue.find((a) => a.id === id);

  // Fallback: if no data at all, redirect
  if (!app && !queueApp) {
    return (
      <div className="p-8 text-center" style={{ color: "var(--text-muted)" }}>
        <p>Application not found.</p>
        <Link href="/dashboard" className="text-blue-400 hover:underline text-sm mt-2 inline-block">
          ← Back to Work Queue
        </Link>
      </div>
    );
  }

  const applicantName = app?.applicantName ?? queueApp?.applicantName ?? "—";
  const workflowStatus = (queueApp?.workflowStatus ?? "new_submission") as WorkflowStatus;
  const priority = queueApp?.priority ?? "normal";
  const brokerName = queueApp?.brokerName ?? "—";
  const assignedTo = queueApp?.assignedTo ?? "—";
  const slaDeadline = queueApp?.slaDeadline ?? new Date().toISOString();
  const slaBreached = queueApp?.slaBreached ?? false;

  const priorityBadge = (p: string) => {
    const map: Record<string, string> = {
      urgent: "text-red-400 bg-red-400/10 border-red-400/30",
      high: "text-orange-400 bg-orange-400/10 border-orange-400/30",
      normal: "text-blue-400 bg-blue-400/10 border-blue-400/30",
      low: "text-slate-400 bg-slate-400/10 border-slate-400/30",
    };
    return (
      <span
        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${map[p] ?? map.normal}`}
      >
        {p.charAt(0).toUpperCase() + p.slice(1)}
      </span>
    );
  };

  return (
    <div className="flex flex-col min-h-full">
      {/* Page header */}
      <div
        className="px-6 pt-5 pb-0 border-b"
        style={{ borderColor: "var(--border)", background: "var(--bg-card)" }}
      >
        {/* Back + breadcrumb */}
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs mb-3 hover:text-blue-400 transition-colors"
          style={{ color: "var(--text-muted)" }}
        >
          <ArrowLeft size={13} />
          Work Queue
        </Link>

        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="flex items-center gap-2.5 flex-wrap mb-1.5">
              <span className="font-mono text-sm font-semibold" style={{ color: "#3b82f6" }}>
                {id}
              </span>
              <span className="text-white font-semibold text-lg">{applicantName}</span>
              <WorkflowBadge status={workflowStatus} />
              {priorityBadge(priority)}
            </div>
            <div className="flex items-center gap-4 flex-wrap text-xs" style={{ color: "var(--text-muted)" }}>
              <span>
                Broker:{" "}
                <span style={{ color: "var(--text-secondary)" }}>{brokerName}</span>
              </span>
              <span>
                Assigned:{" "}
                <span style={{ color: "var(--text-secondary)" }}>{assignedTo}</span>
              </span>
              <SLADisplay deadline={slaDeadline} breached={slaBreached} />
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              className="px-3 py-1.5 rounded text-xs font-medium text-white transition-opacity hover:opacity-90"
              style={{ background: "linear-gradient(135deg,#059669,#0d9488)" }}
            >
              <CheckCircle2 size={12} className="inline mr-1.5" />
              Approve
            </button>
            <button
              className="px-3 py-1.5 rounded text-xs font-medium transition-colors hover:border-red-500/50 hover:text-red-400"
              style={{ color: "var(--text-muted)", border: "1px solid var(--border)" }}
            >
              <XCircle size={12} className="inline mr-1.5" />
              Decline
            </button>
            <button
              className="px-3 py-1.5 rounded text-xs font-medium transition-colors hover:bg-black/[0.02] dark:hover:bg-white/5"
              style={{ color: "var(--text-muted)", border: "1px solid var(--border)" }}
            >
              Request Info
            </button>
            <button
              className="px-3 py-1.5 rounded text-xs font-medium transition-colors hover:bg-black/[0.02] dark:hover:bg-white/5"
              style={{ color: "var(--text-muted)", border: "1px solid var(--border)" }}
            >
              Assign
            </button>
            <button
              className="w-7 h-7 flex items-center justify-center rounded transition-colors hover:bg-white/10"
              style={{ color: "var(--text-muted)", border: "1px solid var(--border)" }}
            >
              <MoreHorizontal size={14} />
            </button>
          </div>
        </div>

        {/* Tab bar */}
        <div className="flex items-center gap-0 -mb-px">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setTab(tab.key)}
              className="px-4 py-2.5 text-xs font-medium transition-colors whitespace-nowrap"
              style={{
                color: activeTab === tab.key ? "#93c5fd" : "#64748b",
                borderBottom:
                  activeTab === tab.key
                    ? "2px solid #3b82f6"
                    : "2px solid transparent",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content area */}
      <div className="flex flex-1 gap-0 min-h-0">
        {/* Main content */}
        <div className="flex-1 p-6 overflow-y-auto min-w-0">
          {activeTab === "summary" && (
            <SummaryTab app={app} queueApp={queueApp} />
          )}
          {activeTab === "financials" && <FinancialsTab app={app} />}
          {activeTab === "security" && <SecurityTab app={app} />}
          {activeTab === "documents" && <DocumentsTab />}
          {activeTab === "conditions" && <ConditionsTab appId={id} />}
          {activeTab === "notes" && <NotesTab appId={id} />}
          {activeTab === "audit" && <AuditTab appId={id} />}
        </div>

        {/* Right panel — always visible */}
        <div
          className="w-72 flex-shrink-0 p-4 overflow-y-auto border-l"
          style={{
            background: "var(--bg-panel)",
            borderColor: "var(--border)",
          }}
        >
          <RightPanel app={app} queueApp={queueApp} />
        </div>
      </div>
    </div>
  );
}

// ─── Page (wrapped in Suspense for useSearchParams) ────────────────────────

export default function ApplicationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = React.use(params as unknown as Promise<{ id: string }>);

  return (
    <AppShell>
      <Suspense
        fallback={
          <div
            className="flex-1 flex items-center justify-center"
            style={{ color: "var(--text-muted)" }}
          >
            Loading…
          </div>
        }
      >
        <ApplicationDetailInner id={resolvedParams.id} />
      </Suspense>
    </AppShell>
  );
}
