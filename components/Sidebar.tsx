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

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "U";

  return (
    <aside className="w-64 min-h-screen flex flex-col" style={{ background: "#0d1117", borderRight: "1px solid #1e2a3a" }}>
      {/* Logo */}
      <div className="p-5 border-b" style={{ borderColor: "#1e2a3a" }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}>
            <Brain size={18} className="text-white" />
          </div>
          <div>
            <p className="font-bold text-white text-sm tracking-wide">MORTGAGE AI</p>
            <p className="text-xs" style={{ color: "#64748b" }}>Lender Portal</p>
          </div>
        </div>
      </div>

      {/* Nav sections */}
      <nav className="flex-1 px-3 pt-5 space-y-5 overflow-y-auto">
        {navSections.map((section) => (
          <div key={section.label}>
            <p className="px-3 mb-1.5 text-xs font-semibold tracking-widest uppercase" style={{ color: "#475569" }}>
              {section.label}
            </p>
            <div className="space-y-0.5">
              {section.items.map(({ href, label, icon: Icon }) => {
                const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(href + "/"));
                return (
                  <Link
                    key={href}
                    href={href}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all group"
                    style={{
                      background: active ? "rgba(29,78,216,0.15)" : "transparent",
                      color: active ? "#93c5fd" : "#64748b",
                      border: active ? "1px solid rgba(29,78,216,0.25)" : "1px solid transparent",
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
      <div className="p-4 border-t" style={{ borderColor: "#1e2a3a" }}>
        <div className="flex items-center gap-3 px-3 py-2">
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}
          >
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-white font-medium truncate">{user?.name ?? "Underwriter"}</p>
            <p className="text-xs truncate" style={{ color: "#475569" }}>{user?.email ?? "Admin Access"}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="mt-2 flex items-center gap-2 w-full px-3 py-2 rounded-lg text-xs transition-all hover:bg-red-500/10 hover:text-red-400"
          style={{ color: "#475569" }}
        >
          <LogOut size={13} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
