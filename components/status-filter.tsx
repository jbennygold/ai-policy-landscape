import { compareStatuses, type CompareStatus } from "@/data/compare";

export function StatusFilter({
  value,
  onChange,
}: {
  value: CompareStatus | "all";
  onChange: (status: CompareStatus | "all") => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {[{ key: "all" as const, label: "All proposals" }, ...compareStatuses].map(
        (s) => (
          <button
            key={s.key}
            onClick={() => onChange(s.key)}
            aria-pressed={value === s.key}
            className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
              value === s.key
                ? "bg-stone-900 text-white"
                : "border border-stone-300 bg-white text-stone-700 hover:bg-stone-50"
            }`}
          >
            {s.label}
          </button>
        )
      )}
    </div>
  );
}
