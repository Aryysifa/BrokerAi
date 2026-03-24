"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";
import {
  mockBrokers,
  formatCurrency,
  tierColors,
  accreditationColors,
  type BrokerProfile,
} from "@/lib/data";
import Link from "next/link";
import { UserPlus, Building2, TrendingUp, DollarSign, Shield } from "lucide-react";

type TierFilter = "all" | BrokerProfile["tier"] | "provisional";

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function defaultRateColor(rate: number): string {
  if (rate < 1.5) return "#10b981";
  if (rate < 3) return "#f59e0b";
  return "#ef4444";
}

function formatVolume(v: number): string {
  if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(1)}M`;
  return formatCurrency(v);
}

const totalVolume = mockBrokers.reduce((s, b) => s + b.totalVolume, 0);
const accreditedCount = mockBrokers.filter((b) => b.accreditationStatus === "accredited").length;
const avgDefault = (mockBrokers.reduce((s, b) => s + b.defaultRate, 0) / mockBrokers.length).toFixed(2);

export default function BrokersPage() {
  const [activeFilter, setActiveFilter] = useState<TierFilter>("all");

  const filtered = mockBrokers.filter((b) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "provisional") return b.accreditationStatus === "provisional";
    return b.tier === activeFilter;
  });

  const filterTabs: { key: TierFilter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "platinum", label: "Platinum" },
    { key: "gold", label: "Gold" },
    { key: "standard", label: "Standard" },
    { key: "provisional", label: "Provisional" },
  ];

  return (
    <AppShell>
      <div className="p-6 max-w-screen-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>Broker Management</h1>
            <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
              {accreditedCount} accredited brokers · {mockBrokers.length} total on panel
            </p>
          </div>
          <button
            className="inline-flex items-center gap-2 px-4 py-2 rounded text-sm font-medium text-white"
            style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)", border: "1px solid rgba(124,58,237,0.3)" }}
          >
            <UserPlus size={14} />
            Add Broker
          </button>
        </div>

        {/* Summary stats */}
        <div className="grid grid-cols-4 gap-3 mb-5">
          {[
            { label: "Total Brokers", value: mockBrokers.length.toString(), icon: <Building2 size={14} />, color: "#3b82f6" },
            { label: "Accredited", value: accreditedCount.toString(), icon: <Shield size={14} />, color: "#10b981" },
            { label: "Total Volume", value: formatVolume(totalVolume), icon: <DollarSign size={14} />, color: "#8b5cf6" },
            { label: "Avg Default Rate", value: `${avgDefault}%`, icon: <TrendingUp size={14} />, color: "#f59e0b" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded border px-4 py-3 flex items-center justify-between"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
            >
              <div>
                <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>{stat.label}</p>
                <p className="text-xl font-bold" style={{ color: stat.color }}>{stat.value}</p>
              </div>
              <div
                className="w-8 h-8 rounded flex items-center justify-center"
                style={{ background: `${stat.color}20`, color: stat.color }}
              >
                {stat.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="flex items-center gap-1 border-b mb-0" style={{ borderColor: "var(--border)" }}>
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className="px-4 py-2.5 text-xs font-medium transition-colors"
              style={{
                color: activeFilter === tab.key ? "#93c5fd" : "#64748b",
                borderBottom: activeFilter === tab.key ? "2px solid #3b82f6" : "2px solid transparent",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Table */}
        <div
          className="rounded-b-lg border border-t-0"
          style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
        >
          <table className="w-full text-xs">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)" }}>
                {[
                  "Broker",
                  "Tier",
                  "Status",
                  "Aggregator",
                  "Pipeline",
                  "Approvals",
                  "Volume",
                  "Default Rate",
                  "Avg Turnaround",
                  "Last Activity",
                  "Actions",
                ].map((col) => (
                  <th
                    key={col}
                    className="px-3 py-3 text-left font-semibold uppercase tracking-wider"
                    style={{ color: "var(--text-faint)", fontSize: "10px" }}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((broker) => {
                const approvalPct = broker.totalLodged > 0
                  ? Math.round((broker.totalApproved / broker.totalLodged) * 100)
                  : 0;
                return (
                  <tr
                    key={broker.id}
                    className="transition-colors hover:bg-black/[0.02] dark:hover:bg-white/5"
                    style={{ borderBottom: "1px solid var(--border)" }}
                  >
                    {/* Broker */}
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                          style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}
                        >
                          {getInitials(broker.name)}
                        </div>
                        <div>
                          <p className="font-semibold text-white text-xs">{broker.name}</p>
                          <p style={{ color: "var(--text-muted)", fontSize: "10px" }}>{broker.company}</p>
                        </div>
                      </div>
                    </td>

                    {/* Tier */}
                    <td className="px-3 py-3">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border capitalize ${tierColors[broker.tier]}`}>
                        {broker.tier}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-3 py-3">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border capitalize ${accreditationColors[broker.accreditationStatus]}`}>
                        {broker.accreditationStatus}
                      </span>
                    </td>

                    {/* Aggregator */}
                    <td className="px-3 py-3">
                      <p className="text-white text-xs">{broker.aggregatorGroup}</p>
                      <p style={{ color: "var(--text-muted)", fontSize: "10px" }}>{broker.state}</p>
                    </td>

                    {/* Pipeline */}
                    <td className="px-3 py-3">
                      <span className="font-bold text-sm" style={{ color: broker.applicationIds.length > 0 ? "#3b82f6" : "#475569" }}>
                        {broker.applicationIds.length}
                      </span>
                      <span className="text-xs ml-1" style={{ color: "var(--text-muted)" }}>active</span>
                    </td>

                    {/* Approvals */}
                    <td className="px-3 py-3">
                      <p className="font-bold text-xs" style={{ color: approvalPct >= 80 ? "#10b981" : "#f59e0b" }}>
                        {approvalPct}%
                      </p>
                      <p style={{ color: "var(--text-muted)", fontSize: "10px" }}>
                        {broker.totalApproved}/{broker.totalLodged}
                      </p>
                    </td>

                    {/* Volume */}
                    <td className="px-3 py-3 whitespace-nowrap">
                      <span className="font-medium" style={{ color: "var(--text-primary)" }}>{formatVolume(broker.totalVolume)}</span>
                      <p style={{ color: "var(--text-muted)", fontSize: "10px" }}>settled</p>
                    </td>

                    {/* Default Rate */}
                    <td className="px-3 py-3 whitespace-nowrap">
                      <span className="font-bold font-mono text-sm" style={{ color: defaultRateColor(broker.defaultRate) }}>
                        {broker.defaultRate.toFixed(1)}%
                      </span>
                    </td>

                    {/* Avg Turnaround */}
                    <td className="px-3 py-3 whitespace-nowrap">
                      <span className="font-mono text-sm text-white">{broker.avgTurnaroundDays}</span>
                      <span className="text-xs ml-1" style={{ color: "var(--text-muted)" }}>days</span>
                    </td>

                    {/* Last Activity */}
                    <td className="px-3 py-3" style={{ color: "var(--text-muted)", fontSize: "11px" }}>
                      {broker.lastActivityAt}
                    </td>

                    {/* Actions */}
                    <td className="px-3 py-3">
                      <Link
                        href={`/brokers/${broker.id}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded text-xs font-medium text-white transition-opacity hover:opacity-80"
                        style={{ background: "rgba(59,130,246,0.2)", border: "1px solid rgba(59,130,246,0.3)" }}
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Footer */}
          <div
            className="flex items-center justify-between px-4 py-3 border-t"
            style={{ borderColor: "var(--border)" }}
          >
            <p className="text-xs" style={{ color: "var(--text-faint)" }}>
              Showing {filtered.length} of {mockBrokers.length} brokers
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
