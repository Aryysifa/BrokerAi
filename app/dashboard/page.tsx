import AppShell from "@/components/AppShell";
import { mockApplications, portfolioData, insightRules, formatCurrency } from "@/lib/data";
import { TrendingUp, TrendingDown, FileCheck, AlertTriangle, Brain, ArrowRight, Zap } from "lucide-react";
import Link from "next/link";
import StatusBadge from "@/components/StatusBadge";
import RiskBadge from "@/components/RiskBadge";

const totalApproved = mockApplications.filter(a => a.status === "approved").length;
const totalDeclined = mockApplications.filter(a => a.status === "declined").length;
const totalVolume = mockApplications.reduce((s, a) => s + a.loanAmount, 0);
const avgRisk = Math.round(mockApplications.reduce((s, a) => s + a.riskScore, 0) / mockApplications.length);
const approvalRate = Math.round((totalApproved / mockApplications.length) * 100);

export default function DashboardPage() {
  const recentApps = mockApplications.slice(0, 4);
  const latestInsight = insightRules[0];
  const thisMonth = portfolioData[portfolioData.length - 1];
  const lastMonth = portfolioData[portfolioData.length - 2];
  const approvalTrend = ((thisMonth.approved - lastMonth.approved) / lastMonth.approved * 100).toFixed(1);

  return (
    <AppShell>
      <div className="p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium" style={{ color: "#64748b" }}>AI Engine Active</span>
          </div>
          <h1 className="text-2xl font-bold text-white">Portfolio Overview</h1>
          <p style={{ color: "#64748b" }} className="text-sm mt-1">Real-time underwriting intelligence · December 2024</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            {
              label: "Total Loan Volume",
              value: formatCurrency(totalVolume),
              sub: `${mockApplications.length} applications`,
              icon: <FileCheck size={18} />,
              color: "#3b82f6",
              trend: `+${approvalTrend}%`,
              up: true,
            },
            {
              label: "Approval Rate",
              value: `${approvalRate}%`,
              sub: `${totalApproved} approved this period`,
              icon: <TrendingUp size={18} />,
              color: "#10b981",
              trend: "+4.2% vs last month",
              up: true,
            },
            {
              label: "Avg Risk Score",
              value: avgRisk,
              sub: "Portfolio health index",
              icon: <Brain size={18} />,
              color: "#8b5cf6",
              trend: "Strong",
              up: true,
            },
            {
              label: "Decline Rate",
              value: `${Math.round((totalDeclined / mockApplications.length) * 100)}%`,
              sub: `${totalDeclined} declined`,
              icon: <AlertTriangle size={18} />,
              color: "#ef4444",
              trend: "-2.1% vs last month",
              up: false,
            },
          ].map((stat, i) => (
            <div key={i} className="rounded-xl p-5 border" style={{ background: "#0d1117", borderColor: "#1e2a3a" }}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium" style={{ color: "#64748b" }}>{stat.label}</span>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${stat.color}20`, color: stat.color }}>
                  {stat.icon}
                </div>
              </div>
              <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-xs" style={{ color: "#475569" }}>{stat.sub}</p>
              <div className="mt-2 flex items-center gap-1">
                {stat.up ? <TrendingUp size={11} className="text-emerald-400" /> : <TrendingDown size={11} className="text-red-400" />}
                <span className="text-xs" style={{ color: stat.up ? "#34d399" : "#f87171" }}>{stat.trend}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Recent Applications */}
          <div className="col-span-2 rounded-xl border" style={{ background: "#0d1117", borderColor: "#1e2a3a" }}>
            <div className="flex items-center justify-between p-5 border-b" style={{ borderColor: "#1e2a3a" }}>
              <h2 className="font-semibold text-white text-sm">Recent Applications</h2>
              <Link href="/applications" className="text-xs flex items-center gap-1 hover:text-blue-300 transition-colors" style={{ color: "#3b82f6" }}>
                View all <ArrowRight size={12} />
              </Link>
            </div>
            <div className="divide-y" style={{ borderColor: "#1e2a3a" }}>
              {recentApps.map((app) => (
                <Link
                  key={app.id}
                  href={`/applications/${app.id}`}
                  className="flex items-center gap-4 p-4 hover:bg-white/5 transition-colors"
                >
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}>
                    {app.applicantName.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{app.applicantName}</p>
                    <p className="text-xs truncate" style={{ color: "#475569" }}>{app.id} · {formatCurrency(app.loanAmount)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <RiskBadge score={app.riskScore} size="sm" />
                    <StatusBadge status={app.status} />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {/* AI Activity */}
            <div className="rounded-xl border p-5" style={{ background: "#0d1117", borderColor: "#1e2a3a" }}>
              <div className="flex items-center gap-2 mb-4">
                <Zap size={15} style={{ color: "#a78bfa" }} />
                <h2 className="font-semibold text-white text-sm">Latest AI Refinement</h2>
              </div>
              <div className="rounded-lg p-3 mb-3" style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.2)" }}>
                <p className="text-xs font-medium mb-1" style={{ color: "#a78bfa" }}>{latestInsight.metric}</p>
                <div className="flex items-center gap-2 text-xs" style={{ color: "#64748b" }}>
                  <span className="line-through">{latestInsight.previousThreshold}{latestInsight.metric.includes("Score") ? "" : "%"}</span>
                  <span className="text-white font-medium">→ {latestInsight.newThreshold}{latestInsight.metric.includes("Score") ? "" : "%"}</span>
                </div>
              </div>
              <p className="text-xs mb-3" style={{ color: "#64748b" }}>{latestInsight.impact}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs" style={{ color: "#475569" }}>Confidence</span>
                <span className="text-xs font-medium text-emerald-400">{latestInsight.confidence}%</span>
              </div>
              <div className="mt-1.5 h-1.5 rounded-full" style={{ background: "#1e2a3a" }}>
                <div className="h-1.5 rounded-full bg-emerald-400" style={{ width: `${latestInsight.confidence}%` }} />
              </div>
              <Link href="/insights" className="mt-3 text-xs flex items-center gap-1 hover:text-purple-300 transition-colors" style={{ color: "#8b5cf6" }}>
                View all insights <ArrowRight size={11} />
              </Link>
            </div>

            {/* This Month Stats */}
            <div className="rounded-xl border p-5" style={{ background: "#0d1117", borderColor: "#1e2a3a" }}>
              <h2 className="font-semibold text-white text-sm mb-4">December Performance</h2>
              <div className="space-y-3">
                {[
                  { label: "Approvals", value: thisMonth.approved, color: "#10b981" },
                  { label: "Declines", value: thisMonth.declined, color: "#ef4444" },
                  { label: "Defaults", value: thisMonth.defaults, color: "#f97316" },
                ].map(item => (
                  <div key={item.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full" style={{ background: item.color }} />
                      <span className="text-xs" style={{ color: "#64748b" }}>{item.label}</span>
                    </div>
                    <span className="text-sm font-semibold text-white">{item.value}</span>
                  </div>
                ))}
                <div className="pt-2 border-t mt-2" style={{ borderColor: "#1e2a3a" }}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs" style={{ color: "#64748b" }}>Revenue</span>
                    <span className="text-sm font-bold text-white">{formatCurrency(thisMonth.revenue)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
