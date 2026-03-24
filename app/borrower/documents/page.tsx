"use client";

import BorrowerShell from "@/components/BorrowerShell";
import { CheckCircle2, Clock, Upload, FileText, AlertCircle } from "lucide-react";

const requiredDocs = [
  { name: "Payslips (2 most recent)", status: "complete" as const, size: "1.2 MB", date: "2024-12-01" },
  { name: "Tax Return (last 2 years)", status: "pending" as const, size: null, date: null },
  { name: "Bank Statements (3 months)", status: "complete" as const, size: "3.4 MB", date: "2024-12-02" },
  { name: "ID Verification", status: "complete" as const, size: "0.8 MB", date: "2024-12-01" },
  { name: "Employment Contract", status: "pending" as const, size: null, date: null },
];

const recentUploads = [
  { name: "payslip_nov2024.pdf", size: "420 KB", date: "2024-12-01", status: "verified" as const },
  { name: "payslip_oct2024.pdf", size: "418 KB", date: "2024-12-01", status: "verified" as const },
  { name: "bank_statement_oct.pdf", size: "1.1 MB", date: "2024-12-02", status: "verified" as const },
  { name: "bank_statement_sep.pdf", size: "980 KB", date: "2024-12-02", status: "verified" as const },
  { name: "bank_statement_aug.pdf", size: "1.3 MB", date: "2024-12-02", status: "processing" as const },
  { name: "passport_scan.jpg", size: "0.8 MB", date: "2024-12-01", status: "verified" as const },
];

const statusConfig = {
  complete: { label: "Uploaded", color: "#10b981", bg: "rgba(16,185,129,0.1)", border: "rgba(16,185,129,0.3)", icon: CheckCircle2 },
  pending: { label: "Required", color: "#f59e0b", bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.3)", icon: AlertCircle },
  verified: { label: "Verified", color: "#10b981", bg: "rgba(16,185,129,0.1)", border: "rgba(16,185,129,0.3)", icon: CheckCircle2 },
  processing: { label: "Processing", color: "#3b82f6", bg: "rgba(59,130,246,0.1)", border: "rgba(59,130,246,0.3)", icon: Clock },
};

export default function DocumentsPage() {
  const complete = requiredDocs.filter((d) => d.status === "complete").length;

  return (
    <BorrowerShell>
      <div className="p-8 max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>Documents</h1>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            Upload required documents for your mortgage application
          </p>
        </div>

        {/* Progress */}
        <div className="rounded border p-5 mb-6" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-medium text-white">Document Checklist</p>
            <p className="text-sm font-bold text-white">{complete}/{requiredDocs.length} complete</p>
          </div>
          <div className="h-2 rounded-full mb-1" style={{ background: "#1e2a3a" }}>
            <div
              className="h-2 rounded-full transition-all duration-500"
              style={{
                width: `${(complete / requiredDocs.length) * 100}%`,
                background: "linear-gradient(to right, #1d4ed8, #7c3aed)",
              }}
            />
          </div>
          <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
            {requiredDocs.length - complete} document{requiredDocs.length - complete !== 1 ? "s" : ""} still required
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* Required Documents Checklist */}
          <div className="rounded border overflow-hidden" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
            <div className="px-5 py-4 border-b" style={{ borderColor: "var(--border)" }}>
              <h2 className="font-semibold text-white text-sm">Required Documents</h2>
            </div>
            <div className="divide-y" style={{ borderColor: "var(--border)" }}>
              {requiredDocs.map((doc) => {
                const sc = statusConfig[doc.status];
                const Icon = sc.icon;
                return (
                  <div key={doc.name} className="flex items-center gap-3 px-5 py-4">
                    <Icon size={16} style={{ color: sc.color }} className="flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white truncate">{doc.name}</p>
                      {doc.date && (
                        <p className="text-xs mt-0.5" style={{ color: "var(--text-faint)" }}>{doc.date}</p>
                      )}
                    </div>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0"
                      style={{ background: sc.bg, color: sc.color, border: `1px solid ${sc.border}` }}
                    >
                      {sc.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Upload Area + Recent */}
          <div className="space-y-4">
            {/* Drop Zone */}
            <div
              className="rounded border-2 border-dashed p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:border-blue-500/50"
              style={{ borderColor: "var(--border)", background: "var(--bg-panel)" }}
            >
              <div
                className="w-12 h-12 rounded flex items-center justify-center mb-3"
                style={{ background: "rgba(29,78,216,0.15)" }}
              >
                <Upload size={22} style={{ color: "#3b82f6" }} />
              </div>
              <p className="text-sm font-medium text-white mb-1">Drop files here to upload</p>
              <p className="text-xs mb-4" style={{ color: "var(--text-faint)" }}>PDF, JPG, PNG · Max 10 MB per file</p>
              <button
                className="px-4 py-2 rounded text-xs font-medium text-white transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}
              >
                Browse Files
              </button>
            </div>

            {/* Recently Uploaded */}
            <div className="rounded border overflow-hidden" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
              <div className="px-5 py-4 border-b" style={{ borderColor: "var(--border)" }}>
                <h2 className="font-semibold text-white text-sm">Recently Uploaded</h2>
              </div>
              <div className="divide-y" style={{ borderColor: "var(--border)" }}>
                {recentUploads.map((file) => {
                  const sc = statusConfig[file.status];
                  return (
                    <div key={file.name} className="flex items-center gap-3 px-4 py-3">
                      <div
                        className="w-7 h-7 rounded flex items-center justify-center flex-shrink-0"
                        style={{ background: "rgba(59,130,246,0.1)" }}
                      >
                        <FileText size={13} style={{ color: "#60a5fa" }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-white truncate">{file.name}</p>
                        <p className="text-xs" style={{ color: "var(--text-faint)" }}>{file.size} · {file.date}</p>
                      </div>
                      <span
                        className="text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0"
                        style={{ background: sc.bg, color: sc.color, border: `1px solid ${sc.border}` }}
                      >
                        {sc.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </BorrowerShell>
  );
}
