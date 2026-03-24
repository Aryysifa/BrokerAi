"use client";

import BorrowerShell from "@/components/BorrowerShell";
import { useState } from "react";
import { Info, Star } from "lucide-react";

type RateType = "variable" | "1y" | "2y" | "3y" | "5y";
type Purpose = "owner" | "investment";

interface LenderData {
  name: string;
  initials: string;
  color: string;
  variable: number;
  fixed1y: number;
  fixed2y: number;
  fixed3y: number;
  fixed5y: number;
  comparisonRate: number;
  offset: boolean;
  redraw: boolean;
  extraRepayments: boolean;
  bestFor: boolean;
}

const lenders: LenderData[] = [
  { name: "Commonwealth Bank", initials: "CBA", color: "#f59e0b", variable: 5.89, fixed1y: 5.59, fixed2y: 5.49, fixed3y: 5.44, fixed5y: 5.69, comparisonRate: 6.12, offset: true, redraw: true, extraRepayments: true, bestFor: true },
  { name: "ANZ", initials: "ANZ", color: "#3b82f6", variable: 5.94, fixed1y: 5.64, fixed2y: 5.54, fixed3y: 5.49, fixed5y: 5.74, comparisonRate: 6.18, offset: true, redraw: true, extraRepayments: true, bestFor: false },
  { name: "Westpac", initials: "WBC", color: "#ef4444", variable: 6.04, fixed1y: 5.74, fixed2y: 5.64, fixed3y: 5.59, fixed5y: 5.84, comparisonRate: 6.27, offset: false, redraw: true, extraRepayments: true, bestFor: false },
  { name: "NAB", initials: "NAB", color: "#8b5cf6", variable: 5.99, fixed1y: 5.69, fixed2y: 5.59, fixed3y: 5.54, fixed5y: 5.79, comparisonRate: 6.22, offset: true, redraw: true, extraRepayments: true, bestFor: false },
  { name: "Macquarie", initials: "MAC", color: "#06b6d4", variable: 5.79, fixed1y: 5.49, fixed2y: 5.39, fixed3y: 5.34, fixed5y: 5.59, comparisonRate: 6.03, offset: true, redraw: true, extraRepayments: true, bestFor: false },
  { name: "ING", initials: "ING", color: "#f97316", variable: 5.84, fixed1y: 5.54, fixed2y: 5.44, fixed3y: 5.39, fixed5y: 5.64, comparisonRate: 6.07, offset: false, redraw: true, extraRepayments: true, bestFor: false },
  { name: "Suncorp", initials: "SUN", color: "#10b981", variable: 6.09, fixed1y: 5.79, fixed2y: 5.69, fixed3y: 5.64, fixed5y: 5.89, comparisonRate: 6.32, offset: false, redraw: false, extraRepayments: true, bestFor: false },
  { name: "Bank of Qld", initials: "BOQ", color: "#ec4899", variable: 6.14, fixed1y: 5.84, fixed2y: 5.74, fixed3y: 5.69, fixed5y: 5.94, comparisonRate: 6.37, offset: false, redraw: true, extraRepayments: false, bestFor: false },
];

const rateKey: Record<RateType, keyof LenderData> = {
  variable: "variable",
  "1y": "fixed1y",
  "2y": "fixed2y",
  "3y": "fixed3y",
  "5y": "fixed5y",
};

const tabLabels: Record<RateType, string> = {
  variable: "Variable",
  "1y": "1Y Fixed",
  "2y": "2Y Fixed",
  "3y": "3Y Fixed",
  "5y": "5Y Fixed",
};

function Check() {
  return <span className="text-emerald-400 text-sm font-bold">✓</span>;
}
function Cross() {
  return <span className="text-slate-600 text-sm">–</span>;
}

export default function RatesPage() {
  const [activeTab, setActiveTab] = useState<RateType>("variable");
  const [purpose, setPurpose] = useState<Purpose>("owner");

  const investmentOffset = purpose === "investment" ? 0.3 : 0;

  const sorted = [...lenders].sort((a, b) => {
    const ak = rateKey[activeTab];
    return (a[ak] as number) - (b[ak] as number);
  });

  const lowestRate = Math.min(...sorted.map((l) => (l[rateKey[activeTab]] as number) + investmentOffset));

  return (
    <BorrowerShell>
      <div className="p-8 max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>Rate Comparison</h1>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>Compare home loan rates from major Australian lenders</p>
        </div>

        {/* Info Banner */}
        <div
          className="flex items-start gap-3 rounded p-4 mb-6"
          style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)" }}
        >
          <Info size={15} style={{ color: "#93c5fd" }} className="flex-shrink-0 mt-0.5" />
          <p className="text-xs" style={{ color: "#93c5fd" }}>
            Rates last updated: today. Based on $500,000 loan, 30-year term, 80% LVR, principal & interest.
            Rates shown are indicative only and may vary.
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mb-5">
          {/* Purpose Toggle */}
          <div className="flex rounded p-1" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
            {(["owner", "investment"] as Purpose[]).map((p) => (
              <button
                key={p}
                onClick={() => setPurpose(p)}
                className="px-4 py-1.5 rounded text-xs font-medium transition-all"
                style={{
                  background: purpose === p ? "#1e2a3a" : "transparent",
                  color: purpose === p ? "#e2e8f0" : "#64748b",
                }}
              >
                {p === "owner" ? "Owner-Occupied" : "Investment"}
              </button>
            ))}
          </div>

          {/* Rate Type Tabs */}
          <div className="flex gap-1 rounded p-1" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
            {(Object.keys(tabLabels) as RateType[]).map((t) => (
              <button
                key={t}
                onClick={() => setActiveTab(t)}
                className="px-3 py-1.5 rounded text-xs font-medium transition-all"
                style={{
                  background: activeTab === t ? "linear-gradient(135deg, #1d4ed8, #7c3aed)" : "transparent",
                  color: activeTab === t ? "white" : "#64748b",
                }}
              >
                {tabLabels[t]}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="rounded border overflow-hidden" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)" }}>
                <th className="text-left px-5 py-3 text-xs font-medium" style={{ color: "var(--text-muted)" }}>Lender</th>
                <th className="text-right px-4 py-3 text-xs font-medium" style={{ color: "var(--text-muted)" }}>{tabLabels[activeTab]} Rate</th>
                <th className="text-right px-4 py-3 text-xs font-medium" style={{ color: "var(--text-muted)" }}>Comparison Rate</th>
                <th className="text-center px-4 py-3 text-xs font-medium" style={{ color: "var(--text-muted)" }}>Offset</th>
                <th className="text-center px-4 py-3 text-xs font-medium" style={{ color: "var(--text-muted)" }}>Redraw</th>
                <th className="text-center px-4 py-3 text-xs font-medium" style={{ color: "var(--text-muted)" }}>Extra Repay</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {sorted.map((lender, i) => {
                const rate = (lender[rateKey[activeTab]] as number) + investmentOffset;
                const isLowest = rate === lowestRate;
                return (
                  <tr
                    key={lender.name}
                    className="transition-colors hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
                    style={{
                      borderBottom: i < sorted.length - 1 ? "1px solid #1e2a3a" : "none",
                      background: isLowest ? "rgba(16,185,129,0.04)" : undefined,
                    }}
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                          style={{ background: lender.color + "25", color: lender.color }}
                        >
                          {lender.initials}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">{lender.name}</p>
                          {lender.bestFor && (
                            <div className="flex items-center gap-1 mt-0.5">
                              <Star size={10} className="text-amber-400" />
                              <span className="text-xs text-amber-400">Best for your profile</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {isLowest && (
                          <span
                            className="text-xs px-1.5 py-0.5 rounded-full font-medium"
                            style={{ background: "rgba(16,185,129,0.15)", color: "#34d399" }}
                          >
                            Lowest
                          </span>
                        )}
                        <span className={`text-base font-bold ${isLowest ? "text-emerald-400" : "text-white"}`}>
                          {rate.toFixed(2)}%
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right text-sm" style={{ color: "var(--text-muted)" }}>
                      {(lender.comparisonRate + investmentOffset).toFixed(2)}%
                    </td>
                    <td className="px-4 py-4 text-center">
                      {lender.offset ? <Check /> : <Cross />}
                    </td>
                    <td className="px-4 py-4 text-center">
                      {lender.redraw ? <Check /> : <Cross />}
                    </td>
                    <td className="px-4 py-4 text-center">
                      {lender.extraRepayments ? <Check /> : <Cross />}
                    </td>
                    <td className="px-4 py-4">
                      <button
                        className="px-3 py-1.5 rounded text-xs font-medium transition-all hover:opacity-90"
                        style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)", color: "white" }}
                      >
                        Apply
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="text-xs mt-4 text-center" style={{ color: "#334155" }}>
          * Comparison rates are based on a $150,000 loan over 25 years. Warning: this comparison rate is true only for
          the examples given and may not include all fees and charges.
        </p>
      </div>
    </BorrowerShell>
  );
}
