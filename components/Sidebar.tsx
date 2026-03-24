"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FileText,
  PieChart,
  Lightbulb,
  Brain,
  ChevronRight,
  ClipboardList,
  LogOut,
  Users,
  Briefcase,
  BarChart3,
  ShieldAlert,
  Activity,
  Scale,
  ScanSearch,
  Settings,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";

const navSections = [
  {
    label: "ORIGINATION",
    items: [
      { href: "/dashboard", label: "Work Queue", icon: ClipboardList },
      { href: "/applications", label: "Applications", icon: FileText },
      { href: "/customers", label: "Customers", icon: Users },
    ],
  },
  {
    label: "PORTFOLIO",
    items: [
      { href: "/portfolio", label: "Performance", icon: PieChart },
    ],
  },
  {
    label: "DISTRIBUTION",
    items: [
      { href: "/brokers", label: "Brokers", icon: Briefcase },
    ],
  },
  {
    label: "RISK & COMPLIANCE",
    items: [
      { href: "/risk", label: "Risk Intelligence", icon: ShieldAlert },
      { href: "/risk/stress-test", label: "Stress Testing", icon: Activity },
      { href: "/compliance", label: "APG 223", icon: Scale },
      { href: "/fraud", label: "Fraud Detection", icon: ScanSearch },
    ],
  },
  {
    label: "INTELLIGENCE",
    items: [
      { href: "/insights", label: "AI Insights", icon: Lightbulb },
      { href: "/reports", label: "Reports", icon: BarChart3 },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const router = useRouter();
  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <aside className="w-64 min-h-screen flex flex-col" style={{ background: "var(--bg-sidebar)", borderRight: "1px solid var(--border-sidebar)" }}>
      {/* Logo */}
      <div className="p-5 border-b" style={{ borderColor: "var(--border-sidebar)" }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded flex items-center justify-center flex-shrink-0" style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}>
            <Brain size={18} className="text-white" />
          </div>
          <div>
            <p className="font-bold text-sm tracking-wide" style={{ color: "var(--text-primary)" }}>MORTGAGE AI</p>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>Lender Portal</p>
          </div>
        </div>
      </div>

      {/* Nav sections */}
      <nav className="flex-1 px-3 pt-5 space-y-5 overflow-y-auto">
        {navSections.map((section) => (
          <div key={section.label}>
            <p className="px-3 mb-1.5 text-xs font-semibold tracking-widest uppercase" style={{ color: "var(--text-faint)" }}>
              {section.label}
            </p>
            <div className="space-y-0.5">
              {section.items.map(({ href, label, icon: Icon }) => {
                const active = pathname === href || (href !== "/dashboard" && href !== "/risk" && pathname.startsWith(href + "/")) || (href === "/risk" && pathname === "/risk");
                return (
                  <Link
                    key={href}
                    href={href}
                    className="flex items-center gap-3 px-3 py-2.5 text-sm transition-all group"
                    style={{
                      background: active ? "var(--bg-sidebar-active)" : "transparent",
                      color: active ? "var(--text-sidebar-active)" : "var(--text-sidebar)",
                      borderLeft: active ? "2px solid var(--accent-light)" : "2px solid transparent",
                      borderRadius: 0,
                    }}
                  >
                    <Icon size={15} />
                    <span className="flex-1">{label}</span>
                    {active && <ChevronRight size={13} />}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t" style={{ borderColor: "var(--border-sidebar)" }}>
        <Link
          href="/settings"
          className="flex items-center gap-3 px-6 py-3 text-sm transition-all"
          style={{
            background: pathname === "/settings" ? "var(--bg-sidebar-active)" : "transparent",
            color: pathname === "/settings" ? "var(--text-sidebar-active)" : "var(--text-sidebar)",
            borderLeft: pathname === "/settings" ? "2px solid var(--accent-light)" : "2px solid transparent",
          }}
        >
          <Settings size={15} />
          <span className="flex-1">Settings</span>
          {pathname === "/settings" && <ChevronRight size={13} />}
        </Link>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-6 py-3 text-sm transition-all hover:bg-red-500/10 hover:text-red-400"
          style={{ color: "var(--text-sidebar)", borderLeft: "2px solid transparent" }}
        >
          <LogOut size={15} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
