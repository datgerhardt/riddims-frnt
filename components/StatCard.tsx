type StatCardProps = {
  value: string;
  label: string;
  accent?: boolean; // green value when true
  valueClassName?: string;
};

export default function StatCard({
  value,
  label,
  accent = false,
  valueClassName = "text-3xl",
}: StatCardProps) {
  return (
    <div className="rounded-xl bg-riddim-surface p-4 text-center">
      <div
        className={`font-bold leading-none ${valueClassName} ${
          accent ? "text-green-400" : "text-white"
        }`}
      >
        {value}
      </div>
      <div className="mt-2 font-spaceMono text-xs uppercase tracking-widest text-gray-500">
        {label}
      </div>
    </div>
  );
}
