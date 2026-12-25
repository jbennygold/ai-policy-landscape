"use client";

import { Fragment, useMemo, useState } from "react";
import Link from "next/link";
import { proposals } from "@/data/proposals";
import {
  compareCells,
  compareColumns,
  compareStatuses,
  statusOf,
  type CompareCell,
  type CompareKey,
  type CompareLevel,
  type CompareStatus,
} from "@/data/compare";

const levelScore: Record<CompareLevel, number> = { yes: 2, partial: 1, no: 0 };
const levelLabel: Record<CompareLevel, string> = {
  yes: "Yes",
  partial: "Partly",
  no: "No",
};

const frontierKeys = compareColumns.filter((c) => c.frontier).map((c) => c.key);

const rows = proposals.map((p) => {
  const cells = compareCells[p.slug];
  const frontierScore = frontierKeys.reduce(
    (s, k) => s + levelScore[cells[k].level],
    0
  );
  return { p, cells, status: statusOf[p.instrument], frontierScore };
});

function Mark({
  level,
  color,
  noted = false,
}: {
  level: CompareLevel;
  color: string;
  /** Flags a "no" that comes with an explanation, so it doesn't read as silence. */
  noted?: boolean;
}) {
  if (level === "yes")
    return (
      <span
        className="inline-block h-3 w-3 rounded-full"
        style={{ backgroundColor: color }}
        aria-label={levelLabel.yes}
      />
    );
  if (level === "partial")
    return (
      <span
        className="inline-block h-3 w-3 rounded-full border-2 bg-white"
        style={{ borderColor: color }}
        aria-label={levelLabel.partial}
      />
    );
  if (noted)
    return (
      <span
        role="img"
        className="relative inline-block text-stone-500"
        aria-label="No, with a note"
      >
        &mdash;
        <span className="absolute left-full top-0 text-xs leading-none">*</span>
      </span>
    );
  return (
    <span role="img" className="text-stone-300" aria-label={levelLabel.no}>
      &mdash;
    </span>
  );
}

function cellTitle(cell: CompareCell) {
  return cell.note ? `${levelLabel[cell.level]}: ${cell.note}` : levelLabel[cell.level];
}

export function CompareMatrix() {
  const [status, setStatus] = useState<CompareStatus | "all">("all");
  const [sortKey, setSortKey] = useState<CompareKey | null>(null);
  const [open, setOpen] = useState<Set<string>>(new Set());

  const visible = useMemo(() => {
    const list = rows.filter((r) => status === "all" || r.status === status);
    return [...list].sort((a, b) => {
      if (sortKey) {
        const d =
          levelScore[b.cells[sortKey].level] - levelScore[a.cells[sortKey].level];
        if (d) return d;
      }
      return b.frontierScore - a.frontierScore;
    });
  }, [status, sortKey]);

  const firstSilent = sortKey
    ? -1
    : visible.findIndex((r) => r.frontierScore === 0);

  const toggle = (slug: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });

  const counts = (key: CompareKey) => {
    let yes = 0;
    let partial = 0;
    for (const r of visible) {
      if (r.cells[key].level === "yes") yes++;
      else if (r.cells[key].level === "partial") partial++;
    }
    return { yes, partial };
  };

  const colSpan = compareColumns.length + 1;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {[{ key: "all" as const, label: "All proposals" }, ...compareStatuses].map(
          (s) => (
            <button
              key={s.key}
              onClick={() => setStatus(s.key)}
              aria-pressed={status === s.key}
              className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
                status === s.key
                  ? "bg-stone-900 text-white"
                  : "border border-stone-300 bg-white text-stone-700 hover:bg-stone-50"
              }`}
            >
              {s.label}
            </button>
          )
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-stone-500">
        <span className="inline-flex items-center gap-1.5">
          <Mark level="yes" color="#57534e" /> Does it
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Mark level="partial" color="#57534e" /> Partly: voluntary, advisory,
          narrow, or no mechanism
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Mark level="no" color="#57534e" /> No, or doesn&apos;t meet the bar
        </span>
        <span className="inline-flex items-center gap-2.5">
          <Mark level="no" color="#57534e" noted /> No, with a note in the row
        </span>
        <span>Click a column to sort by it, or a row to see the reasoning.</span>
      </div>

      <div className="-mx-6 mt-4 overflow-x-auto border-y border-[#e7e5e4] bg-white sm:mx-0 sm:rounded-lg sm:border">
        <table className="w-full border-collapse text-sm sm:min-w-[52rem]">
          <thead>
            <tr className="border-b border-stone-300 align-bottom">
              <th className="sticky left-0 z-10 bg-white px-2 py-3 text-left text-[11px] font-medium uppercase tracking-wide text-stone-500 sm:px-3 sm:text-xs">
                Proposal
              </th>
              {compareColumns.map((c) => {
                const { yes, partial } = counts(c.key);
                const active = sortKey === c.key;
                return (
                  <th key={c.key} className="px-0 py-2 text-center sm:px-1.5" title={c.question}>
                    <button
                      onClick={() => setSortKey(active ? null : c.key)}
                      aria-pressed={active}
                      className={`mx-auto flex flex-col items-center rounded px-1 py-1 transition-colors sm:w-full sm:px-1.5 ${
                        active ? "bg-stone-900 text-white" : "hover:bg-stone-100"
                      }`}
                    >
                      <span className="block whitespace-nowrap text-[11px] font-semibold leading-tight [writing-mode:vertical-rl] rotate-180 sm:whitespace-normal sm:text-xs sm:[writing-mode:horizontal-tb] sm:rotate-0">
                        {c.label}
                        {active ? " ↓" : ""}
                      </span>
                      <span
                        className={`mt-1 hidden text-[11px] font-normal sm:block ${
                          active ? "text-stone-300" : "text-stone-400"
                        }`}
                      >
                        {yes} yes · {partial} partly
                      </span>
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {visible.map((r, i) => {
              const isOpen = open.has(r.p.slug);
              return (
                <Fragment key={r.p.slug}>
                  {i === firstSilent && (
                    <tr className="border-b border-stone-200 bg-stone-50">
                      <td
                        colSpan={colSpan}
                        className="px-3 py-2 text-xs font-medium uppercase tracking-wide text-stone-500"
                      >
                        None of the five frontier-model questions
                      </td>
                    </tr>
                  )}
                  <tr
                    onClick={() => toggle(r.p.slug)}
                    className={`group cursor-pointer border-b border-stone-100 ${
                      isOpen ? "bg-stone-50" : "hover:bg-stone-50"
                    }`}
                  >
                    <th
                      scope="row"
                      className={`sticky left-0 z-10 max-w-[8.5rem] px-2 py-2 text-left text-[13px] font-normal leading-snug sm:max-w-none sm:px-3 sm:py-2.5 sm:text-sm ${
                        isOpen ? "bg-stone-50" : "bg-white group-hover:bg-stone-50"
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggle(r.p.slug);
                          }}
                          aria-expanded={isOpen}
                          aria-label={`${isOpen ? "Hide" : "Show"} details for ${r.p.shortName}`}
                          className="hidden w-3 shrink-0 text-xs text-stone-400 sm:inline"
                        >
                          {isOpen ? "▾" : "▸"}
                        </button>
                        <Link
                          href={`/proposals/${r.p.slug}`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 font-medium text-stone-900 hover:underline"
                        >
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: r.p.color }}
                          />
                          {r.p.shortName}
                        </Link>
                      </span>
                    </th>
                    {compareColumns.map((c) => (
                      <td
                        key={c.key}
                        className="px-0 py-2 text-center align-middle sm:px-2 sm:py-2.5"
                        title={cellTitle(r.cells[c.key])}
                      >
                        <Mark
                          level={r.cells[c.key].level}
                          color={r.p.color}
                          noted={!!r.cells[c.key].note}
                        />
                      </td>
                    ))}
                  </tr>
                  {isOpen && (
                    <tr className="border-b border-stone-200 bg-stone-50">
                      <td colSpan={colSpan} className="px-4 pb-4 pt-1">
                        <p className="text-xs text-stone-500">
                          {r.p.name} · {r.p.sponsor} · {r.p.year}
                        </p>
                        <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                          {compareColumns.map((c) => {
                            const cell = r.cells[c.key];
                            return (
                              <div key={c.key} className="flex gap-2">
                                <span className="mt-0.5 w-3 shrink-0 text-center">
                                  <Mark level={cell.level} color={r.p.color} />
                                </span>
                                <div>
                                  <dt className="text-xs font-semibold text-stone-700">
                                    {c.label}
                                  </dt>
                                  <dd className="text-sm leading-snug text-stone-600">
                                    {cell.note ?? (cell.level === "no" ? "Not addressed" : levelLabel[cell.level])}
                                  </dd>
                                </div>
                              </div>
                            );
                          })}
                        </dl>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
