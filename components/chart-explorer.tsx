"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { charts } from "@/data/charts";
import { proposals } from "@/data/proposals";
import { Chart2x2 } from "@/components/chart-2x2";
import type { Chart2x2 as Chart2x2Type, ProposalSlug } from "@/lib/types";

/** The proposals in each corner of the chart, in reading order. */
function quadrants(chart: Chart2x2Type) {
  const corner = (title: string, high: boolean, right: boolean) => ({
    title,
    toward: `Toward “${high ? chart.yHigh : chart.yLow}” and “${right ? chart.xHigh : chart.xLow}”`,
    members: proposals.filter((p) => {
      const { x, y } = p.chartPositions[chart.slug];
      return y >= 50 === high && x >= 50 === right;
    }),
  });
  return [
    corner("Upper left", true, false),
    corner("Upper right", true, true),
    corner("Lower left", false, false),
    corner("Lower right", false, true),
  ];
}

/** Reads the chart from `?chart=`, so each chart has its own link. */
export function ChartExplorer() {
  return <ChartExplorerView slug={useSearchParams().get("chart")} />;
}

export function ChartExplorerView({ slug }: { slug: string | null }) {
  const chart = charts.find((c) => c.slug === slug) ?? charts[0];
  const [active, setActive] = useState<ProposalSlug | null>(null);

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {charts.map((c) => (
          <button
            key={c.slug}
            onClick={() =>
              window.history.replaceState(null, "", `?chart=${c.slug}`)
            }
            aria-pressed={c.slug === chart.slug}
            className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              c.slug === chart.slug
                ? "bg-[#1a56db] text-white"
                : "border border-stone-300 bg-white text-stone-700 hover:bg-stone-50"
            }`}
          >
            {c.title}
          </button>
        ))}
      </div>

      <div className="mt-4 w-full">
        <div className="hidden sm:block">
          <Chart2x2 chart={chart} proposals={proposals} size="wide" activeSlug={active} listed />
          <p className="mt-2 text-xs text-stone-500">
            Dots too crowded to label show their name when you point to them or
            to their entry in the list below.
          </p>
        </div>
        <div className="sm:hidden">
          <Chart2x2 chart={chart} proposals={proposals} size="phone" activeSlug={active} listed />
        </div>
      </div>

      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-stone-600">
        {chart.readingNote}
      </p>

      <h2
        className="mt-10 text-2xl font-semibold text-stone-900"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        Where each proposal sits
      </h2>
      <div className="mt-5 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
        {quadrants(chart).map((q) => (
          <section key={q.title}>
            <h3 className="font-semibold text-stone-900">{q.title}</h3>
            <p className="mt-1 text-xs text-stone-500">{q.toward}</p>
            <ul className="mt-2 flex flex-wrap gap-x-4 text-sm">
              {q.members.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/proposals/${p.slug}`}
                    prefetch={false}
                    onMouseEnter={() => setActive(p.slug)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(p.slug)}
                    onBlur={() => setActive(null)}
                    className="inline-flex items-center gap-1.5 py-1.5 text-stone-700 hover:underline"
                  >
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: p.color }}
                    />
                    {p.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
