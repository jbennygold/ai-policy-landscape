import type { Metadata } from "next";
import Link from "next/link";
import { proposals } from "@/data/proposals";
import {
  checkModels,
  fundingModels,
  verificationChart,
  verificationColumns,
  verificationGaps,
  verificationObservations,
  verificationRows,
  verificationTradeoffs,
  type FundingModel,
} from "@/data/verification";
import { SectionHeading } from "@/components/section-heading";
import { Chart2x2, type ChartPoint } from "@/components/chart-2x2";
import { RowLink } from "@/components/row-link";

export const metadata: Metadata = {
  title: "Who Checks the Labs | AI Policy Landscape",
  description:
    "How frontier AI proposals would evaluate developers: who does the checking, who chooses and pays the checkers, what they can see, and what happens to what they find.",
};

const bySlug = new Map(proposals.map((p) => [p.slug, p]));
const fundingBy = new Map(fundingModels.map((f) => [f.key, f]));

function proposalFor(slug: string) {
  const p = bySlug.get(slug as never);
  if (!p) throw new Error(`verification: unknown proposal ${slug}`);
  return p;
}

const rows = verificationRows.map((r) => ({ ...r, proposal: proposalFor(r.slug) }));

const points: ChartPoint[] = rows.map((r) => ({
  key: r.label ?? r.slug,
  proposal: r.proposal,
  x: r.chart.x,
  y: r.chart.y,
  label: r.chartLabel ?? r.label ?? r.proposal.shortName,
  fill: fundingBy.get(r.funding)!.color,
}));

const usedFunding = fundingModels.filter((f) => rows.some((r) => r.funding === f.key));

function FundingDot({ funding }: { funding: FundingModel }) {
  const f = fundingBy.get(funding)!;
  return (
    <span
      className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
      style={{ backgroundColor: f.color }}
      title={f.label}
    />
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="text-2xl font-semibold text-stone-900"
      style={{ fontFamily: "var(--font-serif)" }}
    >
      {children}
    </h2>
  );
}

export default function VerificationPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <SectionHeading
        title="Who Checks the Labs"
        subtitle="How the proposals would evaluate frontier AI developers, who chooses the evaluators, and who pays them"
      />

      <div className="max-w-3xl space-y-4 leading-relaxed text-stone-700">
        <p>
          Most frontier proposals released in 2026 put someone outside the
          developer in charge of checking its work. They disagree about almost
          everything else: whether that someone is a private firm or a
          government examiner, who picks it, who pays it, what it can see,
          what standard it judges against, and whether anyone has to act on
          what it finds. This page compares the {rows.length} designs on this
          map that answer those questions.
        </p>
        <p>
          Payment gets particular attention here because it decides whom the
          checker depends on. A verifier paid by the company it checks has a
          reason to keep that client; a government examiner paid from
          appropriations depends on Congress; one paid from a pool of industry
          fees depends on neither. Other industries have tried each
          arrangement, and their record is part of the analysis.
        </p>
      </div>

      {/* Five models */}
      <section className="mt-12">
        <H2>Five models of checking</H2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {checkModels.map((m, i) => {
            const members = rows.filter((r) => r.model === m.key);
            return (
              <div key={m.key} className="rounded-lg border border-stone-200 bg-white p-5">
                <p className="font-mono text-xs text-stone-400">{i + 1}</p>
                <h3
                  className="mt-1 text-lg font-semibold text-stone-900"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {m.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{m.description}</p>
                <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs">
                  {members.map((r) => (
                    <li key={r.label ?? r.slug}>
                      <Link
                        href={`/proposals/${r.slug}`}
                        className="inline-flex items-center gap-1.5 text-stone-700 hover:underline"
                      >
                        <FundingDot funding={r.funding} />
                        {r.label ?? r.proposal.shortName}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Chart */}
      <section className="mt-14">
        <H2>Who chooses, who checks, who pays</H2>
        <div className="mt-5 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,600px)_1fr]">
          <div className="hidden sm:block">
            <Chart2x2 chart={verificationChart} proposals={proposals} points={points} />
          </div>
          <div className="sm:hidden">
            <Chart2x2 chart={verificationChart} proposals={proposals} points={points} size="tall" />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-stone-500">
              Color: who pays
            </p>
            <ul className="mt-3 space-y-2 text-sm text-stone-700">
              {usedFunding.map((f) => (
                <li key={f.key} className="flex items-center gap-2">
                  <FundingDot funding={f.key} />
                  {f.label}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-stone-600">
              {verificationChart.readingNote}
            </p>
          </div>
        </div>
      </section>

      {/* Funding */}
      <section className="mt-14">
        <H2>Who pays the checkers</H2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-500">
          Five answers. Where another industry has tried the arrangement, its record is noted.
        </p>
        <div className="mt-5 space-y-4">
          {fundingModels
            .filter((f) => f.key !== "none")
            .map((f) => {
              const members = rows.filter((r) => r.funding === f.key);
              return (
                <div key={f.key} className="rounded-lg border border-stone-200 bg-white p-5">
                  <div className="flex items-center gap-2">
                    <FundingDot funding={f.key} />
                    <h3
                      className="text-lg font-semibold text-stone-900"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      {f.label}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-stone-700">{f.description}</p>
                  {f.precedent && (
                    <p className="mt-3 border-l-2 border-stone-200 pl-3 text-sm leading-relaxed text-stone-500">
                      <span className="font-medium text-stone-600">Precedent. </span>
                      {f.precedent}
                    </p>
                  )}
                  {members.length > 0 && (
                    <p className="mt-3 text-xs text-stone-500">
                      {members.map((r, i) => (
                        <span key={r.label ?? r.slug}>
                          {i > 0 && " · "}
                          <Link href={`/proposals/${r.slug}`} className="hover:underline">
                            {r.label ?? r.proposal.shortName}
                          </Link>
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              );
            })}
        </div>
      </section>

      {/* Table */}
      <section className="mt-14">
        <H2>Side by side</H2>
        <p className="mt-2 text-sm text-stone-500">
          Grouped by model.
        </p>
        <div className="-mx-6 mt-5 overflow-x-auto px-6 lg:mx-0 lg:px-0">
          <table className="w-full min-w-[78rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-stone-300 bg-stone-50">
                <th className="sticky left-0 z-10 w-44 bg-stone-50 px-3 py-3 text-left text-xs font-semibold uppercase tracking-wide text-stone-500">
                  Proposal
                </th>
                {verificationColumns.map((c) => (
                  <th
                    key={c.key}
                    className="px-3 py-3 text-left align-bottom text-xs font-semibold uppercase tracking-wide text-stone-500"
                  >
                    {c.label}
                  </th>
                ))}
              </tr>
            </thead>
            {checkModels.map((m) => {
              const group = rows.filter((r) => r.model === m.key);
              if (group.length === 0) return null;
              return (
                <tbody key={m.key}>
                  <tr className="border-b border-stone-200 bg-stone-100/60">
                    <td
                      colSpan={verificationColumns.length + 1}
                      className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-stone-600"
                    >
                      {m.label}
                    </td>
                  </tr>
                  {group.map((r) => (
                    <RowLink
                      key={r.label ?? r.slug}
                      href={`/proposals/${r.slug}`}
                      className="border-b border-stone-100 align-top"
                    >
                      <td className="sticky left-0 z-10 bg-white px-3 py-3 group-hover:bg-stone-50">
                        <Link
                          href={`/proposals/${r.slug}`}
                          className="inline-flex items-center gap-2 font-medium text-stone-900 hover:underline"
                        >
                          <span
                            className="h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: r.proposal.color }}
                          />
                          {r.label ?? r.proposal.shortName}
                        </Link>
                        <span className="mt-1 block text-xs text-stone-400">{r.status}</span>
                      </td>
                      {verificationColumns.map((c) => (
                        <td key={c.key} className="px-3 py-3 leading-snug text-stone-700">
                          {c.key === "pays" ? (
                            <span className="flex gap-2">
                              <span className="mt-1">
                                <FundingDot funding={r.funding} />
                              </span>
                              <span>{r[c.key]}</span>
                            </span>
                          ) : (
                            r[c.key]
                          )}
                        </td>
                      ))}
                    </RowLink>
                  ))}
                </tbody>
              );
            })}
          </table>
        </div>
      </section>

      {/* Tradeoffs */}
      <section className="mt-14">
        <H2>The tradeoffs</H2>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {verificationTradeoffs.map((t) => (
            <div key={t.title} className="rounded-lg border border-stone-200 bg-white p-5">
              <h3
                className="text-lg font-semibold text-stone-900"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {t.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{t.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How the designs are changing */}
      <section className="mt-14">
        <H2>How the designs are changing</H2>
        <ul className="mt-5 max-w-3xl space-y-3 leading-relaxed text-stone-700">
          {verificationObservations.map((o) => (
            <li key={o.slice(0, 40)} className="border-l-2 border-stone-300 pl-4">
              {o}
            </li>
          ))}
        </ul>
      </section>

      {/* Gaps */}
      <section className="mt-14">
        <H2>What no design settles yet</H2>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {verificationGaps.map((g) => (
            <div key={g.title} className="rounded-lg border border-stone-200 bg-white p-5">
              <h3
                className="text-base font-semibold text-stone-900"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {g.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{g.body}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="mt-12 text-xs leading-relaxed text-stone-500">
        Voluntary and advocacy documents are included only if released in the
        last six months. State data center audits, such as Texas&apos;s, are
        outside the scope of this page.
      </p>
    </div>
  );
}
