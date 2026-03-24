"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  TrendingUp,
  Calculator,
  FolderOpen,
  Brain,
  ChevronRight,
  LogOut,
  Plus,
  Sun,
  Moon,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { useTheme } from "@/lib/theme-context";

const navItems = [
  { href: "/borrower/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/borrower/applications", label: "My Applications", icon: FileText },
  { href: "/borrower/rates", label: "Rate Comparison", icon: TrendingUp },
  { href: "/borrower/capacity", label: "Borrowing Capacity", icon: Calculator },
  { href: "/borrower/documents", label: "Documents", icon: FolderOpen },
];

export default function BorrowerSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "B";

  return (
    <aside className="w-64 min-h-screen flex flex-col" style={{ background: "#0d1117", borderRight: "1px solid #1e2a3a" }}>
      {/* Logo */}
      <div className="p-6 border-b" style={{ borderColor: "#1e2a3a" }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded flex items-center justify-center" style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}>
            <Brain size={18} className="text-white" />
          </div>
          <div>
            <p className="font-bold text-white text-sm tracking-wide">MORTGAGE AI</p>
            <p className="text-xs" style={{ color: "#64748b" }}>Borrower Portal</p>
          </div>
        </div>
      </div>

      {/* New Application Button */}
      <div className="px-4 pt-5">
        <Link
          href="/borrower/applications/new"
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded text-sm font-medium text-white transition-all hover:opacity-90"
          style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}
        >
          <Plus size={15} />
          New Application
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 pt-4 space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 px-3 py-2.5 text-sm transition-all group"
              style={{
                background: active ? "rgba(59,130,246,0.1)" : "transparent",
                color: active ? "#93c5fd" : "#64748b",
                borderLeft: active ? "2px solid #3b82f6" : "2px solid transparent",
                borderRadius: 0,
              }}
            >
              <Icon size={16} />
              <span className="flex-1">{label}</span>
              {active && <ChevronRight size={13} />}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t" style={{ borderColor: "#1e2a3a" }}>
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}>
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-white font-medium truncate">{user?.name ?? "Borrower"}</p>
            <p className="text-xs truncate" style={{ color: "#475569" }}>{user?.email ?? ""}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="mt-2 flex items-center gap-2 w-full px-3 py-2 rounded text-xs transition-all hover:bg-red-500/10 hover:text-red-400"
          style={{ color: "#475569" }}
        >
          <LogOut size={13} />
          Sign Out
        </button>
      </div>

      {/* Settings */}
      <div style={{ borderTop: "1px solid #1e2a3a", padding: "8px 12px" }}>
        <p style={{ fontSize: "10px", fontWeight: 600, color: "#334155", textTransform: "uppercase", letterSpacing: "0.08em", padding: "4px 12px 8px" }}>Settings</p>
        <button
          onClick={toggleTheme}
          style={{ display: "flex", alignItems: "center", gap: "8px", width: "100%", padding: "8px 12px", borderRadius: "4px", background: "transparent", color: "#64748b", fontSize: "13px", cursor: "pointer" }}
          className="hover:bg-white/5 transition-colors"
        >
          {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </aside>
  );
}
