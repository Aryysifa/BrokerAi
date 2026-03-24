"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";
import { Activity, CheckCircle2, AlertTriangle, TrendingUp } from "lucide-react";
import { stressScenarios, portfolioSnapshot, StressScenario } from "@/lib/risk-data";
import { formatCurrency } from "@/lib/data";

const severityConfig = {
  mild: { label: "Mild", color: "#10b981", bg: "rgba(16,185,129,0.1)", border: "rgba(16,185,129,0.25)" },
  moderate: { label: "Moderate", color: "#f59e0b", bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.25)" },
  severe: { label: "Severe", color: "#ef4444", bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.25)" },
};

const typeConfig: Record<StressScenario["type"], { label: string; color: string }> = {
  rate: { label: "Rate Shock", color: "#3b82f6" },
  property: { label: "Property", color: "#8b5cf6" },
  unemployment: { label: "Unemployment", color: "#f97316" },
  combined: { label: "Combined", color: "#ef4444" },
};

function narrativeFor(s: StressScenario, baseline: number): string {
  const pdStressedPct = (s.results.portfolioPDStressed * 100).toFixed(1);
  const pdBasePct = (portfolioSnapshot.weightedPD * 100).toFixed(1);
  const elIncrease = s.results.expectedLossStressed - baseline;
  const hasShortfall = s.results.capitalShortfall > 0;

  if (s.type === "rate") {
    return `Under this ${s.severity} rate shock scenario, an estimated ${s.results.portfolioInStress.toFixed(1)}% of the active portfolio would face repayment stress (repayment ratio >40% of gross income). Portfolio PD would increase from ${pdBasePct}% to ${pdStressedPct}%, generating an expected loss of ${formatCurrency(s.results.expectedLossStressed)} — representing a ${formatCurrency(elIncrease)} increase above current expected loss.${hasShortfall ? ` A capital shortfall of ${formatCurrency(s.results.capitalShortfall)} would require immediate capital action.` : " Capital buffer remains adequate under this scenario."} Average monthly repayments would increase by ${s.results.avgRepaymentIncrease.toFixed(1)}%, with ${s.results.projectedDefaults} projected additional defaults.`;
  }
  if (s.type === "property") {
    return `Under this GFC-style property correction, a 20% decline in national median property values would push approximately 22% of the portfolio above 90% LVR. Portfolio PD would increase from ${pdBasePct}% to ${pdStressedPct}%, with an expected loss of ${formatCurrency(s.results.expectedLossStressed)} — a ${formatCurrency(elIncrease)} increase. While repayment levels are unchanged, collateral erosion increases LGD exposure significantly. ${s.results.projectedDefaults} defaults are projected under this scenario.${hasShortfall ? ` A capital shortfall of ${formatCurrency(s.results.capitalShortfall)} is identified.` : " Capital buffer holds under this scenario."}`;
  }
  if (s.type === "unemployment") {
    return `A COVID-scale unemployment shock (+3pp) would impair income for approximately 8% of borrowers, with correlated property value decline of 8%. Portfolio PD rises from ${pdBasePct}% to ${pdStressedPct}%, with expected losses of ${formatCurrency(s.results.expectedLossStressed)} (increase of ${formatCurrency(elIncrease)}). ${s.results.portfolioInStress.toFixed(1)}% of the portfolio is estimated to face financial stress. ${s.results.projectedDefaults} defaults projected.${hasShortfall ? ` Capital shortfall: ${formatCurrency(s.results.capitalShortfall)}.` : " No capital shortfall under this scenario."}`;
  }
  return `This combined severe shock — simultaneous rate increase, property decline, and unemployment rise — represents the most adverse scenario modelled. Portfolio PD would surge from ${pdBasePct}% to ${pdStressedPct}%, and ${s.results.portfolioInStress.toFixed(1)}% of the portfolio would face repayment stress. Expected losses of ${formatCurrency(s.results.expectedLossStressed)} represent a ${formatCurrency(elIncrease)} uplift. A capital shortfall of ${formatCurrency(s.results.capitalShortfall)} would require immediate remediation. ${s.results.projectedDefaults} defaults are projected under this combined scenario.`;
}

export default function StressTestPage() {
  const [selectedId, setSelectedId] = useState(stressScenarios[0].id);
  const selected = stressScenarios.find((s) => s.id === selectedId) ?? stressScenarios[0];
  const sev = severityConfig[selected.severity];
  const typ = typeConfig[selected.type];
  const baseline = portfolioSnapshot.expectedLoss;
  const pdBasePct = portfolioSnapshot.weightedPD * 100;
  const pdStressedPct = selected.results.portfolioPDStressed * 100;
  const elIncrease = selected.results.expectedLossStressed - baseline;

  return (
    <AppShell>
      <div className="p-6" style={{ maxWidth: "1400px", margin: "0 auto" }}>

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-1">
            <Activity size={15} style={{ color: "#3b82f6" }} />
            <span className="text-xs font-medium" style={{ color: "#3b82f6" }}>APRA APG 223 §35</span>
          </div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Stress Testing</h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
            APRA APG 223 §35 — Portfolio stress scenarios · Monthly automated runs
          </p>
        </div>

        <div className="flex gap-5" style={{ alignItems: "flex-start" }}>

          {/* Left: Scenario selector */}
          <div className="space-y-2 flex-shrink-0" style={{ width: "240px" }}>
            {stressScenarios.map((s) => {
              const sv = severityConfig[s.severity];
              const ty = typeConfig[s.type];
              const isSelected = s.id === selectedId;
              return (
                <button
                  key={s.id}
                  onClick={() => setSelectedId(s.id)}
                  className="w-full text-left rounded border p-3.5 transition-all"
                  style={{
                    background: isSelected ? "rgba(29,78,216,0.1)" : "var(--bg-card)",
                    borderColor: isSelected ? "rgba(59,130,246,0.4)" : "#1e2a3a",
                  }}
                >
                  <p className="text-sm font-medium text-white mb-1.5">{s.name}</p>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span
                      className="text-xs px-1.5 py-0.5 rounded font-medium"
                      style={{ color: ty.color, background: `${ty.color}18`, border: `1px solid ${ty.color}30` }}
                    >
                      {ty.label}
                    </span>
                    <span
                      className="text-xs px-1.5 py-0.5 rounded font-medium"
                      style={{ color: sv.color, background: sv.bg, border: `1px solid ${sv.border}` }}
                    >
                      {sv.label}
                    </span>
                  </div>
                  <p className="text-xs mt-1.5 line-clamp-2" style={{ color: "var(--text-faint)" }}>{s.description}</p>
                </button>
              );
            })}
          </div>

          {/* Right: Scenario detail */}
          <div className="flex-1 space-y-4 min-w-0">

            {/* Scenario header */}
            <div className="rounded border p-5" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <h2 className="text-lg font-bold text-white">{selected.name}</h2>
                  <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>{selected.description}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span
                    className="text-xs px-2 py-1 rounded font-medium"
                    style={{ color: typ.color, background: `${typ.color}18`, border: `1px solid ${typ.color}30` }}
                  >
                    {typ.label}
                  </span>
                  <span
                    className="text-xs px-2 py-1 rounded font-medium"
                    style={{ color: sev.color, background: sev.bg, border: `1px solid ${sev.border}` }}
                  >
                    {sev.label} Severity
                  </span>
                </div>
              </div>

              {/* Assumptions */}
              <h3 className="text-xs font-semibold mb-2" style={{ color: "var(--text-secondary)" }}>SCENARIO ASSUMPTIONS</h3>
              <div className="rounded overflow-hidden border" style={{ borderColor: "var(--border)" }}>
                <table className="w-full text-xs">
                  <tbody>
                    {selected.assumptions.map((a, i) => (
                      <tr
                        key={i}
                        className="border-b last:border-b-0"
                        style={{ borderColor: "var(--border)", background: i % 2 === 0 ? "rgba(30,42,58,0.3)" : "transparent" }}
                      >
                        <td className="px-4 py-2.5 font-medium" style={{ color: "var(--text-muted)", width: "40%" }}>{a.label}</td>
                        <td className="px-4 py-2.5 font-mono font-medium" style={{ color: "var(--text-primary)" }}>{a.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Impact Results grid */}
            <div className="grid grid-cols-4 gap-3">
              {/* Portfolio PD Stressed */}
              <div className="rounded border p-4" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
                <p className="text-xs mb-2" style={{ color: "var(--text-muted)" }}>Portfolio PD (Stressed)</p>
                <p className="text-xl font-bold font-mono" style={{ color: "#ef4444" }}>
                  {pdStressedPct.toFixed(1)}%
                </p>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="text-xs font-mono" style={{ color: "var(--text-faint)" }}>Base: {pdBasePct.toFixed(1)}%</span>
                  <span className="text-xs font-mono font-medium" style={{ color: "#ef4444" }}>
                    +{(selected.results.pdUplift * 100).toFixed(1)}pp
                  </span>
                </div>
              </div>

              {/* Expected Loss Stressed */}
              <div className="rounded border p-4" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
                <p className="text-xs mb-2" style={{ color: "var(--text-muted)" }}>Expected Loss (Stressed)</p>
                <p className="text-xl font-bold font-mono" style={{ color: "#ef4444" }}>
                  {formatCurrency(selected.results.expectedLossStressed)}
                </p>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="text-xs font-mono" style={{ color: "var(--text-faint)" }}>Base: {formatCurrency(baseline)}</span>
                  <span className="text-xs font-mono font-medium" style={{ color: "#ef4444" }}>
                    +{formatCurrency(elIncrease)}
                  </span>
                </div>
              </div>

              {/* Portfolio in Stress */}
              <div className="rounded border p-4" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
                <p className="text-xs mb-2" style={{ color: "var(--text-muted)" }}>Portfolio in Stress</p>
                <p className="text-xl font-bold font-mono" style={{ color: "#f59e0b" }}>
                  {selected.results.portfolioInStress.toFixed(1)}%
                </p>
                <p className="text-xs mt-1" style={{ color: "var(--text-faint)" }}>Repayment &gt;40% of income</p>
              </div>

              {/* Projected Defaults */}
              <div className="rounded border p-4" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
                <p className="text-xs mb-2" style={{ color: "var(--text-muted)" }}>Projected Defaults</p>
                <p className="text-xl font-bold font-mono" style={{ color: "#ef4444" }}>
                  {selected.results.projectedDefaults}
                </p>
                <p className="text-xs mt-1" style={{ color: "var(--text-faint)" }}>Estimated under scenario</p>
              </div>
            </div>

            {/* Capital Adequacy + Repayment Impact */}
            <div className="grid grid-cols-2 gap-4">
              {/* Capital */}
              <div
                className="rounded border p-4"
                style={{
                  background: selected.results.capitalShortfall > 0 ? "rgba(239,68,68,0.05)" : "rgba(16,185,129,0.05)",
                  borderColor: selected.results.capitalShortfall > 0 ? "rgba(239,68,68,0.25)" : "rgba(16,185,129,0.25)",
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  {selected.results.capitalShortfall > 0 ? (
                    <AlertTriangle size={13} style={{ color: "#ef4444" }} />
                  ) : (
                    <CheckCircle2 size={13} style={{ color: "#10b981" }} />
                  )}
                  <p className="text-xs font-semibold" style={{ color: selected.results.capitalShortfall > 0 ? "#ef4444" : "#10b981" }}>
                    Capital Adequacy
                  </p>
                </div>
                {selected.results.capitalShortfall > 0 ? (
                  <p className="text-sm font-mono font-bold" style={{ color: "#ef4444" }}>
                    Shortfall: {formatCurrency(selected.results.capitalShortfall)}
                  </p>
                ) : (
                  <p className="text-sm font-mono font-medium" style={{ color: "#10b981" }}>
                    No capital shortfall — buffer adequate ✓
                  </p>
                )}
              </div>

              {/* Repayment Impact */}
              <div className="rounded border p-4" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp size={13} style={{ color: "#3b82f6" }} />
                  <p className="text-xs font-semibold" style={{ color: "var(--text-secondary)" }}>Repayment Impact</p>
                </div>
                {selected.results.avgRepaymentIncrease > 0 ? (
                  <p className="text-sm font-mono font-bold" style={{ color: "#f59e0b" }}>
                    Average increase: +{selected.results.avgRepaymentIncrease.toFixed(1)}%
                  </p>
                ) : (
                  <p className="text-sm font-mono" style={{ color: "var(--text-faint)" }}>
                    Not applicable for this scenario type
                  </p>
                )}
              </div>
            </div>

            {/* Risk Narrative */}
            <div className="rounded border p-5" style={{ background: "var(--bg-panel)", borderColor: "var(--border)" }}>
              <h3 className="text-xs font-semibold mb-3" style={{ color: "var(--text-secondary)" }}>RISK NARRATIVE</h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {narrativeFor(selected, baseline)}
              </p>
            </div>

            {/* Compliance footer */}
            <div className="rounded border px-5 py-3" style={{ background: "rgba(16,185,129,0.03)", borderColor: "rgba(16,185,129,0.15)" }}>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={13} style={{ color: "#10b981" }} />
                <p className="text-xs font-mono" style={{ color: "#34d399" }}>
                  All scenarios comply with APRA APG 223 §35-37 minimum stress testing requirements. Scenarios reviewed monthly.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </AppShell>
  );
}
