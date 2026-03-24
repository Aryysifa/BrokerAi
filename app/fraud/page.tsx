"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";
import {
  ScanSearch,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import {
  fraudChecks,
  fraudRiskColors,
  fraudOutcomeColors,
  DocumentFraudCheck,
} from "@/lib/risk-data";

function FraudScoreBar({ score }: { score: number }) {
  const color = score >= 60 ? "#ef4444" : score >= 30 ? "#f59e0b" : "#10b981";
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 rounded-full overflow-hidden flex-1" style={{ background: "#1e2a3a", minWidth: "80px" }}>
        <div
          className="h-1.5 rounded-full transition-all"
          style={{ width: `${score}%`, background: color }}
        />
      </div>
      <span className="font-mono text-xs font-bold" style={{ color, minWidth: "26px", textAlign: "right" }}>
        {score}
      </span>
    </div>
  );
}

function CheckResultIcon({ result }: { result: "pass" | "fail" | "warning" | "na" }) {
  if (result === "pass") return <CheckCircle2 size={13} style={{ color: "#10b981" }} />;
  if (result === "fail") return <XCircle size={13} style={{ color: "#ef4444" }} />;
  if (result === "warning") return <AlertTriangle size={13} style={{ color: "#f59e0b" }} />;
  return <span style={{ color: "var(--text-faint)" }}>—</span>;
}

function outcomeLabel(outcome: DocumentFraudCheck["outcome"]) {
  if (!outcome) return "Pending";
  const map: Record<string, string> = {
    cleared: "Cleared",
    referred_to_compliance: "Referred — Compliance",
    referred_to_police: "Referred — Police",
    pending: "Pending",
  };
  return map[outcome] ?? outcome;
}

const highRiskCases = fraudChecks.filter((c) => c.riskLevel === "high");

export default function FraudPage() {
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const selectedCase = fraudChecks.find((c) => c.appId === selectedAppId) ?? null;

  const clearedCount = fraudChecks.filter((c) => c.outcome === "cleared").length;
  const highCount = fraudChecks.filter((c) => c.riskLevel === "high").length;
  const referredCount = fraudChecks.filter((c) => c.outcome === "referred_to_compliance" || c.outcome === "referred_to_police").length;

  return (
    <AppShell>
      <div className="p-6 space-y-6" style={{ maxWidth: "1300px", margin: "0 auto" }}>

        {/* Header */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <ScanSearch size={15} style={{ color: "#06b6d4" }} />
            <span className="text-xs font-medium" style={{ color: "#06b6d4" }}>AI Document Verification</span>
          </div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Fraud Detection</h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
            AI document verification · Powered by computer vision and cross-reference analysis
          </p>
        </div>

        {/* Stats bar */}
        <div className="flex items-center gap-6 rounded border px-5 py-3" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
          <div className="flex items-center gap-2">
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>Cases analysed:</span>
            <span className="font-mono font-bold text-white">{fraudChecks.length}</span>
          </div>
          <div className="w-px h-4" style={{ background: "#1e2a3a" }} />
          <div className="flex items-center gap-2">
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>High Risk:</span>
            <span className="font-mono font-bold" style={{ color: "#ef4444" }}>{highCount}</span>
          </div>
          <div className="w-px h-4" style={{ background: "#1e2a3a" }} />
          <div className="flex items-center gap-2">
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>Referred to Compliance:</span>
            <span className="font-mono font-bold" style={{ color: "#f59e0b" }}>{referredCount}</span>
          </div>
          <div className="w-px h-4" style={{ background: "#1e2a3a" }} />
          <div className="flex items-center gap-2">
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>Cleared:</span>
            <span className="font-mono font-bold" style={{ color: "#10b981" }}>{clearedCount}</span>
          </div>
        </div>

        {/* Alert banner for high-risk cases */}
        {highRiskCases.length > 0 && (
          <div className="rounded border px-5 py-3 flex items-center gap-3" style={{ background: "rgba(239,68,68,0.06)", borderColor: "rgba(239,68,68,0.3)" }}>
            <AlertTriangle size={15} style={{ color: "#ef4444" }} />
            <p className="text-sm font-medium" style={{ color: "#ef4444" }}>
              {highRiskCases.length} application{highRiskCases.length > 1 ? "s" : ""} with HIGH fraud risk require{highRiskCases.length === 1 ? "s" : ""} review —{" "}
              {highRiskCases.map((c) => `${c.appId} ${c.applicantName}`).join(", ")}
            </p>
          </div>
        )}

        {/* Cases table */}
        <div className="rounded border overflow-hidden" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
          <table className="w-full text-xs">
            <thead>
              <tr style={{ background: "var(--bg-panel)", borderBottom: "1px solid var(--border)" }}>
                <th className="text-left font-semibold px-4 py-3" style={{ color: "var(--text-faint)" }}>App ID</th>
                <th className="text-left font-semibold px-4 py-3" style={{ color: "var(--text-faint)" }}>Applicant</th>
                <th className="text-left font-semibold px-4 py-3" style={{ color: "var(--text-faint)" }}>Submitted</th>
                <th className="text-left font-semibold px-4 py-3" style={{ color: "var(--text-faint)" }}>Documents</th>
                <th className="text-left font-semibold px-4 py-3" style={{ color: "var(--text-faint)", width: "160px" }}>Fraud Score</th>
                <th className="text-center font-semibold px-4 py-3" style={{ color: "var(--text-faint)" }}>Risk Level</th>
                <th className="text-center font-semibold px-4 py-3" style={{ color: "var(--text-faint)" }}>Outcome</th>
                <th className="text-center font-semibold px-4 py-3" style={{ color: "var(--text-faint)" }}></th>
              </tr>
            </thead>
            <tbody>
              {fraudChecks.map((fc) => {
                const riskClasses = fraudRiskColors[fc.riskLevel];
                const outcomeClasses = fc.outcome ? fraudOutcomeColors[fc.outcome] : fraudOutcomeColors.pending;
                const isOpen = selectedAppId === fc.appId;
                return (
                  <>
                    <tr
                      key={fc.appId}
                      style={{ borderBottom: "1px solid var(--border)" }}
                    >
                      <td className="px-4 py-3">
                        <span className="font-mono" style={{ color: "#3b82f6" }}>{fc.appId}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-medium" style={{ color: "var(--text-primary)" }}>{fc.applicantName}</span>
                      </td>
                      <td className="px-4 py-3 font-mono" style={{ color: "var(--text-muted)" }}>{fc.submittedAt}</td>
                      <td className="px-4 py-3" style={{ color: "var(--text-secondary)" }}>
                        {fc.documents.length} doc{fc.documents.length > 1 ? "s" : ""}
                      </td>
                      <td className="px-4 py-3">
                        <FraudScoreBar score={fc.overallFraudScore} />
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full border text-xs font-medium ${riskClasses}`}>
                          {fc.riskLevel.charAt(0).toUpperCase() + fc.riskLevel.slice(1)}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full border text-xs font-medium ${outcomeClasses}`}>
                          {outcomeLabel(fc.outcome)}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => setSelectedAppId(isOpen ? null : fc.appId)}
                          className="flex items-center gap-1 px-3 py-1 rounded border text-xs transition-all hover:border-blue-500/40 hover:text-blue-400 mx-auto"
                          style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                        >
                          Review
                          {isOpen ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
                        </button>
                      </td>
                    </tr>
                  </>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Detail panel */}
        {selectedCase && (
          <div className="rounded border p-5 space-y-5" style={{ background: "var(--bg-panel)", borderColor: "var(--border)" }}>
            {/* Case header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-sm" style={{ color: "#3b82f6" }}>{selectedCase.appId}</span>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full border text-xs font-medium ${fraudRiskColors[selectedCase.riskLevel]}`}>
                    {selectedCase.riskLevel.charAt(0).toUpperCase() + selectedCase.riskLevel.slice(1)} Risk
                  </span>
                  {selectedCase.outcome && (
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full border text-xs font-medium ${fraudOutcomeColors[selectedCase.outcome]}`}>
                      {outcomeLabel(selectedCase.outcome)}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-white">{selectedCase.applicantName}</h3>
              </div>
              <div className="text-right">
                <p className="text-xs" style={{ color: "var(--text-faint)" }}>Overall Fraud Score</p>
                <p
                  className="text-3xl font-bold font-mono"
                  style={{ color: selectedCase.overallFraudScore >= 60 ? "#ef4444" : selectedCase.overallFraudScore >= 30 ? "#f59e0b" : "#10b981" }}
                >
                  {selectedCase.overallFraudScore}
                  <span className="text-sm font-normal" style={{ color: "var(--text-faint)" }}>/100</span>
                </p>
              </div>
            </div>

            {/* AI Summary */}
            <div className="rounded border p-4" style={{ background: "rgba(59,130,246,0.05)", borderColor: "rgba(59,130,246,0.15)" }}>
              <p className="text-xs font-semibold mb-2" style={{ color: "#60a5fa" }}>AI ANALYSIS SUMMARY</p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{selectedCase.aiSummary}</p>
            </div>

            {/* Documents */}
            <div className="space-y-4">
              {selectedCase.documents.map((doc) => (
                <div key={doc.fileName} className="rounded border overflow-hidden" style={{ borderColor: "var(--border)" }}>
                  {/* Doc header */}
                  <div className="flex items-center justify-between px-4 py-3" style={{ background: "var(--bg-card)", borderBottom: "1px solid var(--border)" }}>
                    <div>
                      <span className="font-medium text-white text-sm">{doc.docType}</span>
                      <span className="ml-2 font-mono text-xs" style={{ color: "var(--text-faint)" }}>{doc.fileName}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <FraudScoreBar score={doc.fraudScore} />
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full border text-xs font-medium ${fraudRiskColors[doc.riskLevel]}`}>
                        {doc.riskLevel.charAt(0).toUpperCase() + doc.riskLevel.slice(1)}
                      </span>
                    </div>
                  </div>
                  {/* Checks table */}
                  <table className="w-full text-xs">
                    <thead>
                      <tr style={{ borderBottom: "1px solid var(--border)" }}>
                        <th className="text-left font-semibold px-4 py-2" style={{ color: "var(--text-faint)", width: "200px" }}>Check</th>
                        <th className="text-center font-semibold px-4 py-2" style={{ color: "var(--text-faint)", width: "80px" }}>Result</th>
                        <th className="text-left font-semibold px-4 py-2" style={{ color: "var(--text-faint)" }}>Detail</th>
                      </tr>
                    </thead>
                    <tbody>
                      {doc.checks.map((chk, i) => (
                        <tr
                          key={i}
                          style={{
                            borderBottom: i < doc.checks.length - 1 ? "1px solid #1e2a3a" : undefined,
                            background: chk.result === "fail" ? "rgba(239,68,68,0.03)" : chk.result === "warning" ? "rgba(245,158,11,0.02)" : "transparent",
                          }}
                        >
                          <td className="px-4 py-2.5 font-medium" style={{ color: "var(--text-secondary)" }}>{chk.check}</td>
                          <td className="px-4 py-2.5 text-center">
                            <div className="flex items-center justify-center">
                              <CheckResultIcon result={chk.result} />
                            </div>
                          </td>
                          <td className="px-4 py-2.5 leading-relaxed" style={{ color: chk.result === "fail" ? "#fca5a5" : chk.result === "warning" ? "#fcd34d" : "#64748b" }}>
                            {chk.detail}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>

            {/* Actions for high-risk cases */}
            {selectedCase.riskLevel === "high" && (
              <div className="flex items-center gap-3 pt-2">
                <button
                  className="px-4 py-2 rounded text-xs font-medium border transition-all hover:bg-amber-500/10"
                  style={{ borderColor: "rgba(245,158,11,0.4)", color: "#f59e0b" }}
                >
                  Refer to Compliance
                </button>
                <button
                  className="px-4 py-2 rounded text-xs font-medium border transition-all hover:opacity-90"
                  style={{ background: "#ef4444", borderColor: "#ef4444", color: "white" }}
                >
                  Refer to Police
                </button>
                <button
                  className="px-4 py-2 rounded text-xs font-medium border transition-all hover:bg-emerald-500/10"
                  style={{ borderColor: "rgba(16,185,129,0.4)", color: "#10b981" }}
                >
                  Clear — No Action
                </button>
              </div>
            )}
          </div>
        )}

        {/* Info box */}
        <div className="rounded border p-5" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
          <p className="text-xs font-semibold mb-2" style={{ color: "var(--text-secondary)" }}>ABOUT AI DOCUMENT VERIFICATION</p>
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
            The fraud detection engine analyses document metadata, font consistency, ABN/TFN cross-referencing, income consistency between documents, and transaction pattern analysis against declared income. Detection methodology aligns with AUSTRAC guidance on mortgage fraud indicators and AFCA complaint data.
          </p>
        </div>

      </div>
    </AppShell>
  );
}
