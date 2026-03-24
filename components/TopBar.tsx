"use client";

import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Search, Bell, ChevronRight } from "lucide-react";

const pageNames: Record<string, string> = {
  "/dashboard": "Work Queue",
  "/applications": "Applications",
  "/portfolio": "Performance",
  "/insights": "AI Insights",
};

function getPageName(pathname: string): string {
  if (pageNames[pathname]) return pageNames[pathname];
  if (pathname.startsWith("/applications/")) return "Application Detail";
  return "Lender Portal";
}

export default function TopBar() {
  const pathname = usePathname();
  const { user } = useAuth();

  const pageName = getPageName(pathname);

  const initials = user?.name
    ? user.name.split(" ").map((n: string) => n[0]).join("").slice(0, 2).toUpperCase()
    : "U";

  return (
    <header
      className="h-12 flex items-center justify-between px-6 flex-shrink-0"
      style={{ background: "var(--bg-card)", borderBottom: "1px solid var(--border)" }}
    >
      {/* Left: Breadcrumb */}
      <div className="flex items-center gap-1.5 text-xs" style={{ color: "var(--text-muted)" }}>
        <span>Lender Portal</span>
        <ChevronRight size={12} style={{ color: "var(--text-faint)" }} />
        <span style={{ color: "var(--text-primary)" }} className="font-medium">{pageName}</span>
      </div>

      {/* Right: actions */}
      <div className="flex items-center gap-1">
        <button
          className="w-8 h-8 flex items-center justify-center rounded transition-colors hover:bg-black/5 dark:hover:bg-white/5"
          style={{ color: "var(--text-muted)" }}
          aria-label="Search"
        >
          <Search size={15} />
        </button>

        <button
          className="relative w-8 h-8 flex items-center justify-center rounded transition-colors hover:bg-black/5 dark:hover:bg-white/5"
          style={{ color: "var(--text-muted)" }}
          aria-label="Notifications"
        >
          <Bell size={15} />
          <span
            className="absolute top-1 right-1 w-4 h-4 flex items-center justify-center rounded-full text-white text-xs font-bold leading-none"
            style={{ background: "#ef4444", fontSize: "9px" }}
          >
            3
          </span>
        </button>

        <div className="w-px h-5 mx-2" style={{ background: "var(--border)" }} />

        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}
          >
            {initials}
          </div>
          <span className="text-xs font-medium hidden sm:block" style={{ color: "var(--text-primary)" }}>
            {user?.name ?? "Underwriter"}
          </span>
        </div>
      </div>
    </header>
  );
}
