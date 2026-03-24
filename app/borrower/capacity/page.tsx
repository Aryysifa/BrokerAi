"use client";

import BorrowerShell from "@/components/BorrowerShell";
import { useState } from "react";
import { Info } from "lucide-react";

type EmploymentType = "payg" | "self_employed" | "contractor";

export default function CapacityPage() {
  const [annualIncome, setAnnualIncome] = useState(95000);
  const [partnerEnabled, setPartnerEnabled] = useState(false);
  const [partnerIncome, setPartnerIncome] = useState(0);
  const [monthlyExpenses, setMonthlyExpenses] = useState(3000);
  const [dependents, setDependents] = useState(0);
  const [existingDebts, setExistingDebts] = useState(8000);
  const [employmentType, setEmploymentType] = useState<EmploymentType>("payg");

  const employmentMultiplier = employmentType === "payg" ? 1 : employmentType === "contractor" ? 0.9 : 0.8;
  const totalIncome = (annualIncome + (partnerEnabled ? partnerIncome : 0)) * employmentMultiplier;

  const maxBorrow = Math.max(
    0,
    Math.round(totalIncome * 6 - existingDebts - dependents * 15000 - monthlyExpenses * 12 * 0.5)
  );
  const comfortable = Math.round(maxBorrow * 0.8);
  const maxProperty = maxBorrow > 0 ? Math.round(maxBorrow / 0.8) : 0;
  const monthlyRepayment = maxBorrow > 0 ? Math.round((maxBorrow * (0.0589 / 12)) / (1 - Math.pow(1 + 0.0589 / 12, -360))) : 0;

  const comfortPct = maxProperty > 0 ? Math.min(100, Math.round((comfortable / maxProperty) * 100)) : 0;
  const maxPct = maxProperty > 0 ? Math.min(100, Math.round((maxBorrow / maxProperty) * 100)) : 0;

  const inputCls = "w-full px-3 py-2.5 rounded-lg text-sm border outline-none focus:border-blue-500 transition-colors";
  const inputStyle = { background: "var(--bg-panel)", borderColor: "var(--border)", color: "var(--text-primary)" };
  const labelCls = "block text-xs font-medium mb-1.5";
  const labelStyle = { color: "var(--text-secondary)" };

  return (
    <BorrowerShell>
      <div className="p-8 max-w-5xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>Borrowing Capacity Calculator</h1>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            Estimate how much you can borrow based on your income and expenses
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* Left: Inputs */}
          <div className="space-y-5">
            <div className="rounded border p-6" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
              <h2 className="font-semibold text-white text-sm mb-5">Your Financial Details</h2>

              {/* Annual Income */}
              <div className="mb-5">
                <div className="flex items-center justify-between mb-1.5">
                  <label className={labelCls} style={labelStyle}>Annual Income</label>
                  <span className="text-xs font-semibold text-white">${annualIncome.toLocaleString()}</span>
                </div>
                <input
                  type="range" min={30000} max={500000} step={5000}
                  value={annualIncome}
                  onChange={(e) => setAnnualIncome(Number(e.target.value))}
                  className="w-full h-1.5 rounded-full appearance-none cursor-pointer mb-2"
                  style={{ background: `linear-gradient(to right, #3b82f6 ${((annualIncome - 30000) / 470000) * 100}%, #1e2a3a ${((annualIncome - 30000) / 470000) * 100}%)` }}
                />
                <input
                  className={inputCls} style={inputStyle} type="number"
                  value={annualIncome} onChange={(e) => setAnnualIncome(Number(e.target.value))}
                />
              </div>

              {/* Partner Income Toggle */}
              <div className="mb-5">
                <div className="flex items-center justify-between mb-3">
                  <label className={labelCls} style={{ ...labelStyle, marginBottom: 0 }}>Partner Income</label>
                  <button
                    onClick={() => setPartnerEnabled(!partnerEnabled)}
                    className="relative w-10 h-5 rounded-full transition-all"
                    style={{ background: partnerEnabled ? "#3b82f6" : "#1e2a3a" }}
                  >
                    <span
                      className="absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all"
                      style={{ left: partnerEnabled ? "calc(100% - 1.125rem)" : "0.125rem" }}
                    />
                  </button>
                </div>
                {partnerEnabled && (
                  <input
                    className={inputCls} style={inputStyle} type="number"
                    placeholder="Partner annual income"
                    value={partnerIncome || ""}
                    onChange={(e) => setPartnerIncome(Number(e.target.value))}
                  />
                )}
              </div>

              {/* Monthly Expenses */}
              <div className="mb-5">
                <div className="flex items-center justify-between mb-1.5">
                  <label className={labelCls} style={labelStyle}>Monthly Expenses</label>
                  <span className="text-xs font-semibold text-white">${monthlyExpenses.toLocaleString()}</span>
                </div>
                <input
                  type="range" min={500} max={15000} step={250}
                  value={monthlyExpenses}
                  onChange={(e) => setMonthlyExpenses(Number(e.target.value))}
                  className="w-full h-1.5 rounded-full appearance-none cursor-pointer mb-2"
                  style={{ background: `linear-gradient(to right, #3b82f6 ${((monthlyExpenses - 500) / 14500) * 100}%, #1e2a3a ${((monthlyExpenses - 500) / 14500) * 100}%)` }}
                />
                <input
                  className={inputCls} style={inputStyle} type="number"
                  value={monthlyExpenses} onChange={(e) => setMonthlyExpenses(Number(e.target.value))}
                />
              </div>

              {/* Dependents */}
              <div className="mb-5">
                <label className={labelCls} style={labelStyle}>Number of Dependents</label>
                <div className="flex gap-2">
                  {[0, 1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      onClick={() => setDependents(n)}
                      className="flex-1 py-2 rounded text-sm font-medium transition-all"
                      style={{
                        background: dependents === n ? "linear-gradient(135deg, #1d4ed8, #7c3aed)" : "var(--bg-panel)",
                        color: dependents === n ? "white" : "#64748b",
                        border: `1px solid ${dependents === n ? "transparent" : "#1e2a3a"}`,
                      }}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              {/* Existing Debts */}
              <div className="mb-5">
                <label className={labelCls} style={labelStyle}>Existing Debts (AUD)</label>
                <input
                  className={inputCls} style={inputStyle} type="number"
                  value={existingDebts} onChange={(e) => setExistingDebts(Number(e.target.value))}
                  placeholder="8000"
                />
              </div>

              {/* Employment Type */}
              <div>
                <label className={labelCls} style={labelStyle}>Employment Type</label>
                <div className="flex gap-2">
                  {([
                    { value: "payg", label: "PAYG" },
                    { value: "self_employed", label: "Self-Employed" },
                    { value: "contractor", label: "Contractor" },
                  ] as { value: EmploymentType; label: string }[]).map(({ value, label }) => (
                    <button
                      key={value}
                      onClick={() => setEmploymentType(value)}
                      className="flex-1 py-2 rounded text-xs font-medium transition-all"
                      style={{
                        background: employmentType === value ? "linear-gradient(135deg, #1d4ed8, #7c3aed)" : "var(--bg-panel)",
                        color: employmentType === value ? "white" : "#64748b",
                        border: `1px solid ${employmentType === value ? "transparent" : "#1e2a3a"}`,
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                {employmentType !== "payg" && (
                  <p className="text-xs mt-2" style={{ color: "#f59e0b" }}>
                    {employmentType === "contractor" ? "10% income haircut applied" : "20% income haircut applied"} for variable income assessment
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right: Results */}
          <div className="space-y-4">
            {/* Max Borrowing */}
            <div
              className="rounded p-6"
              style={{ background: "linear-gradient(135deg, rgba(29,78,216,0.15), rgba(124,58,237,0.15))", border: "1px solid rgba(29,78,216,0.3)" }}
            >
              <p className="text-xs font-medium mb-1" style={{ color: "#93c5fd" }}>Estimated Maximum Borrowing</p>
              <p className="text-5xl font-bold text-white mb-2">
                ${maxBorrow.toLocaleString()}
              </p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                Based on {employmentType === "payg" ? "PAYG" : employmentType === "contractor" ? "contractor" : "self-employed"} income of ${totalIncome.toLocaleString()}/yr
              </p>
            </div>

            {/* Sub-metrics */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded border p-4" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
                <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>Comfortable Borrowing</p>
                <p className="text-xl font-bold text-emerald-400">${comfortable.toLocaleString()}</p>
                <p className="text-xs mt-1" style={{ color: "var(--text-faint)" }}>80% of maximum</p>
              </div>
              <div className="rounded border p-4" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
                <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>Max Property Price</p>
                <p className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>${maxProperty.toLocaleString()}</p>
                <p className="text-xs mt-1" style={{ color: "var(--text-faint)" }}>At 80% LVR</p>
              </div>
              <div className="col-span-2 rounded border p-4" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
                <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>Est. Monthly Repayment</p>
                <p className="text-xl font-bold text-blue-400">${monthlyRepayment.toLocaleString()}</p>
                <p className="text-xs mt-1" style={{ color: "var(--text-faint)" }}>At 5.89% p.a. · 30 year term · P&amp;I</p>
              </div>
            </div>

            {/* Zone Bar */}
            <div className="rounded border p-5" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
              <h3 className="text-xs font-semibold text-white mb-4">Borrowing Zones</h3>
              <div className="relative h-4 rounded-full overflow-hidden mb-3" style={{ background: "#1e2a3a" }}>
                <div
                  className="absolute left-0 top-0 h-4 rounded-l-full transition-all duration-500"
                  style={{ width: `${comfortPct}%`, background: "#10b981" }}
                />
                <div
                  className="absolute top-0 h-4 transition-all duration-500"
                  style={{
                    left: `${comfortPct}%`,
                    width: `${maxPct - comfortPct}%`,
                    background: "#f59e0b",
                  }}
                />
              </div>
              <div className="flex items-center justify-between text-xs" style={{ color: "var(--text-muted)" }}>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  Comfortable
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  Maximum
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#1e2a3a" }} />
                  Above limit
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div
              className="rounded p-4 flex items-start gap-3"
              style={{ background: "rgba(100,116,139,0.08)", border: "1px solid var(--border)" }}
            >
              <Info size={14} style={{ color: "var(--text-muted)" }} className="flex-shrink-0 mt-0.5" />
              <p className="text-xs leading-relaxed" style={{ color: "var(--text-faint)" }}>
                This is an estimate only. Actual borrowing capacity is determined by your lender based on a full
                assessment including credit history, HEM expenses, and serviceability policy. Consult a licensed
                mortgage broker for personalised advice.
              </p>
            </div>
          </div>
        </div>
      </div>
    </BorrowerShell>
  );
}
