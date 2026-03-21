interface RiskBadgeProps {
  score: number;
  size?: "sm" | "md" | "lg";
}

export default function RiskBadge({ score, size = "md" }: RiskBadgeProps) {
  const getColor = () => {
    if (score >= 80) return { bg: "rgba(16,185,129,0.12)", border: "rgba(16,185,129,0.3)", text: "#34d399", label: "Low Risk" };
    if (score >= 60) return { bg: "rgba(234,179,8,0.12)", border: "rgba(234,179,8,0.3)", text: "#fbbf24", label: "Moderate" };
    if (score >= 40) return { bg: "rgba(249,115,22,0.12)", border: "rgba(249,115,22,0.3)", text: "#fb923c", label: "Elevated" };
    return { bg: "rgba(239,68,68,0.12)", border: "rgba(239,68,68,0.3)", text: "#f87171", label: "High Risk" };
  };

  const c = getColor();
  const sizeClass = size === "sm" ? "text-xs px-2 py-0.5" : size === "lg" ? "text-base px-4 py-2" : "text-sm px-3 py-1";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium border ${sizeClass}`}
      style={{ background: c.bg, borderColor: c.border, color: c.text }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: c.text }} />
      {score} · {c.label}
    </span>
  );
}
