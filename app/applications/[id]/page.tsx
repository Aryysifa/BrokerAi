import React from "react";
import AppShell from "@/components/AppShell";
import { mockApplications, formatCurrency } from "@/lib/data";
import StatusBadge from "@/components/StatusBadge";
import RiskBadge from "@/components/RiskBadge";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, User, Briefcase, DollarSign, Shield, Brain, CheckCircle2, XCircle } from "lucide-react";
import Link from "next/link";

export default function ApplicationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = React.use(params as unknown as Promise<{ id: string }>);
  const app = mockApplications.find(a => a.id === resolvedParams.id);
  if (!app) notFound();

  const metrics = [
    { label: "Probability of Default", value: `${(app.pd * 100).toFixed(1)}%`, good: app.pd < 0.08, threshold: "< 8.0%" },
    { label: "Loss Given Default", value: `${(app.lgd * 100).toFixed(0)}%`, good: app.lgd < 0.45, threshold: "< 45%" },
    { label: "Exposure at Default", value: formatCurrency(app.ead), good: true, threshold: "" },
    { label: "Loan-to-Value Ratio", value: `${app.lvr}%`, good: app.lvr <= 85, threshold: "≤ 85%" },
  ];

  const borrowerDetails = [
    { icon: <User size={14} />, label: "Applicant", value: app.applicantName },
    { icon: <Briefcase size={14} />, label: "Employment", value: `${app.employmentYears} years` },
    { icon: <DollarSign size={14} />, label: "Annual Income", value: formatCurrency(app.annualIncome) },
    { icon: <DollarSign size={14} />, label: "Existing Debt", value: formatCurrency(app.existingDebt) },
    { icon: <Shield size={14} />, label: "Credit Score", value: app.creditScore },
    { icon: <MapPin size={14} />, label: "Property", value: app.propertyAddress },
  ];

  const dtiRatio = ((app.existingDebt / app.annualIncome) * 100).toFixed(1);

  return (
    <AppShell>
      <div className="p-8 max-w-7xl mx-auto">
        {/* Back */}
        <Link href="/applications" className="inline-flex items-center gap-2 text-sm mb-6 hover:text-blue-400 transition-colors" style={{ color: "#64748b" }}>
          <ArrowLeft size={14} />
          Back to Applications
        </Link>

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-white">{app.applicantName}</h1>
              <StatusBadge status={app.status} />
            </div>
            <p className="text-sm font-mono" style={{ color: "#64748b" }}>{app.id} · Submitted {app.submittedAt} · <span className="capitalize">{app.loanType} Loan</span></p>
          </div>
          <div className="flex gap-3">
            {app.status !== "approved" && app.status !== "declined" && (
              <>
                <button className="px-4 py-2 rounded-lg text-sm font-medium border transition-all hover:border-red-500/50 hover:text-red-400" style={{ borderColor: "#1e2a3a", color: "#64748b" }}>
                  Decline
                </button>
                <button className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-all hover:opacity-90" style={{ background: "linear-gradient(135deg, #059669, #0d9488)" }}>
                  <CheckCircle2 size={14} className="inline mr-1.5" />
                  Approve
                </button>
              </>
            )}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Left: Main Info */}
          <div className="col-span-2 space-y-6">
            {/* AI Decision */}
            <div className="rounded-xl border p-6" style={{ background: "#0d1117", borderColor: "#1e2a3a" }}>
              <div className="flex items-center gap-2 mb-4">
                <Brain size={16} style={{ color: "#a78bfa" }} />
                <h2 className="font-semibold text-white text-sm">AI Assessment</h2>
                <span className="ml-auto text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(124,58,237,0.15)", color: "#a78bfa", border: "1px solid rgba(124,58,237,0.3)" }}>
                  {app.aiDecision}
                </span>
              </div>
              <div className="rounded-lg p-4" style={{ background: "rgba(124,58,237,0.06)", border: "1px solid rgba(124,58,237,0.15)" }}>
                <p className="text-sm leading-relaxed" style={{ color: "#94a3b8" }}>{app.aiReasoning}</p>
              </div>
              <div className="mt-4 flex items-center gap-4">
                <div>
                  <p className="text-xs mb-1" style={{ color: "#64748b" }}>Risk Score</p>
                  <RiskBadge score={app.riskScore} size="md" />
                </div>
                <div className="flex-1">
                  <p className="text-xs mb-1" style={{ color: "#64748b" }}>Confidence</p>
                  <div className="h-2 rounded-full" style={{ background: "#1e2a3a" }}>
                    <div className="h-2 rounded-full" style={{ width: `${app.riskScore}%`, background: app.riskScore >= 80 ? "#10b981" : app.riskScore >= 60 ? "#f59e0b" : "#ef4444" }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Risk Metrics */}
            <div className="rounded-xl border p-6" style={{ background: "#0d1117", borderColor: "#1e2a3a" }}>
              <h2 className="font-semibold text-white text-sm mb-5">Credit Risk Metrics</h2>
              <div className="grid grid-cols-2 gap-4">
                {metrics.map((m, i) => (
                  <div key={i} className="rounded-lg p-4 border" style={{ background: "#0a0e1a", borderColor: "#1e2a3a" }}>
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-xs" style={{ color: "#64748b" }}>{m.label}</p>
                      {m.good
                        ? <CheckCircle2 size={13} className="text-emerald-400" />
                        : <XCircle size={13} className="text-red-400" />
                      }
                    </div>
                    <p className="text-lg font-bold text-white">{m.value}</p>
                    {m.threshold && <p className="text-xs mt-0.5" style={{ color: "#475569" }}>Threshold: {m.threshold}</p>}
                  </div>
                ))}
              </div>
            </div>

            {/* Borrower Details */}
            <div className="rounded-xl border p-6" style={{ background: "#0d1117", borderColor: "#1e2a3a" }}>
              <h2 className="font-semibold text-white text-sm mb-5">Borrower Profile</h2>
              <div className="grid grid-cols-2 gap-4">
                {borrowerDetails.map((d, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "rgba(59,130,246,0.1)", color: "#60a5fa" }}>
                      {d.icon}
                    </div>
                    <div>
                      <p className="text-xs" style={{ color: "#64748b" }}>{d.label}</p>
                      <p className="text-sm font-medium text-white">{d.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Loan Summary */}
          <div className="space-y-4">
            <div className="rounded-xl border p-5" style={{ background: "#0d1117", borderColor: "#1e2a3a" }}>
              <h2 className="font-semibold text-white text-sm mb-4">Loan Summary</h2>
              <div className="space-y-3">
                {[
                  { label: "Loan Amount", value: formatCurrency(app.loanAmount), highlight: true },
                  { label: "Property Value", value: formatCurrency(app.propertyValue) },
                  { label: "LVR", value: `${app.lvr}%` },
                  { label: "Loan Type", value: app.loanType.charAt(0).toUpperCase() + app.loanType.slice(1) },
                  { label: "Debt-to-Income", value: `${dtiRatio}%` },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b last:border-0" style={{ borderColor: "#1e2a3a" }}>
                    <span className="text-xs" style={{ color: "#64748b" }}>{item.label}</span>
                    <span className={`text-sm font-semibold ${item.highlight ? "text-blue-400" : "text-white"}`}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div className="rounded-xl border p-5" style={{ background: "#0d1117", borderColor: "#1e2a3a" }}>
              <h2 className="font-semibold text-white text-sm mb-4">Timeline</h2>
              <div className="space-y-3">
                {[
                  { label: "Submitted", date: app.submittedAt, done: true },
                  { label: "AI Assessment", date: app.submittedAt, done: true },
                  { label: "Document Verification", date: "In Progress", done: app.status !== "pending" },
                  { label: "Final Decision", date: app.status === "approved" || app.status === "declined" ? app.submittedAt : "Pending", done: app.status === "approved" || app.status === "declined" },
                ].map((step, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5 ${step.done ? "bg-emerald-400" : "border-2"}`} style={step.done ? {} : { borderColor: "#1e2a3a" }}>
                      {step.done && <CheckCircle2 size={12} className="text-black" />}
                    </div>
                    <div>
                      <p className="text-sm text-white">{step.label}</p>
                      <p className="text-xs" style={{ color: "#475569" }}>{step.date}</p>
                    </div>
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
