"use client";

import AppShell from "@/components/AppShell";
import { portfolioData, mockApplications, formatCurrency } from "@/lib/data";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area,
} from "recharts";
import { TrendingUp, TrendingDown, DollarSign, AlertCircle } from "lucide-react";

const totalRevenue = portfolioData.reduce((s, m) => s + m.revenue, 0);
const totalApproved = portfolioData.reduce((s, m) => s + m.approved, 0);
const totalDefaults = portfolioData.reduce((s, m) => s + m.defaults, 0);
const defaultRate = ((totalDefaults / totalApproved) * 100).toFixed(2);

const riskBuckets = [
  { bucket: "80–100", label: "Low Risk", count: mockApplications.filter(a => a.riskScore >= 80).length, color: "#10b981" },
  { bucket: "60–79", label: "Moderate", count: mockApplications.filter(a => a.riskScore >= 60 && a.riskScore < 80).length, color: "#f59e0b" },
  { bucket: "40–59", label: "Elevated", count: mockApplications.filter(a => a.riskScore >= 40 && a.riskScore < 60).length, color: "#f97316" },
  { bucket: "0–39", label: "High Risk", count: mockApplications.filter(a => a.riskScore < 40).length, color: "#ef4444" },
];

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded border p-3" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
        <p className="text-xs font-medium text-white mb-2">{label}</p>
        {payload.map((p, i) => (
          <p key={i} className="text-xs" style={{ color: p.color }}>
            {p.name}: {typeof p.value === "number" && p.name === "revenue" ? formatCurrency(p.value) : p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function PortfolioPage() {
  return (
    <AppShell>
      <div className="p-8 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>Portfolio Performance</h1>
          <p style={{ color: "var(--text-muted)" }} className="text-sm">Jul – Dec 2024 · AI-monitored portfolio health</p>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Revenue", value: formatCurrency(totalRevenue), icon: <DollarSign size={16} />, color: "#10b981", trend: "+18.2%", up: true },
            { label: "Loans Approved", value: totalApproved, icon: <TrendingUp size={16} />, color: "#3b82f6", trend: "+41 vs prior period", up: true },
            { label: "Total Defaults", value: totalDefaults, icon: <AlertCircle size={16} />, color: "#ef4444", trend: "1.4% default rate", up: false },
            { label: "Net Default Rate", value: `${defaultRate}%`, icon: <TrendingDown size={16} />, color: "#f59e0b", trend: "-0.8% improving", up: true },
          ].map((k, i) => (
            <div key={i} className="rounded border p-5" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>{k.label}</span>
                <div className="w-7 h-7 rounded flex items-center justify-center" style={{ background: `${k.color}20`, color: k.color }}>
                  {k.icon}
                </div>
              </div>
              <p className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>{k.value}</p>
              <p className="text-xs mt-1" style={{ color: k.up ? "#34d399" : "#f87171" }}>{k.trend}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-6 mb-6">
          {/* Approvals vs Declines */}
          <div className="rounded border p-6" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
            <h2 className="text-sm font-semibold  mb-5">Approvals vs Declines</h2>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={portfolioData} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="approved" name="Approved" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                <Bar dataKey="declined" name="Declined" fill="#ef4444" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Revenue Trend */}
          <div className="rounded border p-6" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
            <h2 className="text-sm font-semibold  mb-5">Revenue Trend</h2>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={portfolioData}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `$${(v / 1000000).toFixed(1)}M`} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="revenue" name="revenue" stroke="#3b82f6" fill="url(#revenueGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* Defaults Over Time */}
          <div className="rounded border p-6" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
            <h2 className="text-sm font-semibold  mb-1">Default Trend</h2>
            <p className="text-xs mb-5" style={{ color: "var(--text-muted)" }}>AI-driven criteria refinements reducing defaults</p>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={portfolioData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="defaults" name="Defaults" stroke="#ef4444" strokeWidth={2} dot={{ fill: "#ef4444", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Risk Distribution */}
          <div className="rounded border p-6" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
            <h2 className="text-sm font-semibold  mb-1">Risk Score Distribution</h2>
            <p className="text-xs mb-5" style={{ color: "var(--text-muted)" }}>Current active portfolio breakdown</p>
            <div className="space-y-3">
              {riskBuckets.map((b) => (
                <div key={b.bucket}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs" style={{ color: "var(--text-muted)" }}>{b.bucket} · {b.label}</span>
                    <span className="text-xs font-medium text-white">{b.count} applications</span>
                  </div>
                  <div className="h-2 rounded-full" style={{ background: "#1e2a3a" }}>
                    <div
                      className="h-2 rounded-full transition-all"
                      style={{
                        width: `${(b.count / mockApplications.length) * 100}%`,
                        background: b.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t" style={{ borderColor: "var(--border)" }}>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                Portfolio health: <span className="text-emerald-400 font-medium">Strong</span>
                {" · "}{Math.round(((riskBuckets[0].count + riskBuckets[1].count) / mockApplications.length) * 100)}% of applications in low-moderate risk bands
              </p>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
