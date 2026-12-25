import type { Metadata } from "next";
import Link from "next/link";
import { proposals } from "@/data/proposals";
import {
  openWeightColumns,
  openWeightGaps,
  openWeightObservations,
  openWeightRows,
  openWeightStances,
} from "@/data/open-weights";
import { SectionHeading } from "@/components/section-heading";
import { RowLink } from "@/components/row-link";

export const metadata: Metadata = {
  title: "Open Weights | AI Policy Landscape",
  description:
    "How the frontier safety proposals treat open-weight models: who becomes covered by fine-tuning one, what stands between a developer and publishing weights, and what reaches a model once they are out.",
};

const bySlug = new Map(proposals.map((p) => [p.slug, p]));

function proposalFor(slug: string) {
  const p = bySlug.get(slug as never);
  if (!p) throw new Error(`open-weights: unknown proposal ${slug}`);
  return p;
}

const rows = openWeightRows.map((r) => ({ ...r, proposal: proposalFor(r.slug) }));

const lenses = [
  {
    title: "Fine-tuners and modifiers",
    body: "Whether fine-tuning, distilling, or merging someone else's open model makes a company a covered developer, which turns on whether the compute in a model's lineage counts toward the threshold.",
  },
  {
    title: "Publishing the weights",
    body: "Whether anything stands between a covered developer and the one release that cannot be undone: a ban, a review, a waiting period, an audit, or an emergency order.",
  },
  {
    title: "After the weights are out",
    body: "Whether any duty or power reaches copies that others host and modify, from shutdown and containment to emergency orders on derivative models.",
  },
  {
    title: "Distribution and access",
    body: "Rules that leave publication alone and attach where open weights pass through an identifiable intermediary: model hubs and cloud providers.",
  },
  {
    title: "Liability and tax",
    body: "Proposals that reach the companies modifying open models through who answers for harm or who owes a tax, rather than through safety rules.",
  },
];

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

export default function OpenWeightsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <SectionHeading
        title="Open Weights"
        subtitle="How the safety proposals treat models whose weights are published for anyone to download, run, and modify"
      />

      <div className="max-w-3xl space-y-4 leading-relaxed text-stone-700">
        <p>
          Most frontier safety proposals were written with a developer that
          serves its model through an interface it controls. An open-weight
          release breaks that assumption: once the weights are published, the
          developer cannot monitor, patch, or shut down the copies others run,
          and safeguards can be fine-tuned away. This page compares how{" "}
          {rows.length} proposals on this map deal with that, or decline to.
        </p>
        <p>
          The answers range from a ban to an express shield, and most proposals
          never mention open weights at all. They reach them anyway, through
          how they define a developer, a release, and the reach of an
          emergency order. The table below reads those definitions as well as
          the provisions that name open models.
        </p>
      </div>

      {/* Lenses */}
      <section className="mt-12">
        <H2>Five places a bill can reach open weights</H2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {lenses.map((l, i) => (
            <div key={l.title} className="rounded-lg border border-stone-200 bg-white p-5">
              <p className="font-mono text-xs text-stone-400">{i + 1}</p>
              <h3
                className="mt-1 text-lg font-semibold text-stone-900"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {l.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{l.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stances */}
      <section className="mt-14">
        <H2>From ban to shield</H2>
        <div className="mt-5 space-y-3">
          {openWeightStances.map((s) => {
            const members = rows.filter((r) => r.stance === s.key);
            if (members.length === 0) return null;
            return (
              <div
                key={s.key}
                className="flex flex-col gap-2 rounded-lg border border-stone-200 bg-white p-4 sm:flex-row sm:gap-6"
              >
                <div className="sm:w-64 sm:shrink-0">
                  <h3 className="font-semibold text-stone-900">{s.label}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-500">{s.description}</p>
                </div>
                <ul className="flex flex-wrap content-start gap-x-4 gap-y-1 text-sm">
                  {members.map((r) => (
                    <li key={r.label ?? r.slug}>
                      <Link
                        href={`/proposals/${r.slug}`}
                        className="inline-flex items-center gap-1.5 text-stone-700 hover:underline"
                      >
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: r.proposal.color }}
                        />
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

      {/* Table */}
      <section className="mt-14">
        <H2>Side by side</H2>
        <p className="mt-2 text-sm text-stone-500">
          Grouped by stance.
        </p>
        <div className="-mx-6 mt-5 overflow-x-auto px-6 lg:mx-0 lg:px-0">
          <table className="w-full min-w-[60rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-stone-300 bg-stone-50">
                <th className="sticky left-0 z-10 w-44 bg-stone-50 px-3 py-3 text-left text-xs font-semibold uppercase tracking-wide text-stone-500">
                  Proposal
                </th>
                {openWeightColumns.map((c) => (
                  <th
                    key={c.key}
                    className="px-3 py-3 text-left align-bottom text-xs font-semibold uppercase tracking-wide text-stone-500"
                  >
                    {c.label}
                  </th>
                ))}
              </tr>
            </thead>
            {openWeightStances.map((s) => {
              const group = rows.filter((r) => r.stance === s.key);
              if (group.length === 0) return null;
              return (
                <tbody key={s.key}>
                  <tr className="border-b border-stone-200 bg-stone-100/60">
                    <td
                      colSpan={openWeightColumns.length + 1}
                      className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-stone-600"
                    >
                      {s.label}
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
                      {openWeightColumns.map((c) => (
                        <td key={c.key} className="px-3 py-3 leading-snug text-stone-700">
                          {r[c.key]}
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

      {/* Observations */}
      <section className="mt-14">
        <H2>What the comparison shows</H2>
        <ul className="mt-5 max-w-3xl space-y-3 leading-relaxed text-stone-700">
          {openWeightObservations.map((o) => (
            <li key={o.slice(0, 40)} className="border-l-2 border-stone-300 pl-4">
              {o}
            </li>
          ))}
        </ul>
      </section>

      {/* Gaps */}
      <section className="mt-14">
        <H2>What no proposal settles yet</H2>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {openWeightGaps.map((g) => (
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
        SB 53 stands in for the state laws that copied its approach, the RAISE
        Act and Illinois SB 315; the RSI Safety Act and the economic proposals,
        which say nothing that reaches open weights, are left out. Where a bill does not name open-weight models,
        the table reads its definitions of developer, release, and deployment.
        See also{" "}
        <Link href="/verification" className="underline hover:text-stone-700">
          who checks the labs
        </Link>{" "}
        and the{" "}
        <Link href="/gaps" className="underline hover:text-stone-700">
          open-source governance gap
        </Link>
        .
      </p>
    </div>
  );
}
