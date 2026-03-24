"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Brain, Building2, User, Eye, EyeOff } from "lucide-react";

type Tab = "login" | "register";
type Role = "borrower" | "lender";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  const [tab, setTab] = useState<Tab>("login");
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  // Login form
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Register form
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirm, setRegConfirm] = useState("");
  const [regRole, setRegRole] = useState<Role | null>(null);

  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) { setError("Please select a role."); return; }
    if (!loginEmail.trim()) { setError("Enter your email."); return; }
    const name = loginEmail.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, c => c.toUpperCase());
    login(selectedRole, name, loginEmail.trim());
    router.push(selectedRole === "lender" ? "/dashboard" : "/borrower/dashboard");
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regRole) { setError("Please select a role."); return; }
    if (!firstName.trim() || !lastName.trim()) { setError("Enter your name."); return; }
    if (!regEmail.trim()) { setError("Enter your email."); return; }
    if (regPassword.length < 6) { setError("Password must be at least 6 characters."); return; }
    if (regPassword !== regConfirm) { setError("Passwords do not match."); return; }
    const fullName = `${firstName.trim()} ${lastName.trim()}`;
    login(regRole, fullName, regEmail.trim());
    router.push(regRole === "lender" ? "/dashboard" : "/borrower/dashboard");
  };

  const inputCls = "w-full px-3 py-2.5 rounded text-sm border outline-none focus:border-blue-500 transition-colors";
  const inputStyle = { background: "var(--bg-panel)", borderColor: "var(--border)", color: "var(--text-primary)" };
  const labelCls = "block text-xs font-medium mb-1.5";
  const labelStyle = { color: "var(--text-secondary)" };

  const RoleCard = ({
    role,
    selected,
    onSelect,
  }: {
    role: Role;
    selected: boolean;
    onSelect: () => void;
  }) => (
    <button
      type="button"
      onClick={() => { onSelect(); setError(""); }}
      className="flex-1 p-4 rounded border text-left transition-all"
      style={{
        background: selected ? "rgba(29,78,216,0.08)" : "var(--bg-panel)",
        borderColor: selected ? "#3b82f6" : "var(--border)",
        outline: "none",
      }}
    >
      <div
        className="w-9 h-9 rounded flex items-center justify-center mb-3"
        style={{ background: selected ? "linear-gradient(135deg, #1d4ed8, #7c3aed)" : "var(--border)" }}
      >
        {role === "lender" ? (
          <Building2 size={18} className={selected ? "text-white" : "text-slate-500"} />
        ) : (
          <User size={18} className={selected ? "text-white" : "text-slate-500"} />
        )}
      </div>
      <p className="text-sm font-semibold mb-1" style={{ color: selected ? "#3b82f6" : "var(--text-secondary)" }}>
        {role === "lender" ? "Lender / Broker" : "Borrower"}
      </p>
      <p className="text-xs" style={{ color: "var(--text-faint)" }}>
        {role === "lender"
          ? "Manage applications and portfolio"
          : "Apply for and track your mortgage"}
      </p>
    </button>
  );

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-12"
      style={{ background: "var(--bg)" }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 mb-8">
        <div
          className="w-10 h-10 rounded flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}
        >
          <Brain size={20} className="text-white" />
        </div>
        <div>
          <p className="font-bold tracking-wide" style={{ color: "var(--text-primary)" }}>MORTGAGE AI</p>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>Intelligent Underwriting Platform</p>
        </div>
      </div>

      {/* Card */}
      <div
        className="w-full max-w-md rounded border p-8"
        style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
      >
        {/* Tabs */}
        <div className="flex rounded p-1 mb-7" style={{ background: "var(--bg-panel)" }}>
          {(["login", "register"] as Tab[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => { setTab(t); setError(""); setSelectedRole(null); }}
              className="flex-1 py-2 rounded text-sm font-medium transition-all"
              style={{
                background: tab === t ? "var(--border)" : "transparent",
                color: tab === t ? "var(--text-primary)" : "var(--text-muted)",
              }}
            >
              {t === "login" ? "Sign In" : "Create Account"}
            </button>
          ))}
        </div>

        {/* Login Form */}
        {tab === "login" && (
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <p className="text-xs font-medium mb-3" style={{ color: "var(--text-muted)" }}>
                Select your role
              </p>
              <div className="flex gap-3">
                <RoleCard
                  role="borrower"
                  selected={selectedRole === "borrower"}
                  onSelect={() => setSelectedRole("borrower")}
                />
                <RoleCard
                  role="lender"
                  selected={selectedRole === "lender"}
                  onSelect={() => setSelectedRole("lender")}
                />
              </div>
            </div>

            {selectedRole && (
              <>
                <div>
                  <label className={labelCls} style={labelStyle}>Email Address</label>
                  <input
                    className={inputCls}
                    style={inputStyle}
                    type="email"
                    placeholder="you@email.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className={labelCls} style={labelStyle}>Password</label>
                  <div className="relative">
                    <input
                      className={inputCls}
                      style={{ ...inputStyle, paddingRight: "2.5rem" }}
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                      style={{ color: "var(--text-faint)" }}
                    >
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>
              </>
            )}

            {error && (
              <p className="text-xs text-red-400">{error}</p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 rounded text-sm font-semibold text-white transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}
            >
              Sign In
            </button>
          </form>
        )}

        {/* Register Form */}
        {tab === "register" && (
          <form onSubmit={handleRegister} className="space-y-5">
            <div>
              <p className="text-xs font-medium mb-3" style={{ color: "var(--text-muted)" }}>
                I am a...
              </p>
              <div className="flex gap-3">
                <RoleCard
                  role="borrower"
                  selected={regRole === "borrower"}
                  onSelect={() => setRegRole("borrower")}
                />
                <RoleCard
                  role="lender"
                  selected={regRole === "lender"}
                  onSelect={() => setRegRole("lender")}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls} style={labelStyle}>First Name</label>
                <input
                  className={inputCls}
                  style={inputStyle}
                  placeholder="Sarah"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className={labelCls} style={labelStyle}>Last Name</label>
                <input
                  className={inputCls}
                  style={inputStyle}
                  placeholder="Mitchell"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label className={labelCls} style={labelStyle}>Email Address</label>
              <input
                className={inputCls}
                style={inputStyle}
                type="email"
                placeholder="you@email.com"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className={labelCls} style={labelStyle}>Password</label>
              <div className="relative">
                <input
                  className={inputCls}
                  style={{ ...inputStyle, paddingRight: "2.5rem" }}
                  type={showPassword ? "text" : "password"}
                  placeholder="Min 6 characters"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--text-faint)" }}
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <div>
              <label className={labelCls} style={labelStyle}>Confirm Password</label>
              <input
                className={inputCls}
                style={inputStyle}
                type="password"
                placeholder="Re-enter password"
                value={regConfirm}
                onChange={(e) => setRegConfirm(e.target.value)}
                required
              />
            </div>

            {error && (
              <p className="text-xs text-red-400">{error}</p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 rounded text-sm font-semibold text-white transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}
            >
              Create Account
            </button>
          </form>
        )}
      </div>

      <p className="mt-6 text-xs text-center" style={{ color: "#334155" }}>
        Demo environment · Any credentials accepted
      </p>
    </div>
  );
}
