import { notFound } from "next/navigation";
import Link from "next/link";
import { proposals } from "@/data/proposals";
import { charts } from "@/data/charts";
import { Chart2x2 } from "@/components/chart-2x2";
import { LayerIncidence } from "@/components/layer-incidence";
import { frontierFamily } from "@/data/families";
import { podcastQuotes } from "@/data/podcast-quotes";
import { PodcastQuotes } from "@/components/podcast-quotes";
import { Revisions } from "@/components/revisions";
import { Sources } from "@/components/sources";
import { checkModels, verificationRows } from "@/data/verification";

export function generateStaticParams() {
  return proposals.map((p) => ({ slug: p.slug }));
}

export default async function ProposalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const proposal = proposals.find((p) => p.slug === slug);
  if (!proposal) return notFound();

  const verificationFor = verificationRows.filter((v) => v.slug === proposal.slug);

  const contrastTarget = proposal.contrast
    ? proposals.find((p) => p.slug === proposal.contrast!.slug)
    : null;

  const familyRole = frontierFamily.members.some((m) => m.slug === proposal.slug)
    ? "is one of"
    : frontierFamily.related.some((r) => r.slug === proposal.slug)
      ? "is related to"
      : null;

  // Badges mark the exceptions: most entries are published but not law.
  const badge =
    proposal.instrument === "state-law"
      ? "Enacted"
      : proposal.sources.some((s) => s.kind === "text")
        ? null
        : "No published text";

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <p className="font-mono text-sm text-[#78716c]">
        {proposal.sponsor} &middot; {proposal.year}
      </p>

      <h1
        className="mt-2 text-4xl font-bold text-stone-900"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        {proposal.name}
      </h1>

      {badge && (
        <p className="mt-4 inline-block rounded border border-stone-300 bg-white px-2 py-0.5 text-xs font-medium text-stone-700">
          {badge}
        </p>
      )}

      <Sources sources={proposal.sources} />

      <p className="mt-6 text-base leading-relaxed text-stone-700">
        {proposal.summary}
      </p>

      <Revisions proposal={proposal} />

      <h2
        className="mt-10 text-2xl font-semibold text-stone-900"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        Key Provisions
      </h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-stone-700">
        {proposal.keyProvisions.map((provision) => (
          <li key={provision}>{provision}</li>
        ))}
      </ul>

      <h2
        className="mt-10 text-2xl font-semibold text-stone-900"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        Regulatory Philosophy
      </h2>
      <p className="mt-4 text-base leading-relaxed text-stone-700">
        {proposal.regulatoryPhilosophy}
      </p>

      {familyRole && (
        <p className="mt-8 rounded-lg border border-stone-200 bg-white px-4 py-3 text-sm text-stone-700">
          This proposal {familyRole}{" "}the frontier framework family built on
          California&apos;s SB 53.{" "}
          <Link
            href="/families/frontier"
            className="font-medium text-[#1a56db] hover:underline"
          >
            Compare the family side by side &rarr;
          </Link>
        </p>
      )}

      <LayerIncidence proposal={proposal} />

      {proposal.contrast && (
        <div
          className="mt-10 rounded-lg border border-[#e7e5e4] bg-white p-6"
        >
          <p className="font-mono text-xs uppercase tracking-wide text-stone-400">
            In contrast
          </p>
          <h2
            className="mt-1 text-xl font-semibold text-stone-900"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {proposal.contrast.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-700">
            {proposal.contrast.body}
          </p>
          {contrastTarget && (
            <Link
              href={`/proposals/${contrastTarget.slug}`}
              className="mt-4 inline-block text-sm font-medium text-[#1a56db] hover:underline"
            >
              Compare with {contrastTarget.shortName} &rarr;
            </Link>
          )}
        </div>
      )}

      {verificationFor.length > 0 && (
        <div className="mt-10 rounded-lg border border-stone-200 bg-white p-5">
          <p className="text-xs font-medium uppercase tracking-wide text-stone-500">
            Who checks the labs
          </p>
          {verificationFor.map((v) => (
            <p key={v.label ?? v.slug} className="mt-2 text-sm leading-relaxed text-stone-700">
              <span className="font-medium text-stone-900">
                {v.label ? `${v.label}: ` : ""}
                {checkModels.find((m) => m.key === v.model)?.label}.
              </span>{" "}
              {v.who}. Paid by: {v.pays.charAt(0).toLowerCase() + v.pays.slice(1)}.
            </p>
          ))}
          <Link
            href="/verification"
            className="mt-3 inline-block text-sm font-medium text-[#1a56db] hover:underline"
          >
            Compare how every proposal checks the labs &rarr;
          </Link>
        </div>
      )}

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <h2
            className="text-2xl font-semibold text-stone-900"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Strengths
          </h2>
          <p className="mt-1 text-xs text-stone-400">
            Derived from the proposal&rsquo;s own policy documents
          </p>
          <ul className="mt-4 space-y-2 pl-5 text-sm leading-relaxed text-stone-700">
            {proposal.strengths.map((s) => (
              <li key={s} className="flex gap-2">
                <span className="mt-0.5 shrink-0 text-emerald-600">+</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2
            className="text-2xl font-semibold text-stone-900"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Weaknesses
          </h2>
          <p className="mt-1 text-xs text-stone-400">
            From the perspective of political opposition
          </p>
          <ul className="mt-4 space-y-2 pl-5 text-sm leading-relaxed text-stone-700">
            {proposal.weaknesses.map((w) => (
              <li key={w} className="flex gap-2">
                <span className="mt-0.5 shrink-0 text-red-500">&minus;</span>
                <span>{w}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <PodcastQuotes quotes={podcastQuotes[proposal.slug] ?? []} />

      <h2
        className="mt-10 text-2xl font-semibold text-stone-900"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        Position on Analytical Frameworks
      </h2>
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {charts.map((chart) => (
          <div key={chart.slug}>
            <p className="mb-2 text-xs font-medium text-stone-500">
              {chart.title}
            </p>
            <Chart2x2
              chart={chart}
              proposals={proposals}
              compact
              highlightedSlug={proposal.slug}
            />
          </div>
        ))}
      </div>

      <Link
        href="/proposals"
        className="mt-12 inline-block text-sm font-medium text-[#1a56db] hover:underline"
      >
        &larr; Back to all proposals
      </Link>
    </div>
  );
}
