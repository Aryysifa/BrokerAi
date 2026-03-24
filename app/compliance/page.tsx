"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";
import { Scale, CheckCircle2, AlertTriangle, XCircle, Download, ChevronDown, ChevronUp } from "lucide-react";
import { apg223Checks } from "@/lib/risk-data";

const statusConfig = {
  compliant: {
    label: "Compliant",
    color: "#10b981",
    bg: "rgba(16,185,129,0.1)",
    border: "rgba(16,185,129,0.25)",
    icon: CheckCircle2,
    rowBg: "transparent",
  },
  watch: {
    label: "Watch",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.1)",
    border: "rgba(245,158,11,0.25)",
    icon: AlertTriangle,
    rowBg: "rgba(245,158,11,0.03)",
  },
  breach: {
    label: "Breach",
    color: "#ef4444",
    bg: "rgba(239,68,68,0.1)",
    border: "rgba(239,68,68,0.25)",
    icon: XCircle,
    rowBg: "rgba(239,68,68,0.04)",
  },
  na: {
    label: "N/A",
    color: "var(--text-muted)",
    bg: "rgba(100,116,139,0.1)",
    border: "rgba(100,116,139,0.25)",
    icon: CheckCircle2,
    rowBg: "transparent",
  },
};

export default function CompliancePage() {
  const [infoExpanded, setInfoExpanded] = useState(false);

  const compliantCount = apg223Checks.filter((c) => c.status === "compliant").length;
  const watchCount = apg223Checks.filter((c) => c.status === "watch").length;
  const breachCount = apg223Checks.filter((c) => c.status === "breach").length;
  const hasBreaches = breachCount > 0;

  return (
    <AppShell>
      <div className="p-6 space-y-6" style={{ maxWidth: "1400px", margin: "0 auto" }}>

        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Scale size={15} style={{ color: "#8b5cf6" }} />
              <span className="text-xs font-medium" style={{ color: "#8b5cf6" }}>APRA Prudential Standards</span>
            </div>
            <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>APG 223 Compliance</h1>
            <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
              APRA Prudential Practice Guide — Residential Mortgage Lending
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs" style={{ color: "var(--text-faint)" }}>Last assessed</p>
              <p className="text-sm font-mono font-medium text-white">1 December 2024</p>
            </div>
            <button
              className="flex items-center gap-2 px-4 py-2 rounded text-sm border transition-all hover:border-blue-500/40 hover:text-blue-400"
              style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
            >
              <Download size={13} />
              Download Report
            </button>
          </div>
        </div>

        {/* Compliance Summary Bar */}
        <div className="grid grid-cols-3 gap-4">
          <div className="rounded border p-4 flex items-center gap-4" style={{ background: "rgba(16,185,129,0.05)", borderColor: "rgba(16,185,129,0.2)" }}>
            <CheckCircle2 size={24} style={{ color: "#10b981" }} />
            <div>
              <p className="text-3xl font-bold font-mono" style={{ color: "#10b981" }}>{compliantCount}</p>
              <p className="text-xs mt-0.5" style={{ color: "#34d399" }}>Compliant checks</p>
            </div>
          </div>
          <div className="rounded border p-4 flex items-center gap-4" style={{ background: "rgba(245,158,11,0.05)", borderColor: "rgba(245,158,11,0.2)" }}>
            <AlertTriangle size={24} style={{ color: "#f59e0b" }} />
            <div>
              <p className="text-3xl font-bold font-mono" style={{ color: "#f59e0b" }}>{watchCount}</p>
              <p className="text-xs mt-0.5" style={{ color: "#fbbf24" }}>Under watch</p>
            </div>
          </div>
          <div className="rounded border p-4 flex items-center gap-4" style={{ background: hasBreaches ? "rgba(239,68,68,0.05)" : "rgba(30,42,58,0.3)", borderColor: hasBreaches ? "rgba(239,68,68,0.2)" : "#1e2a3a" }}>
            <XCircle size={24} style={{ color: hasBreaches ? "#ef4444" : "#475569" }} />
            <div>
              <p className="text-3xl font-bold font-mono" style={{ color: hasBreaches ? "#ef4444" : "#475569" }}>{breachCount}</p>
              <p className="text-xs mt-0.5" style={{ color: hasBreaches ? "#f87171" : "#475569" }}>Breaches</p>
            </div>
          </div>
        </div>

        {/* Overall Status Banner */}
        <div
          className="rounded border px-6 py-4"
          style={{
            background: hasBreaches ? "rgba(239,68,68,0.05)" : "rgba(16,185,129,0.05)",
            borderColor: hasBreaches ? "rgba(239,68,68,0.25)" : "rgba(16,185,129,0.25)",
          }}
        >
          <div className="flex items-center gap-3 mb-1">
            {hasBreaches ? (
              <XCircle size={16} style={{ color: "#ef4444" }} />
            ) : (
              <CheckCircle2 size={16} style={{ color: "#10b981" }} />
            )}
            <p className="text-base font-bold" style={{ color: hasBreaches ? "#ef4444" : "#10b981" }}>
              OVERALL STATUS: {hasBreaches ? "NON-COMPLIANT" : "COMPLIANT"}
            </p>
          </div>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            Last full assessment: 1 December 2024. Next scheduled: 1 March 2025.
            {watchCount > 0 && ` · ${watchCount} items under active monitoring.`}
          </p>
        </div>

        {/* Main compliance table */}
        <div className="rounded border overflow-hidden" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
          <table className="w-full text-xs">
            <thead>
              <tr style={{ background: "var(--bg-panel)", borderBottom: "1px solid var(--border)" }}>
                <th className="text-left font-semibold px-4 py-3" style={{ color: "var(--text-faint)", width: "70px" }}>Section</th>
                <th className="text-left font-semibold px-4 py-3" style={{ color: "var(--text-faint)", width: "160px" }}>Area</th>
                <th className="text-left font-semibold px-4 py-3" style={{ color: "var(--text-faint)" }}>Metric</th>
                <th className="text-left font-semibold px-4 py-3" style={{ color: "var(--text-faint)", width: "160px" }}>Threshold</th>
                <th className="text-left font-semibold px-4 py-3" style={{ color: "var(--text-faint)", width: "130px" }}>Current Value</th>
                <th className="text-center font-semibold px-4 py-3" style={{ color: "var(--text-faint)", width: "100px" }}>Status</th>
                <th className="text-left font-semibold px-4 py-3" style={{ color: "var(--text-faint)", width: "80px" }}>Assessed</th>
              </tr>
            </thead>
            <tbody>
              {apg223Checks.map((check, i) => {
                const cfg = statusConfig[check.status];
                const StatusIcon = cfg.icon;
                return (
                  <>
                    <tr
                      key={check.id}
                      style={{
                        background: cfg.rowBg,
                        borderBottom: "1px solid var(--border)",
                      }}
                    >
                      <td className="px-4 py-3">
                        <span className="font-mono text-xs" style={{ color: "var(--text-faint)" }}>{check.section}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-medium" style={{ color: "var(--text-secondary)" }}>{check.sectionTitle}</span>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium" style={{ color: "var(--text-primary)" }}>{check.metric}</p>
                        <p className="mt-0.5" style={{ color: "var(--text-faint)" }}>{check.requirement.slice(0, 80)}{check.requirement.length > 80 ? "…" : ""}</p>
                      </td>
                      <td className="px-4 py-3 font-mono" style={{ color: "var(--text-secondary)" }}>{check.threshold}</td>
                      <td className="px-4 py-3 font-mono font-medium" style={{ color: cfg.color }}>
                        {check.currentValue}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs font-medium"
                          style={{ color: cfg.color, background: cfg.bg, borderColor: cfg.border }}
                        >
                          <StatusIcon size={10} />
                          {cfg.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono" style={{ color: "var(--text-faint)" }}>{check.lastAssessed}</td>
                    </tr>
                    {/* Detail row */}
                    <tr
                      key={`${check.id}-detail`}
                      style={{
                        background: check.status === "watch" ? "rgba(245,158,11,0.02)" : "rgba(10,14,26,0.5)",
                        borderBottom: i < apg223Checks.length - 1 ? "1px solid #1e2a3a" : undefined,
                      }}
                    >
                      <td colSpan={7} className="px-4 pb-3 pt-1">
                        <p style={{ color: "var(--text-muted)", paddingLeft: "0px" }}>
                          <span className="font-medium" style={{ color: check.status === "watch" ? "#fbbf24" : "#475569" }}>Detail: </span>
                          {check.detail}
                        </p>
                      </td>
                    </tr>
                  </>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* What is APG 223 */}
        <div className="rounded border" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
          <button
            onClick={() => setInfoExpanded((v) => !v)}
            className="w-full flex items-center justify-between px-5 py-4 text-left"
          >
            <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>What is APG 223?</span>
            {infoExpanded ? (
              <ChevronUp size={14} style={{ color: "var(--text-muted)" }} />
            ) : (
              <ChevronDown size={14} style={{ color: "var(--text-muted)" }} />
            )}
          </button>
          {infoExpanded && (
            <div className="px-5 pb-5 border-t" style={{ borderColor: "var(--border)" }}>
              <p className="text-sm pt-4 leading-relaxed" style={{ color: "var(--text-muted)" }}>
                APRA&apos;s Prudential Practice Guide APG 223 provides guidance on sound practices for residential mortgage lending. It covers serviceability assessment, LVR limits, income verification, stress testing, geographic concentration risk, and arrears management. Compliance with APG 223 requirements is monitored continuously by the Mortgage AI platform.
              </p>
              <p className="text-sm mt-3 leading-relaxed" style={{ color: "var(--text-muted)" }}>
                Key areas covered include: interest rate buffers and assessment floors (§18–20), income and expense verification including HEM benchmarks (§25–26), DTI monitoring (§28), LVR concentration management (§30–31), stress testing requirements (§35–37), geographic concentration limits (§40), independent valuation standards (§42), responsible lending obligations (§45–46), enhanced verification for self-employed borrowers (§50), and arrears reporting and provisioning (§55).
              </p>
            </div>
          )}
        </div>

      </div>
    </AppShell>
  );
}
