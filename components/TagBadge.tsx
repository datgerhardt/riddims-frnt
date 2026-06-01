type TagBadgeProps = {
  label: string;
  variant?: "trending" | "default";
};

export default function TagBadge({ label, variant = "default" }: TagBadgeProps) {
  const base =
    "rounded-full px-3 py-1 font-spaceMono text-xs font-bold uppercase tracking-wider";
  const styles =
    variant === "trending"
      ? "border border-orange-500/30 bg-orange-500/20 text-orange-400"
      : "border border-gray-600 bg-transparent text-gray-400";

  return <span className={`${base} ${styles}`}>{label}</span>;
}
