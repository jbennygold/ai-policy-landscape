import type { Source, SourceKind } from "@/lib/types";

const kindOrder: Record<SourceKind, number> = { text: 0, official: 1, reporting: 2 };

const kindLabel: Record<SourceKind, string> = {
  text: "Text",
  official: "Official",
  reporting: "Reporting",
};

/** Links to the proposal's own documents, legislative or full text first. */
export function Sources({ sources }: { sources: Source[] }) {
  const sorted = [...sources].sort((a, b) => kindOrder[a.kind] - kindOrder[b.kind]);
  return (
    <div className="mt-5 rounded-md border border-stone-200 bg-stone-50 px-4 py-3">
      <p className="text-xs font-medium uppercase tracking-wide text-stone-500">
        Read the source
      </p>
      <ul className="mt-2 space-y-1.5 text-sm">
        {sorted.map((s) => (
          <li key={s.url} className="flex items-baseline gap-2">
            <span
              className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide ${
                s.kind === "text"
                  ? "bg-stone-800 text-white"
                  : s.kind === "official"
                    ? "bg-stone-200 text-stone-700"
                    : "border border-stone-300 text-stone-500"
              }`}
            >
              {kindLabel[s.kind]}
            </span>
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-800 underline decoration-stone-300 underline-offset-2 hover:decoration-stone-600"
            >
              {s.label} ↗
            </a>
          </li>
        ))}
      </ul>
      {!sorted.some((s) => s.kind === "text") && (
        <p className="mt-2 text-xs text-stone-500">No full text has been published.</p>
      )}
    </div>
  );
}
