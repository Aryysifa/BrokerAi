"use client";

import AppShell from "@/components/AppShell";
import { insightRules } from "@/lib/data";
import { loanOutcomeFeed, outcomeTypeConfig } from "@/lib/risk-data";
import { Brain, TrendingUp, CheckCircle2, ArrowRight, Zap, Shield, Activity } from "lucide-react";

const learningMetrics = [
  { label: "Training Data Points", value: "48,291", sub: "Loan outcomes since 2021" },
  { label: "Model Accuracy", value: "94.2%", sub: "Default prediction accuracy" },
  { label: "Rules Refined", value: "23", sub: "Criteria updates this quarter" },
  { label: "Defaults Prevented", value: "112", sub: "Estimated by AI refinements" },
];

const pendingInsights = [
  {
    id: "PENDING-001",
    metric: "Max LVR (Regional Properties)",
    suggestion: "Reduce from 85% → 78%",
    evidence: "Regional property cohort showing 3.1% default rate vs 1.4% metro. 6-month trend consistent.",
    confidence: 82,
    impact: "High",
    status: "Pending Review",
  },
  {
    id: "PENDING-002",
    metric: "Income Verification — Contractor Employment",
    suggestion: "Require 24-month ABN history (up from 12)",
    evidence: "Contractor segment arrears 2.8x higher than PAYG in first 18 months post-settlement.",
    confidence: 77,
    impact: "Medium",
    status: "Pending Review",
  },
];

function formatOccurredAt(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" }) +
    " " + d.toLocaleTimeString("en-AU", { hour: "2-digit", minute: "2-digit" });
}

export default function InsightsPage() {
  return (
    <AppShell>
      <div className="p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <Brain size={16} style={{ color: "#a78bfa" }} />
            <span className="text-xs font-medium" style={{ color: "#a78bfa" }}>Continuous Learning Engine</span>
          </div>
          <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>AI Insights</h1>
          <p style={{ color: "var(--text-muted)" }} className="text-sm">The model learns from every loan outcome to refine underwriting criteria</p>
        </div>

        {/* Learning Metrics */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {learningMetrics.map((m, i) => (
            <div key={i} className="rounded border p-5" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
              <p className="text-2xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>{m.value}</p>
              <p className="text-xs font-medium mb-0.5" style={{ color: "var(--text-secondary)" }}>{m.label}</p>
              <p className="text-xs" style={{ color: "var(--text-faint)" }}>{m.sub}</p>
            </div>
          ))}
        </div>

        {/* How it Works */}
        <div className="rounded border p-6 mb-8" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
          <h2 className="text-sm font-semibold text-white mb-5 flex items-center gap-2">
            <Zap size={14} style={{ color: "#fbbf24" }} />
            How the Learning Loop Works
          </h2>
          <div className="grid grid-cols-4 gap-4">
            {[
              { step: "1", title: "Loan Settles", desc: "Application approved and loan disbursed", color: "#3b82f6" },
              { step: "2", title: "Outcome Tracked", desc: "Repayment behaviour monitored: arrears, cures, prepayments", color: "#8b5cf6" },
              { step: "3", title: "Pattern Analysis", desc: "AI identifies which criteria predicted defaults accurately", color: "#f59e0b" },
              { step: "4", title: "Criteria Refined", desc: "Thresholds updated to improve future decisions", color: "#10b981" },
            ].map((s, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background: s.color }}>
                  {s.step}
                </div>
                <div>
                  <p className="text-sm font-medium text-white mb-1">{s.title}</p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>{s.desc}</p>
                </div>
                {i < 3 && <ArrowRight size={14} style={{ color: "#1e2a3a" }} className="mt-2 ml-auto" />}
              </div>
            ))}
          </div>
        </div>

        {/* ─── Live Outcome Feed ──────────────────────────────────── */}
        <div className="mb-8">
          <h2 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <Activity size={14} style={{ color: "#06b6d4" }} />
            Live Outcome Feed
            <span className="ml-auto text-xs px-2 py-0.5 rounded-full font-mono" style={{ background: "rgba(6,182,212,0.1)", color: "#06b6d4", border: "1px solid rgba(6,182,212,0.2)" }}>
              {loanOutcomeFeed.length} events
            </span>
          </h2>
          <div className="space-y-3">
            {loanOutcomeFeed.map((event) => {
              const cfg = outcomeTypeConfig[event.outcomeType];
              const isSystem = event.outcomeType === "model_update";

              if (isSystem) {
                return (
                  <div
                    key={event.id}
                    className="rounded border p-5"
                    style={{ background: "rgba(59,130,246,0.06)", borderColor: "rgba(59,130,246,0.25)", borderLeft: "3px solid #3b82f6" }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ background: cfg.color }} />
                        <span className="text-sm font-bold text-white">Monthly Model Retrain</span>
                        <span
                          className="text-xs px-2 py-0.5 rounded-full font-medium"
                          style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.color}30` }}
                        >
                          {cfg.label}
                        </span>
                      </div>
                      <span className="text-xs font-mono" style={{ color: "var(--text-faint)" }}>
                        {formatOccurredAt(event.occurredAt)}
                      </span>
                    </div>
                    <p className="text-sm mb-2" style={{ color: "var(--text-secondary)" }}>{event.detail}</p>
                    {event.modelImpact && (
                      <div className="rounded px-3 py-2" style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.15)" }}>
                        <p className="text-xs" style={{ color: "#60a5fa" }}>{event.modelImpact}</p>
                      </div>
                    )}
                    {event.confidence != null && (
                      <div className="mt-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs" style={{ color: "var(--text-faint)" }}>Model confidence</span>
                          <span className="text-xs font-mono font-medium text-white">{event.confidence}%</span>
                        </div>
                        <div className="h-1 rounded-full" style={{ background: "#1e2a3a" }}>
                          <div className="h-1 rounded-full" style={{ width: `${event.confidence}%`, background: "#3b82f6" }} />
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <div
                  key={event.id}
                  className="rounded border p-4"
                  style={{ background: "var(--bg-card)", borderColor: "var(--border)", borderLeft: `3px solid ${cfg.color}` }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: cfg.color }} />
                      <span className="font-mono text-xs" style={{ color: "#3b82f6" }}>{event.appId}</span>
                      <span className="text-sm font-medium text-white">{event.applicantName}</span>
                      <span
                        className="text-xs px-2 py-0.5 rounded-full font-medium"
                        style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.color}30` }}
                      >
                        {cfg.label}
                      </span>
                    </div>
                    <span className="text-xs font-mono" style={{ color: "var(--text-faint)" }}>
                      {formatOccurredAt(event.occurredAt)}
                    </span>
                  </div>

                  <p className="text-sm mb-2" style={{ color: "var(--text-secondary)" }}>{event.detail}</p>

                  {event.modelImpact && (
                    <div className="rounded px-3 py-2 mb-2" style={{ background: "rgba(30,42,58,0.6)", border: "1px solid var(--border)" }}>
                      <p className="text-xs font-medium mb-0.5" style={{ color: "var(--text-muted)" }}>Model Impact:</p>
                      <p className="text-xs" style={{ color: "var(--text-secondary)" }}>{event.modelImpact}</p>
                    </div>
                  )}

                  {event.featureAdjusted && (
                    <p className="text-xs mb-2 font-mono" style={{ color: "var(--text-faint)" }}>
                      Feature adjusted: <span style={{ color: "var(--text-secondary)" }}>{event.featureAdjusted}</span>
                      {event.previousWeight != null && event.newWeight != null && (
                        <> · Weight: <span style={{ color: "#ef4444" }}>{event.previousWeight}</span> → <span style={{ color: "#10b981" }}>{event.newWeight}</span></>
                      )}
                    </p>
                  )}

                  {event.confidence != null && (
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs" style={{ color: "var(--text-faint)" }}>Confidence</span>
                        <span className="text-xs font-mono font-medium text-white">{event.confidence}%</span>
                      </div>
                      <div className="h-1 rounded-full" style={{ background: "#1e2a3a" }}>
                        <div
                          className="h-1 rounded-full"
                          style={{
                            width: `${event.confidence}%`,
                            background: event.confidence >= 90 ? "#10b981" : event.confidence >= 75 ? "#f59e0b" : "#ef4444",
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        {/* ─── End Live Outcome Feed ─────────────────────────────── */}

        <div className="grid grid-cols-2 gap-6">
          {/* Applied Rules */}
          <div>
            <h2 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <CheckCircle2 size={14} className="text-emerald-400" />
              Applied Refinements
            </h2>
            <div className="space-y-3">
              {insightRules.map((rule) => (
                <div key={rule.id} className="rounded border p-5" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-sm font-medium text-white">{rule.metric}</p>
                      <p className="text-xs font-mono mt-0.5" style={{ color: "var(--text-faint)" }}>{rule.id} · {rule.appliedAt}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1.5 justify-end mb-1">
                        <span className="text-xs line-through" style={{ color: "var(--text-faint)" }}>
                          {rule.previousThreshold}{rule.metric.includes("Score") ? "" : "%"}
                        </span>
                        <ArrowRight size={11} style={{ color: "var(--text-faint)" }} />
                        <span className="text-sm font-bold text-white">
                          {rule.newThreshold}{rule.metric.includes("Score") ? "" : "%"}
                        </span>
                      </div>
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(16,185,129,0.1)", color: "#34d399", border: "1px solid rgba(16,185,129,0.2)" }}>
                        Applied
                      </span>
                    </div>
                  </div>
                  <p className="text-xs mb-3" style={{ color: "var(--text-muted)" }}>{rule.impact}</p>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs" style={{ color: "var(--text-faint)" }}>Confidence</span>
                      <span className="text-xs font-medium text-white">{rule.confidence}%</span>
                    </div>
                    <div className="h-1.5 rounded-full" style={{ background: "#1e2a3a" }}>
                      <div className="h-1.5 rounded-full" style={{ width: `${rule.confidence}%`, background: rule.confidence >= 90 ? "#10b981" : "#f59e0b" }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pending */}
          <div>
            <h2 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <Shield size={14} style={{ color: "#fbbf24" }} />
              Pending Review
              <span className="ml-auto text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(234,179,8,0.1)", color: "#fbbf24", border: "1px solid rgba(234,179,8,0.2)" }}>
                {pendingInsights.length} awaiting approval
              </span>
            </h2>
            <div className="space-y-3">
              {pendingInsights.map((insight) => (
                <div key={insight.id} className="rounded border p-5" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <p className="text-sm font-medium text-white">{insight.metric}</p>
                      <p className="text-xs font-mono mt-0.5" style={{ color: "var(--text-faint)" }}>{insight.id}</p>
                    </div>
                    <span className="text-xs px-2 py-0.5 rounded-full flex-shrink-0" style={{ background: "rgba(234,179,8,0.1)", color: "#fbbf24", border: "1px solid rgba(234,179,8,0.2)" }}>
                      {insight.status}
                    </span>
                  </div>
                  <div className="rounded p-3 mb-3" style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.15)" }}>
                    <p className="text-xs font-medium mb-1" style={{ color: "#60a5fa" }}>Suggested Change</p>
                    <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{insight.suggestion}</p>
                  </div>
                  <p className="text-xs mb-3" style={{ color: "var(--text-muted)" }}>{insight.evidence}</p>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs" style={{ color: "var(--text-faint)" }}>Confidence: {insight.confidence}%</span>
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: insight.impact === "High" ? "rgba(239,68,68,0.1)" : "rgba(234,179,8,0.1)", color: insight.impact === "High" ? "#f87171" : "#fbbf24", border: `1px solid ${insight.impact === "High" ? "rgba(239,68,68,0.2)" : "rgba(234,179,8,0.2)"}` }}>
                      {insight.impact} Impact
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 py-2 rounded text-xs border transition-all hover:border-red-500/40 hover:text-red-400" style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}>
                      Reject
                    </button>
                    <button className="flex-1 py-2 rounded text-xs font-medium text-white transition-all hover:opacity-90" style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}>
                      <TrendingUp size={12} className="inline mr-1.5" />
                      Apply Rule
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Model Info */}
            <div className="mt-4 rounded border p-5" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
              <h3 className="text-sm font-semibold  mb-3">Model Details</h3>
              <div className="space-y-2 text-xs" style={{ color: "var(--text-muted)" }}>
                {[
                  ["Model Type", "Gradient Boosted Decision Tree (XGBoost)"],
                  ["Features", "47 input variables"],
                  ["Training Set", "48,291 historical loans"],
                  ["Validation AUC", "0.94"],
                  ["Last Retrained", "2024-12-01"],
                  ["Next Retrain", "2025-01-01"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between">
                    <span>{k}</span>
                    <span className="text-white font-medium">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
