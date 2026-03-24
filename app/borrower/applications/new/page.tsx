"use client";

import BorrowerShell from "@/components/BorrowerShell";
import { useState } from "react";
import { ArrowLeft, Brain, CheckCircle2, Loader2 } from "lucide-react";
import Link from "next/link";

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  annualIncome: string;
  employmentYears: string;
  existingDebt: string;
  creditScore: string;
  loanAmount: string;
  propertyValue: string;
  propertyAddress: string;
  loanType: string;
  loanPurpose: string;
};

const initial: FormData = {
  firstName: "", lastName: "", email: "", phone: "",
  annualIncome: "", employmentYears: "", existingDebt: "", creditScore: "",
  loanAmount: "", propertyValue: "", propertyAddress: "",
  loanType: "purchase", loanPurpose: "owner_occupied",
};

type Step = 1 | 2 | 3 | 4;

export default function BorrowerNewApplicationPage() {
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<FormData>(initial);
  const [assessing, setAssessing] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update = (k: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const lvr =
    form.loanAmount && form.propertyValue
      ? ((parseFloat(form.loanAmount) / parseFloat(form.propertyValue)) * 100).toFixed(1)
      : null;

  const dti =
    form.existingDebt && form.annualIncome
      ? ((parseFloat(form.existingDebt) / parseFloat(form.annualIncome)) * 100).toFixed(1)
      : null;

  const handleSubmit = () => {
    setAssessing(true);
    setTimeout(() => {
      setAssessing(false);
      setSubmitted(true);
    }, 3000);
  };

  const steps = [
    { n: 1, label: "Your Details" },
    { n: 2, label: "Financial Profile" },
    { n: 3, label: "Loan & Property" },
    { n: 4, label: "Review & Submit" },
  ];

  const inputCls = "w-full px-3 py-2.5 rounded-lg text-sm border outline-none focus:border-blue-500 transition-colors";
  const inputStyle = { background: "var(--bg-panel)", borderColor: "var(--border)", color: "var(--text-primary)" };
  const labelCls = "block text-xs font-medium mb-1.5";
  const labelStyle = { color: "var(--text-secondary)" };

  if (submitted) {
    return (
      <BorrowerShell>
        <div className="p-8 max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[70vh]">
          <div className="rounded border p-10 text-center" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: "rgba(16,185,129,0.15)" }}>
              <CheckCircle2 size={32} className="text-emerald-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Application Submitted!</h2>
            <p className="text-sm mb-1" style={{ color: "var(--text-muted)" }}>
              Application ID: <span className="font-mono text-blue-400">APP-2024-008</span>
            </p>
            <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
              Your application is now being reviewed. We&apos;ll keep you updated on the progress.
            </p>
            <div className="rounded p-4 mb-6 text-left" style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.2)" }}>
              <div className="flex items-center gap-2 mb-2">
                <Brain size={14} style={{ color: "#a78bfa" }} />
                <p className="text-xs font-medium" style={{ color: "#a78bfa" }}>What happens next</p>
              </div>
              <ul className="space-y-1 text-xs" style={{ color: "var(--text-muted)" }}>
                <li>· AI risk assessment (2–5 minutes)</li>
                <li>· Document verification request</li>
                <li>· Lender review and decision</li>
                <li>· You&apos;ll be notified by email</li>
              </ul>
            </div>
            <div className="flex gap-3">
              <Link
                href="/borrower/applications"
                className="flex-1 py-2.5 rounded text-sm text-center border transition-all hover:border-blue-500/50"
                style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
              >
                My Applications
              </Link>
              <Link
                href="/borrower/dashboard"
                className="flex-1 py-2.5 rounded text-sm text-center font-medium text-white"
                style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}
              >
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      </BorrowerShell>
    );
  }

  return (
    <BorrowerShell>
      <div className="p-8 max-w-3xl mx-auto">
        <Link
          href="/borrower/applications"
          className="inline-flex items-center gap-2 text-sm mb-6 hover:text-blue-400 transition-colors"
          style={{ color: "var(--text-muted)" }}
        >
          <ArrowLeft size={14} />
          Back to Applications
        </Link>

        <h1 className="text-2xl font-bold text-white mb-1">New Mortgage Application</h1>
        <p className="text-sm mb-8" style={{ color: "var(--text-muted)" }}>
          Apply for your home loan · AI-powered decision in minutes
        </p>

        {/* Step Indicator */}
        <div className="flex items-center gap-2 mb-8">
          {steps.map((s, i) => (
            <div key={s.n} className="flex items-center gap-2 flex-1">
              <div className="flex items-center gap-2">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{
                    background:
                      step === s.n
                        ? "linear-gradient(135deg, #1d4ed8, #7c3aed)"
                        : step > s.n
                        ? "#10b981"
                        : "#1e2a3a",
                    color: step >= s.n ? "white" : "#475569",
                  }}
                >
                  {step > s.n ? <CheckCircle2 size={14} /> : s.n}
                </div>
                <span className="text-xs hidden sm:block" style={{ color: step === s.n ? "#93c5fd" : "#475569" }}>
                  {s.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className="flex-1 h-px mx-2" style={{ background: step > s.n ? "#10b981" : "#1e2a3a" }} />
              )}
            </div>
          ))}
        </div>

        <div className="rounded border p-6" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
          {/* Step 1 */}
          {step === 1 && (
            <div>
              <h2 className="text-base font-semibold text-white mb-5">Your Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls} style={labelStyle}>First Name</label>
                  <input className={inputCls} style={inputStyle} value={form.firstName} onChange={update("firstName")} placeholder="Sarah" />
                </div>
                <div>
                  <label className={labelCls} style={labelStyle}>Last Name</label>
                  <input className={inputCls} style={inputStyle} value={form.lastName} onChange={update("lastName")} placeholder="Mitchell" />
                </div>
                <div>
                  <label className={labelCls} style={labelStyle}>Email Address</label>
                  <input className={inputCls} style={inputStyle} type="email" value={form.email} onChange={update("email")} placeholder="sarah@email.com" />
                </div>
                <div>
                  <label className={labelCls} style={labelStyle}>Phone Number</label>
                  <input className={inputCls} style={inputStyle} value={form.phone} onChange={update("phone")} placeholder="+61 400 000 000" />
                </div>
              </div>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div>
              <h2 className="text-base font-semibold text-white mb-5">Financial Profile</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls} style={labelStyle}>Annual Income (AUD)</label>
                  <input className={inputCls} style={inputStyle} type="number" value={form.annualIncome} onChange={update("annualIncome")} placeholder="95000" />
                </div>
                <div>
                  <label className={labelCls} style={labelStyle}>Employment Years</label>
                  <input className={inputCls} style={inputStyle} type="number" value={form.employmentYears} onChange={update("employmentYears")} placeholder="3" />
                </div>
                <div>
                  <label className={labelCls} style={labelStyle}>Existing Debt (AUD)</label>
                  <input className={inputCls} style={inputStyle} type="number" value={form.existingDebt} onChange={update("existingDebt")} placeholder="8000" />
                </div>
                <div>
                  <label className={labelCls} style={labelStyle}>Credit Score</label>
                  <input className={inputCls} style={inputStyle} type="number" value={form.creditScore} onChange={update("creditScore")} placeholder="720" min="300" max="850" />
                </div>
              </div>
              {dti && (
                <div className="mt-4 p-3 rounded" style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)" }}>
                  <p className="text-xs" style={{ color: "#93c5fd" }}>
                    Debt-to-Income Ratio: <strong>{dti}%</strong>
                    {parseFloat(dti) > 43 ? (
                      <span className="text-yellow-400"> · Above preferred threshold of 43%</span>
                    ) : (
                      <span className="text-emerald-400"> · Within acceptable range</span>
                    )}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div>
              <h2 className="text-base font-semibold text-white mb-5">Loan & Property</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls} style={labelStyle}>Loan Amount (AUD)</label>
                  <input className={inputCls} style={inputStyle} type="number" value={form.loanAmount} onChange={update("loanAmount")} placeholder="550000" />
                </div>
                <div>
                  <label className={labelCls} style={labelStyle}>Property Value (AUD)</label>
                  <input className={inputCls} style={inputStyle} type="number" value={form.propertyValue} onChange={update("propertyValue")} placeholder="700000" />
                </div>
                <div>
                  <label className={labelCls} style={labelStyle}>Loan Type</label>
                  <select className={inputCls} style={inputStyle} value={form.loanType} onChange={update("loanType")}>
                    <option value="purchase">Purchase</option>
                    <option value="refinance">Refinance</option>
                    <option value="investment">Investment</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls} style={labelStyle}>Purpose</label>
                  <select className={inputCls} style={inputStyle} value={form.loanPurpose} onChange={update("loanPurpose")}>
                    <option value="owner_occupied">Owner Occupied</option>
                    <option value="investment">Investment</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className={labelCls} style={labelStyle}>Property Address</label>
                  <input className={inputCls} style={inputStyle} value={form.propertyAddress} onChange={update("propertyAddress")} placeholder="12 Example St, Sydney NSW 2000" />
                </div>
              </div>
              {lvr && (
                <div className="mt-4 p-3 rounded" style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)" }}>
                  <p className="text-xs" style={{ color: "#93c5fd" }}>
                    LVR: <strong>{lvr}%</strong>
                    {parseFloat(lvr) > 90 ? (
                      <span className="text-red-400"> · LMI required · High risk</span>
                    ) : parseFloat(lvr) > 80 ? (
                      <span className="text-yellow-400"> · LMI may be required</span>
                    ) : (
                      <span className="text-emerald-400"> · Excellent — no LMI required</span>
                    )}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Step 4 */}
          {step === 4 && (
            <div>
              <h2 className="text-base font-semibold text-white mb-5">Review & Submit</h2>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { label: "Applicant", value: `${form.firstName} ${form.lastName}` },
                  { label: "Email", value: form.email },
                  { label: "Annual Income", value: form.annualIncome ? `$${parseInt(form.annualIncome).toLocaleString()}` : "—" },
                  { label: "Credit Score", value: form.creditScore || "—" },
                  { label: "Loan Amount", value: form.loanAmount ? `$${parseInt(form.loanAmount).toLocaleString()}` : "—" },
                  { label: "Property Value", value: form.propertyValue ? `$${parseInt(form.propertyValue).toLocaleString()}` : "—" },
                  { label: "LVR", value: lvr ? `${lvr}%` : "—" },
                  { label: "Loan Type", value: form.loanType.charAt(0).toUpperCase() + form.loanType.slice(1) },
                ].map((item, i) => (
                  <div key={i} className="rounded p-3 border" style={{ background: "var(--bg-panel)", borderColor: "var(--border)" }}>
                    <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>{item.label}</p>
                    <p className="text-sm font-medium text-white">{item.value || "—"}</p>
                  </div>
                ))}
              </div>
              <div className="rounded p-4" style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.2)" }}>
                <div className="flex items-center gap-2 mb-2">
                  <Brain size={14} style={{ color: "#a78bfa" }} />
                  <p className="text-xs font-medium" style={{ color: "#a78bfa" }}>What the AI will assess</p>
                </div>
                <ul className="text-xs space-y-1" style={{ color: "var(--text-muted)" }}>
                  <li>· Creditworthiness and risk profile</li>
                  <li>· Borrowing capacity against your income</li>
                  <li>· Property valuation and LVR check</li>
                  <li>· Best rate recommendation for your profile</li>
                </ul>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6 pt-5 border-t" style={{ borderColor: "var(--border)" }}>
            <button
              onClick={() => setStep((s) => (s - 1) as Step)}
              disabled={step === 1}
              className="px-4 py-2 rounded text-sm border transition-all disabled:opacity-40"
              style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
            >
              Back
            </button>
            {step < 4 ? (
              <button
                onClick={() => setStep((s) => (s + 1) as Step)}
                className="px-5 py-2 rounded text-sm font-medium text-white transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}
              >
                Continue →
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={assessing}
                className="flex items-center gap-2 px-5 py-2 rounded text-sm font-medium text-white transition-all hover:opacity-90 disabled:opacity-70"
                style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}
              >
                {assessing ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Brain size={14} />
                    Submit Application
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </BorrowerShell>
  );
}
