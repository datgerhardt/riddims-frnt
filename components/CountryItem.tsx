type CountryItemProps = {
  flag: string;
  name: string;
  selected: boolean;
  onSelect: () => void;
};

export default function CountryItem({
  flag,
  name,
  selected,
  onSelect,
}: CountryItemProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`flex w-full items-center gap-3 rounded-xl border bg-riddim-surface px-4 py-4 text-left transition-colors duration-200 ${
        selected
          ? "border-green-500"
          : "border-riddim-border hover:bg-riddim-surfaceHover"
      }`}
    >
      <span className="text-2xl" aria-hidden="true">
        {flag}
      </span>
      <span
        className={`flex-1 text-base font-semibold ${
          selected ? "text-green-400" : "text-white"
        }`}
      >
        {name}
      </span>
      {selected && (
        <span className="text-green-500" aria-hidden="true">
          ✓
        </span>
      )}
    </button>
  );
}
