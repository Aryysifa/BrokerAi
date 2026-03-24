"use client";

import AppShell from "@/components/AppShell";
import { useAuth } from "@/lib/auth-context";
import { useTheme } from "@/lib/theme-context";
import { Sun, Moon, User, Bell, Shield, Monitor, ChevronRight } from "lucide-react";
import { useState } from "react";

const sections = [
  { id: "appearance", label: "Appearance", icon: Monitor },
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security & Access", icon: Shield },
];

export default function SettingsPage() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("appearance");

  const row = "flex items-center justify-between py-4 border-b last:border-0";
  const rowStyle = { borderColor: "var(--border)" };
  const labelStyle = { color: "var(--text-primary)", fontSize: "14px", fontWeight: 500 };
  const subStyle = { color: "var(--text-muted)", fontSize: "12px", marginTop: "2px" };

  return (
    <AppShell>
      <div className="p-8 max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>Settings</h1>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>Manage your account preferences and platform configuration</p>
        </div>

        <div className="flex gap-6">
          {/* Left nav */}
          <div className="w-52 flex-shrink-0">
            <div className="rounded border overflow-hidden" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
              {sections.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveSection(id)}
                  className="flex items-center gap-3 w-full px-4 py-3 text-sm text-left transition-colors border-b last:border-0"
                  style={{
                    borderColor: "var(--border)",
                    background: activeSection === id ? "rgba(59,130,246,0.08)" : "transparent",
                    color: activeSection === id ? "#3b82f6" : "var(--text-secondary)",
                    borderLeft: activeSection === id ? "2px solid #3b82f6" : "2px solid transparent",
                    fontWeight: activeSection === id ? 500 : 400,
                  }}
                >
                  <Icon size={14} />
                  <span className="flex-1">{label}</span>
                  {activeSection === id && <ChevronRight size={12} />}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">

            {/* ── Appearance ───────────────────────────────────── */}
            {activeSection === "appearance" && (
              <div className="rounded border" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
                <div className="px-6 py-4 border-b" style={{ borderColor: "var(--border)" }}>
                  <h2 className="font-semibold" style={{ color: "var(--text-primary)" }}>Appearance</h2>
                  <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>Customise how the platform looks for you</p>
                </div>
                <div className="px-6">
                  {/* Theme */}
                  <div className={row} style={rowStyle}>
                    <div>
                      <p style={labelStyle}>Theme</p>
                      <p style={subStyle}>Choose between light and dark interface</p>
                    </div>
                    <div className="flex items-center gap-2 p-1 rounded border" style={{ background: "var(--bg-panel)", borderColor: "var(--border)" }}>
                      <button
                        onClick={() => theme === "dark" && toggleTheme()}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-all"
                        style={{
                          background: theme === "light" ? "var(--bg-card)" : "transparent",
                          color: theme === "light" ? "#1d4ed8" : "var(--text-muted)",
                          boxShadow: theme === "light" ? "var(--shadow)" : "none",
                          border: theme === "light" ? "1px solid var(--border)" : "1px solid transparent",
                        }}
                      >
                        <Sun size={12} /> Light
                      </button>
                      <button
                        onClick={() => theme === "light" && toggleTheme()}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-all"
                        style={{
                          background: theme === "dark" ? "#1e2a3a" : "transparent",
                          color: theme === "dark" ? "#93c5fd" : "var(--text-muted)",
                          border: "1px solid transparent",
                        }}
                      >
                        <Moon size={12} /> Dark
                      </button>
                    </div>
                  </div>

                  {/* Density */}
                  <div className={row} style={rowStyle}>
                    <div>
                      <p style={labelStyle}>Display Density</p>
                      <p style={subStyle}>Control how compact the data tables appear</p>
                    </div>
                    <div className="flex items-center gap-2 p-1 rounded border" style={{ background: "var(--bg-panel)", borderColor: "var(--border)" }}>
                      {["Compact", "Default", "Spacious"].map((d) => (
                        <button
                          key={d}
                          className="px-3 py-1.5 rounded text-xs font-medium transition-all"
                          style={{
                            background: d === "Default" ? "var(--bg-card)" : "transparent",
                            color: d === "Default" ? "#1d4ed8" : "var(--text-muted)",
                            boxShadow: d === "Default" ? "var(--shadow)" : "none",
                            border: d === "Default" ? "1px solid var(--border)" : "1px solid transparent",
                          }}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sidebar */}
                  <div className={row} style={rowStyle}>
                    <div>
                      <p style={labelStyle}>Sidebar</p>
                      <p style={subStyle}>Navigation sidebar is always dark — standard for financial platforms</p>
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded border" style={{ color: "var(--text-muted)", borderColor: "var(--border)", background: "var(--bg-panel)" }}>
                      Always Dark
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* ── Profile ──────────────────────────────────────── */}
            {activeSection === "profile" && (
              <div className="rounded border" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
                <div className="px-6 py-4 border-b" style={{ borderColor: "var(--border)" }}>
                  <h2 className="font-semibold" style={{ color: "var(--text-primary)" }}>Profile</h2>
                  <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>Your account details and role</p>
                </div>
                <div className="px-6">
                  <div className={row} style={rowStyle}>
                    <div>
                      <p style={labelStyle}>Full Name</p>
                      <p style={subStyle}>Name shown across the platform</p>
                    </div>
                    <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{user?.name ?? "—"}</span>
                  </div>
                  <div className={row} style={rowStyle}>
                    <div>
                      <p style={labelStyle}>Email Address</p>
                      <p style={subStyle}>Used for login and notifications</p>
                    </div>
                    <span className="text-sm font-mono" style={{ color: "var(--text-secondary)" }}>{user?.email ?? "—"}</span>
                  </div>
                  <div className={row} style={rowStyle}>
                    <div>
                      <p style={labelStyle}>Role</p>
                      <p style={subStyle}>Access level and portal type</p>
                    </div>
                    <span
                      className="text-xs px-2.5 py-1 rounded border font-medium capitalize"
                      style={{ color: "#3b82f6", background: "rgba(59,130,246,0.08)", borderColor: "rgba(59,130,246,0.25)" }}
                    >
                      {"Lender"}
                    </span>
                  </div>
                  <div className={row} style={rowStyle}>
                    <div>
                      <p style={labelStyle}>Password</p>
                      <p style={subStyle}>Last changed: not available in demo</p>
                    </div>
                    <button
                      className="text-xs px-3 py-1.5 rounded border transition-all"
                      style={{ color: "var(--text-muted)", borderColor: "var(--border)", background: "var(--bg-panel)" }}
                    >
                      Change Password
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ── Notifications ─────────────────────────────────── */}
            {activeSection === "notifications" && (
              <div className="rounded border" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
                <div className="px-6 py-4 border-b" style={{ borderColor: "var(--border)" }}>
                  <h2 className="font-semibold" style={{ color: "var(--text-primary)" }}>Notifications</h2>
                  <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>Control what alerts you receive</p>
                </div>
                <div className="px-6">
                  {[
                    { label: "SLA Breach Alerts", sub: "Notify when an application exceeds its turnaround SLA", on: true },
                    { label: "New Application Submitted", sub: "Alert when a new application enters the queue", on: true },
                    { label: "Fraud Flag Raised", sub: "Immediate alert when AI flags a document for fraud", on: true },
                    { label: "Condition Satisfied", sub: "Notify when a pre-settlement condition is marked complete", on: false },
                    { label: "AI Model Updated", sub: "Alert when the risk model completes a monthly retrain", on: false },
                    { label: "Portfolio Risk Threshold", sub: "Warn when portfolio PD approaches the 2% target", on: true },
                  ].map(({ label, sub, on }) => (
                    <div key={label} className={row} style={rowStyle}>
                      <div>
                        <p style={labelStyle}>{label}</p>
                        <p style={subStyle}>{sub}</p>
                      </div>
                      <div
                        className="w-10 h-5 rounded-full relative cursor-pointer flex-shrink-0 transition-colors"
                        style={{ background: on ? "#1d4ed8" : "var(--border-strong)" }}
                      >
                        <div
                          className="absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all"
                          style={{ left: on ? "calc(100% - 18px)" : "2px" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── Security ─────────────────────────────────────── */}
            {activeSection === "security" && (
              <div className="rounded border" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
                <div className="px-6 py-4 border-b" style={{ borderColor: "var(--border)" }}>
                  <h2 className="font-semibold" style={{ color: "var(--text-primary)" }}>Security & Access</h2>
                  <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>Authentication and session management</p>
                </div>
                <div className="px-6">
                  {[
                    { label: "Two-Factor Authentication", sub: "Add an extra layer of security to your account", value: "Not enabled", action: "Enable" },
                    { label: "Session Timeout", sub: "Automatically sign out after period of inactivity", value: "30 minutes", action: "Change" },
                    { label: "Login History", sub: "View recent sign-in activity for your account", value: "Last login: today", action: "View" },
                    { label: "API Access", sub: "Manage API keys for system integrations", value: "No active keys", action: "Manage" },
                  ].map(({ label, sub, value, action }) => (
                    <div key={label} className={row} style={rowStyle}>
                      <div>
                        <p style={labelStyle}>{label}</p>
                        <p style={subStyle}>{sub}</p>
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <span className="text-xs" style={{ color: "var(--text-faint)" }}>{value}</span>
                        <button
                          className="text-xs px-3 py-1.5 rounded border transition-all hover:border-blue-500/40 hover:text-blue-500"
                          style={{ color: "var(--text-muted)", borderColor: "var(--border)", background: "var(--bg-panel)" }}
                        >
                          {action}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </AppShell>
  );
}
