import type { Source, SourceKind } from "@/lib/types";

const kindOrder: Record<SourceKind, number> = { text: 0, official: 1, reporting: 2 };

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
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-800 underline decoration-stone-300 underline-offset-2 hover:decoration-stone-600"
            >
              {s.label} ↗
            </a>
            {s.kind === "reporting" && (
              <span className="shrink-0 text-xs text-stone-500">Reporting</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
