import Link from "next/link";
import { proposals } from "@/data/proposals";
import {
  rsiColumns,
  rsiFootnote,
  rsiObservations,
  rsiRows,
  type RsiLevel,
} from "@/data/rsi";
import { RowLink } from "@/components/row-link";

const levelStyle: Record<RsiLevel, { dot: string; label: string }> = {
  yes: { dot: "bg-stone-900", label: "Yes" },
  partial: { dot: "border-2 border-stone-500 bg-white", label: "Partly" },
  no: { dot: "bg-stone-200", label: "No" },
};

export function RsiComparison() {
  const bySlug = new Map(proposals.map((p) => [p.slug, p]));
  return (
    <div>
      <div className="max-w-3xl space-y-4 text-stone-700 leading-relaxed">
        <p>
          Recursive self-improvement — AI systems doing the research that
          produces the next, more capable AI systems — has moved from theory
          to measurement: frontier labs now publish their own estimates of how
          much of their research AI performs, and California&apos;s November
          report warns it
          &ldquo;may create risks at a pace that exceeds the capacity of
          government officials to respond.&rdquo; {rsiRows.length} proposals on this map
          address it directly. They split on four questions, which build on
          one another: whether developers must measure it, whether anyone
          checks the numbers, whether anyone can stop it in an emergency, and
          whether anyone can limit it in advance.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-4 text-xs text-stone-500">
        {(Object.keys(levelStyle) as RsiLevel[]).map((l) => (
          <span key={l} className="inline-flex items-center gap-1.5">
            <span className={`h-2.5 w-2.5 rounded-full ${levelStyle[l].dot}`} />
            {levelStyle[l].label}
          </span>
        ))}
      </div>

      <div className="mt-4 overflow-x-auto rounded-lg border border-[#e7e5e4] bg-white">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead>
            <tr className="border-b border-stone-200 align-bottom">
              <th className="w-44 px-4 py-3 text-xs font-medium uppercase tracking-wide text-stone-500">
                Proposal
              </th>
              {rsiColumns.map((c) => (
                <th key={c.key} className="px-4 py-3" title={c.hint}>
                  <span className="block text-xs font-medium uppercase tracking-wide text-stone-500">
                    {c.label}
                  </span>
                  <span className="mt-1 block text-xs font-normal normal-case leading-snug text-stone-400">
                    {c.hint}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rsiRows.map((row) => {
              const p = bySlug.get(row.slug);
              if (!p) throw new Error(`rsi: unknown proposal ${row.slug}`);
              return (
                <RowLink
                  key={row.label ?? row.slug}
                  href={`/proposals/${p.slug}`}
                  className="border-b border-stone-100 align-top last:border-0"
                >
                  <td className="px-4 py-3">
                    <Link
                      href={`/proposals/${p.slug}`}
                      className="inline-flex items-center gap-2 font-medium text-stone-900 hover:underline"
                    >
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: p.color }}
                      />
                      {row.label ?? p.shortName}
                    </Link>
                    <span className="mt-1 block text-xs text-stone-400">
                      {row.status}
                    </span>
                  </td>
                  {rsiColumns.map((c) => {
                    const cell = row[c.key];
                    return (
                      <td key={c.key} className="px-4 py-3 text-stone-700">
                        <span className="flex gap-2">
                          <span
                            className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${levelStyle[cell.level].dot}`}
                            aria-label={levelStyle[cell.level].label}
                          />
                          <span className="leading-snug">{cell.text}</span>
                        </span>
                      </td>
                    );
                  })}
                </RowLink>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-stone-500">{rsiFootnote}</p>

      <ul className="mt-8 max-w-3xl space-y-3 text-stone-700 leading-relaxed">
        {rsiObservations.map((o) => (
          <li key={o} className="border-l-2 border-stone-300 pl-4">
            {o}
          </li>
        ))}
      </ul>
    </div>
  );
}
