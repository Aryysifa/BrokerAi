"use client";

import AppShell from "@/components/AppShell";
import Link from "next/link";
import { ShieldAlert, AlertTriangle, CheckCircle2, ArrowUpRight } from "lucide-react";
import {
  portfolioSnapshot,
  lvrBuckets,
  geoConcentration,
  topRiskExposures,
} from "@/lib/risk-data";
import { formatCurrency } from "@/lib/data";

const totalLVRVolume = lvrBuckets.reduce((s, b) => s + b.volume, 0);

function pdColor(pd: number) {
  if (pd < 0.02) return "#10b981";
  if (pd < 0.05) return "#f59e0b";
  return "#ef4444";
}

export default function RiskDashboardPage() {
  const snap = portfolioSnapshot;
  const withinTarget = snap.currentDefaultRate <= snap.defaultTarget;

  // Risk split based on topRiskExposures PD threshold
  const goodRisk = topRiskExposures.filter((e) => e.pd < 0.02).length;
  const badRisk = topRiskExposures.filter((e) => e.pd >= 0.02).length;
  const totalExposures = topRiskExposures.length;
  const goodPct = Math.round((goodRisk / totalExposures) * 100);
  const badPct = 100 - goodPct;

  // Sort by EL descending
  const sortedExposures = [...topRiskExposures].sort((a, b) => b.el - a.el);

  return (
    <AppShell>
      <div className="p-6 space-y-6" style={{ maxWidth: "1400px", margin: "0 auto" }}>

        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <ShieldAlert size={15} style={{ color: "#8b5cf6" }} />
              <span className="text-xs font-medium" style={{ color: "#8b5cf6" }}>Risk Intelligence Engine</span>
            </div>
            <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Portfolio Risk Dashboard</h1>
            <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
              As at {snap.asAt} · {snap.portfolioCount.toLocaleString()} total loans · {snap.activeCount} active pipeline
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs" style={{ color: "var(--text-faint)" }}>Last calculated</p>
            <p className="text-sm font-mono font-medium text-white">{snap.asAt}</p>
          </div>
        </div>

        {/* Section 1: KPI Bar */}
        <div className="grid grid-cols-5 gap-3">
          {/* Total EAD */}
          <div className="rounded border p-4" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
            <p className="text-xs mb-2" style={{ color: "var(--text-muted)" }}>Total EAD</p>
            <p className="text-2xl font-bold font-mono text-white">{formatCurrency(snap.totalEAD)}</p>
            <p className="text-xs mt-1" style={{ color: "var(--text-faint)" }}>Active exposure</p>
          </div>

          {/* Portfolio PD */}
          <div className="rounded border p-4" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
            <p className="text-xs mb-2" style={{ color: "var(--text-muted)" }}>Portfolio PD</p>
            <p className="text-2xl font-bold font-mono" style={{ color: "#f59e0b" }}>
              {(snap.weightedPD * 100).toFixed(1)}%
            </p>
            <p className="text-xs mt-1" style={{ color: "var(--text-faint)" }}>Weighted average</p>
          </div>

          {/* Expected Loss */}
          <div className="rounded border p-4" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
            <p className="text-xs mb-2" style={{ color: "var(--text-muted)" }}>Expected Loss</p>
            <p className="text-2xl font-bold font-mono text-white">{formatCurrency(snap.expectedLoss)}</p>
            <p className="text-xs mt-1" style={{ color: "var(--text-faint)" }}>EL = PD × LGD × EAD</p>
          </div>

          {/* EL Rate with gauge */}
          <div className="rounded border p-4" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
            <p className="text-xs mb-2" style={{ color: "var(--text-muted)" }}>EL Rate</p>
            <p className="text-2xl font-bold font-mono" style={{ color: "#10b981" }}>
              {(snap.elRate * 100).toFixed(2)}%
            </p>
            {/* Gauge bar: 0% → 5% range, target at 2% */}
            <div className="mt-2 relative">
              <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "#1e2a3a" }}>
                <div
                  className="h-1.5 rounded-full"
                  style={{
                    width: `${Math.min((snap.elRate / 0.05) * 100, 100)}%`,
                    background: "#10b981",
                  }}
                />
              </div>
              {/* Target marker at 40% (2% of 5%) */}
              <div
                className="absolute top-0 w-px h-1.5"
                style={{ left: "40%", background: "#f59e0b" }}
              />
            </div>
            <div className="flex justify-between mt-0.5">
              <span className="text-xs font-mono" style={{ color: "var(--text-faint)" }}>0%</span>
              <span className="text-xs font-mono" style={{ color: "#f59e0b" }}>▲2%</span>
              <span className="text-xs font-mono" style={{ color: "var(--text-faint)" }}>5%</span>
            </div>
          </div>

          {/* Capital Requirement */}
          <div className="rounded border p-4" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
            <p className="text-xs mb-2" style={{ color: "var(--text-muted)" }}>Capital Requirement</p>
            <p className="text-2xl font-bold font-mono text-white">{formatCurrency(snap.capitalRequirement)}</p>
            <p className="text-xs mt-1" style={{ color: "var(--text-faint)" }}>Regulatory capital buffer</p>
          </div>
        </div>

        {/* Status Bar */}
        <div
          className="rounded border px-5 py-3 flex items-center gap-3"
          style={{
            background: withinTarget ? "rgba(16,185,129,0.05)" : "rgba(239,68,68,0.05)",
            borderColor: withinTarget ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)",
          }}
        >
          {withinTarget ? (
            <CheckCircle2 size={14} style={{ color: "#10b981" }} />
          ) : (
            <AlertTriangle size={14} style={{ color: "#ef4444" }} />
          )}
          <p className="text-xs font-mono" style={{ color: withinTarget ? "#10b981" : "#ef4444" }}>
            Portfolio default target: {(snap.defaultTarget * 100).toFixed(2)}% · Current rate:{" "}
            {(snap.currentDefaultRate * 100).toFixed(2)}% · Status:{" "}
            {withinTarget ? "WITHIN TARGET ✓" : "BREACHING TARGET ✗"}
          </p>
        </div>

        {/* Section 2: Risk Classification Summary */}
        <div className="rounded border p-5" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
          <h2 className="text-sm font-semibold  mb-4">Risk Classification — Active Pipeline</h2>
          <div className="grid grid-cols-2 gap-6 mb-4">
            {/* Good Risk */}
            <div className="rounded border p-4" style={{ background: "rgba(16,185,129,0.05)", borderColor: "rgba(16,185,129,0.2)" }}>
              <p className="text-xs mb-1" style={{ color: "#10b981" }}>Good Risk · PD &lt; 2%</p>
              <p className="text-4xl font-bold font-mono" style={{ color: "#10b981" }}>{goodRisk}</p>
              <p className="text-sm font-mono mt-1" style={{ color: "#34d399" }}>{goodPct}% of active pipeline</p>
            </div>
            {/* Bad Risk */}
            <div className="rounded border p-4" style={{ background: "rgba(239,68,68,0.05)", borderColor: "rgba(239,68,68,0.2)" }}>
              <p className="text-xs mb-1" style={{ color: "#f59e0b" }}>Elevated Risk · PD ≥ 2%</p>
              <p className="text-4xl font-bold font-mono" style={{ color: "#f59e0b" }}>{badRisk}</p>
              <p className="text-sm font-mono mt-1" style={{ color: "#fbbf24" }}>{badPct}% of active pipeline</p>
            </div>
          </div>
          {/* Split bar */}
          <div className="h-2 rounded-full overflow-hidden flex mb-3">
            <div style={{ width: `${goodPct}%`, background: "#10b981" }} />
            <div style={{ width: `${badPct}%`, background: "#f59e0b" }} />
          </div>
          <p className="text-xs" style={{ color: "var(--text-faint)" }}>
            The 2% PD threshold is calibrated to maintain the portfolio default target of{" "}
            {(snap.currentDefaultRate * 100).toFixed(2)}%. Applications above this threshold require senior credit approval.
          </p>
        </div>

        {/* Section 3: Two columns — LVR + Geo */}
        <div className="grid gap-5" style={{ gridTemplateColumns: "60% 1fr" }}>

          {/* LEFT: LVR Concentration */}
          <div className="rounded border p-5" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
            <h2 className="text-sm font-semibold  mb-4">LVR Concentration</h2>
            <table className="w-full text-xs">
              <thead>
                <tr style={{ color: "var(--text-faint)" }}>
                  <th className="text-left font-medium pb-2">LVR Band</th>
                  <th className="text-right font-medium pb-2">Count</th>
                  <th className="text-left font-medium pb-2 pl-3">Volume</th>
                  <th className="text-right font-medium pb-2">Avg PD</th>
                  <th className="text-center font-medium pb-2">Risk</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: "var(--border)" }}>
                {lvrBuckets.map((b) => {
                  const volPct = (b.volume / totalLVRVolume) * 100;
                  return (
                    <tr key={b.label} style={{ borderColor: "var(--border)" }}>
                      <td className="py-2.5">
                        <span className="font-mono font-medium text-white">{b.label}</span>
                      </td>
                      <td className="py-2.5 text-right font-mono" style={{ color: "var(--text-secondary)" }}>
                        {b.count.toLocaleString()}
                      </td>
                      <td className="py-2.5 pl-3">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 rounded-full" style={{ background: "#1e2a3a", minWidth: "80px" }}>
                            <div
                              className="h-1.5 rounded-full"
                              style={{ width: `${volPct}%`, background: b.color }}
                            />
                          </div>
                          <span className="font-mono text-xs w-16 text-right" style={{ color: "var(--text-secondary)" }}>
                            ${(b.volume / 1e9).toFixed(1)}B
                          </span>
                        </div>
                      </td>
                      <td className="py-2.5 text-right font-mono font-medium" style={{ color: pdColor(b.avgPD) }}>
                        {(b.avgPD * 100).toFixed(1)}%
                      </td>
                      <td className="py-2.5 text-center">
                        <span className="inline-block w-2 h-2 rounded-full" style={{ background: b.color }} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="mt-4 rounded px-3 py-2" style={{ background: "rgba(16,185,129,0.05)", border: "1px solid rgba(16,185,129,0.15)" }}>
              <p className="text-xs font-mono" style={{ color: "#34d399" }}>
                APG 223 §30: LVR &gt;90% at 1.8% of portfolio — within 10% limit ✓
              </p>
            </div>
          </div>

          {/* RIGHT: Geographic Concentration */}
          <div className="rounded border p-5" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
            <h2 className="text-sm font-semibold  mb-4">Geographic Concentration</h2>
            <table className="w-full text-xs">
              <thead>
                <tr style={{ color: "var(--text-faint)" }}>
                  <th className="text-left font-medium pb-2">State</th>
                  <th className="text-left font-medium pb-2">Share</th>
                  <th className="text-right font-medium pb-2">Avg LVR</th>
                  <th className="text-right font-medium pb-2">Default %</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: "var(--border)" }}>
                {geoConcentration.map((g) => {
                  const isWarning = g.share >= 35;
                  return (
                    <tr
                      key={g.state}
                      style={{
                        borderColor: "var(--border)",
                        background: isWarning ? "rgba(245,158,11,0.04)" : "transparent",
                      }}
                    >
                      <td className="py-2.5">
                        <span className="font-mono font-medium" style={{ color: isWarning ? "#f59e0b" : "#e2e8f0" }}>
                          {g.state}
                        </span>
                      </td>
                      <td className="py-2.5">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 rounded-full" style={{ background: "#1e2a3a", width: "50px" }}>
                            <div
                              className="h-1.5 rounded-full"
                              style={{
                                width: `${(g.share / 40) * 100}%`,
                                background: isWarning ? "#f59e0b" : "#3b82f6",
                              }}
                            />
                          </div>
                          <span className="font-mono text-xs" style={{ color: isWarning ? "#f59e0b" : "#94a3b8" }}>
                            {g.share}%
                          </span>
                        </div>
                      </td>
                      <td className="py-2.5 text-right font-mono" style={{ color: "var(--text-secondary)" }}>
                        {g.avgLVR.toFixed(1)}%
                      </td>
                      <td className="py-2.5 text-right font-mono" style={{ color: g.defaultRate > 2 ? "#ef4444" : "#94a3b8" }}>
                        {g.defaultRate.toFixed(1)}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="mt-4 rounded px-3 py-2" style={{ background: "rgba(245,158,11,0.05)", border: "1px solid rgba(245,158,11,0.15)" }}>
              <p className="text-xs font-mono" style={{ color: "#fbbf24" }}>
                NSW at 38.1% — approaching 40% internal limit
              </p>
            </div>
          </div>
        </div>

        {/* Section 4: Top Risk Exposures */}
        <div className="rounded border p-5" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
          <h2 className="text-sm font-semibold  mb-4">Top Risk Exposures</h2>
          <table className="w-full text-xs">
            <thead>
              <tr style={{ color: "var(--text-faint)", borderBottom: "1px solid var(--border)" }}>
                <th className="text-left font-medium pb-2">App ID</th>
                <th className="text-left font-medium pb-2">Applicant</th>
                <th className="text-right font-medium pb-2">EAD</th>
                <th className="text-right font-medium pb-2">PD</th>
                <th className="text-right font-medium pb-2">LGD</th>
                <th className="text-right font-medium pb-2">Expected Loss</th>
                <th className="text-right font-medium pb-2">LVR</th>
                <th className="text-left font-medium pb-2 pl-3">Risk Flag</th>
                <th className="text-center font-medium pb-2"></th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: "var(--border)" }}>
              {sortedExposures.map((e) => (
                <tr key={e.appId} style={{ borderColor: "var(--border)" }}>
                  <td className="py-3">
                    <span className="font-mono text-xs" style={{ color: "#3b82f6" }}>{e.appId}</span>
                  </td>
                  <td className="py-3">
                    <span className="text-white">{e.applicantName}</span>
                  </td>
                  <td className="py-3 text-right font-mono" style={{ color: "var(--text-primary)" }}>
                    {formatCurrency(e.ead)}
                  </td>
                  <td className="py-3 text-right font-mono font-medium" style={{ color: pdColor(e.pd) }}>
                    {(e.pd * 100).toFixed(1)}%
                  </td>
                  <td className="py-3 text-right font-mono" style={{ color: "var(--text-secondary)" }}>
                    {(e.lgd * 100).toFixed(0)}%
                  </td>
                  <td className="py-3 text-right font-mono font-medium" style={{ color: e.el > 15000 ? "#ef4444" : "#e2e8f0" }}>
                    {formatCurrency(e.el)}
                  </td>
                  <td className="py-3 text-right font-mono" style={{ color: e.lvr > 80 ? "#f59e0b" : "#94a3b8" }}>
                    {e.lvr.toFixed(1)}%
                  </td>
                  <td className="py-3 pl-3">
                    {e.riskFlag ? (
                      <div className="flex items-center gap-1.5">
                        <AlertTriangle size={11} style={{ color: "#f59e0b" }} />
                        <span style={{ color: "#fbbf24" }}>{e.riskFlag}</span>
                      </div>
                    ) : (
                      <span style={{ color: "var(--text-faint)" }}>—</span>
                    )}
                  </td>
                  <td className="py-3 text-center">
                    <Link
                      href={`/applications/${e.appId}`}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs border transition-all hover:border-blue-500/40 hover:text-blue-400"
                      style={{ borderColor: "var(--border)", color: "var(--text-faint)" }}
                    >
                      <ArrowUpRight size={10} />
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
