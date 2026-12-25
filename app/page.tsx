import Link from "next/link";
import { proposals } from "@/data/proposals";
import { dimensions } from "@/data/dimensions";
import { charts } from "@/data/charts";
import { ProposalCard } from "@/components/proposal-card";
import { SectionHeading } from "@/components/section-heading";
import { RsiComparison } from "@/components/rsi-comparison";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const introducedDates = proposals.map((p) => p.introduced).sort();
const monthYear = (d: string) =>
  `${MONTHS[Number(d.slice(5, 7)) - 1]} ${d.slice(0, 4)}`;
const firstDate = introducedDates[0];
const lastDate = introducedDates[introducedDates.length - 1];
const yearSpan =
  firstDate.slice(0, 4) === lastDate.slice(0, 4)
    ? firstDate.slice(0, 4)
    : `${firstDate.slice(0, 4)}–${lastDate.slice(0, 4)}`;

export default function Home() {
  return (
    <main className="pb-16">
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 mt-24">
        <div className="mx-auto max-w-3xl text-center">
          <h1
            className="text-5xl font-bold tracking-tight text-stone-900"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Mapping the AI Regulation Landscape
          </h1>
          <p className="mt-4 text-xl text-[#78716c]">
            A Comparative Analysis of Major U.S. Proposals ({yearSpan})
          </p>
        </div>
        <div className="mx-auto max-w-3xl mt-10 space-y-5 text-stone-700 leading-relaxed">
          <p>
            The United States is in the middle of a defining policy moment for
            artificial intelligence. Between {monthYear(firstDate)} and{" "}
            {monthYear(lastDate)}, a remarkable number of AI governance
            proposals emerged from the White House, the U.S. Senate, the U.S.
            House, governors, state legislatures, AI companies, and advocacy
            groups. Each reflects a different theory about what the core
            problem is, who should solve it, and how urgently it needs solving.
            Democrats won control of both chambers of Congress in November
            2026, which resets which of these bills can move when the new
            Congress meets in January.
          </p>
          <p>
            This analysis maps the current landscape of major AI regulation
            proposals across four analytical dimensions: governance structure
            (who regulates and how), scope and application (what gets regulated
            and when), political positioning (the underlying theory of the
            problem), and industry layers (which part of the AI industry
            actually bears the cost). It examines {proposals.length} proposals
            in detail, identifies the axes of agreement and disagreement, and
            places them on comparative frameworks to reveal the emerging
            contours of the debate.
          </p>
          <p>
            The proposals range from the White House&apos;s light-touch,
            innovation-first framework to Senator Sanders&apos; national data
            center moratorium and public stake in AI companies. In between sit
            frontier-safety bills with verifiers and emergency powers, state
            transparency laws, industry blueprints, AI tax and jobs programs,
            liability bills, and state and local fights over data centers. Together they define the
            boundaries of what is politically imaginable in U.S. AI policy
            today.
          </p>
        </div>
      </section>

      {/* Recursive self-improvement */}
      <section id="rsi" className="mx-auto max-w-5xl px-6 mt-24 scroll-mt-20">
        <SectionHeading
          title="Regulating Recursive Self-Improvement"
          subtitle="How each proposal would measure, check, stop, or limit AI that builds AI"
        />
        <RsiComparison />
      </section>

      {/* Proposals grid */}
      <section className="mx-auto max-w-5xl px-6 mt-24">
        <SectionHeading
          title="The Proposals"
          subtitle={`${proposals.length} major proposals spanning federal, state, and industry perspectives`}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {proposals.map((proposal) => (
            <ProposalCard key={proposal.slug} proposal={proposal} />
          ))}
        </div>
      </section>

      {/* Dimensions preview */}
      <section className="mx-auto max-w-5xl px-6 mt-24">
        <SectionHeading
          title="Axes of Agreement and Disagreement"
          subtitle={`${dimensions.length} dimensions for comparing what the proposals prioritize and where they diverge`}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dimensions.map((dim) => (
            <Link
              key={dim.slug}
              href={`/dimensions/${dim.slug}`}
              className="block rounded-lg border border-[#e7e5e4] bg-white p-5 transition-shadow hover:shadow-md"
            >
              <h3
                className="text-lg font-semibold text-stone-900"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {dim.title}
              </h3>
              <p className="mt-1 text-sm text-[#78716c]">{dim.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-stone-600 italic">
                {dim.keyQuestions[0]}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Charts preview */}
      <section className="mx-auto max-w-5xl px-6 mt-24">
        <SectionHeading
          title="Analytical Frameworks"
          subtitle="Interactive 2x2 charts plotting each proposal along key policy axes"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {charts.map((chart) => (
            <Link
              key={chart.slug}
              href={`/explorer?chart=${chart.slug}`}
              className="block rounded-lg border border-[#e7e5e4] bg-white p-5 transition-shadow hover:shadow-md"
            >
              <h3
                className="text-lg font-semibold text-stone-900"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {chart.title}
              </h3>
              <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                <span className="text-[#78716c]">X-axis:</span>{" "}
                {chart.xLow} → {chart.xHigh}
              </p>
              <p className="text-sm text-stone-600 leading-relaxed">
                <span className="text-[#78716c]">Y-axis:</span>{" "}
                {chart.yLow} → {chart.yHigh}
              </p>
            </Link>
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link
            href="/explorer"
            className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors"
          >
            Explore the full interactive charts →
          </Link>
        </div>
      </section>

      {/* Consensus and disagreement */}
      <section className="mx-auto max-w-5xl px-6 mt-24">
        <SectionHeading
          title="Where Proposals Converge and Diverge"
          subtitle="Key themes emerging across the political spectrum"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-lg border border-[#e7e5e4] bg-white p-6">
            <h3
              className="text-lg font-semibold text-stone-900 mb-4"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Areas of Broad Agreement
            </h3>
            <ul className="space-y-3 text-sm leading-relaxed text-stone-600">
              <li className="flex gap-2">
                <span className="text-[#78716c] shrink-0">•</span>
                <span>
                  Every frontier-safety proposal builds on the same skeleton: a
                  published safety framework, a report when a new model ships,
                  and incident reporting on a short clock. The state laws use
                  California&apos;s $500M revenue line for their heaviest
                  duties, while the newer federal texts, and California&apos;s
                  AB 1, have moved to compute and spending tests.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#78716c] shrink-0">•</span>
                <span>
                  Child safety is the area of greatest bipartisan alignment and
                  the most likely candidate for near-term legislation. The White
                  House framework, the Blackburn draft, and CHT&apos;s roadmap
                  all prioritize it, and California regulates companion
                  chatbots in a separate law, SB 243.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#78716c] shrink-0">•</span>
                <span>
                  Even the lightest-touch proposals endorse some form of
                  transparency. The debate is over whether transparency alone is
                  sufficient or must be paired with pre-deployment testing or
                  liability.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#78716c] shrink-0">•</span>
                <span>
                  The proposals that address the economy agree that AI-driven
                  workforce disruption needs a response. The disagreement is
                  over mechanism: reporting, redistribution, public jobs, or
                  structural intervention. Most frontier-safety bills say
                  nothing about workers.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#78716c] shrink-0">•</span>
                <span>
                  Digital replicas need a federal rule. The White House and the
                  Blackburn draft both back federal protection for voice and
                  likeness. On training data they split: the White House leaves
                  fair use to the courts, while Blackburn&apos;s draft declares
                  unlicensed training is not fair use.
                </span>
              </li>
            </ul>
          </div>
          <div className="rounded-lg border border-[#e7e5e4] bg-white p-6">
            <h3
              className="text-lg font-semibold text-stone-900 mb-4"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Areas of Sharp Disagreement
            </h3>
            <ul className="space-y-3 text-sm leading-relaxed text-stone-600">
              <li className="flex gap-2">
                <span className="text-[#78716c] shrink-0">•</span>
                <span>
                  Federal preemption of state AI laws is the deepest divide.
                  The White House wants states barred from regulating AI
                  development. OpenAI and Anthropic accept preemption only in
                  exchange for a strong federal regime. The newest frontier
                  texts — the SAFE AI Act, FRONTIER 2.0, and California&apos;s
                  plan — set a federal floor instead, and Blackburn&apos;s draft
                  preempts only conflicting state law.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#78716c] shrink-0">•</span>
                <span>
                  Who can stop a model, and when. Cantwell would bar release
                  until an independent audit passes, California&apos;s AB 1
                  until a state-assigned evaluator has tested the model,
                  Jayapal would require
                  federal approval after government testing, Sanders and Casar
                  would pause all training above 10^25 operations until a new
                  Department of AI can approve models, and
                  Blackburn&apos;s draft bars deployment by developers that skip
                  its evaluation program. Microsoft&apos;s December plan asks
                  for authority to halt and delay a dangerous release. FRONTIER,
                  SAFE, Kelly&apos;s Examiner Act, the Banks–Kim visibility bill,
                  and the Kill Switch Act give the executive emergency powers
                  instead, and the
                  state laws and OpenAI&apos;s blueprint rely on disclosure and
                  evaluation with no power to block.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#78716c] shrink-0">•</span>
                <span>
                  The economic structure of AI. Sanders&apos; moratorium has no
                  analog elsewhere. Jayapal would bar one company from owning both
                  AI infrastructure and AI systems, and Sanders has said OpenAI
                  should be broken up. The proposals that would pay
                  displaced workers disagree on who pays: Kelly taxes ads, AI
                  output, and excess profits, Casar taxes tokens, Bores
                  proposes equity warrants, and Sanders a public equity stake.
                  The White House and Blackburn contain no redistribution
                  provisions.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#78716c] shrink-0">•</span>
                <span>
                  The role of liability. The Blackburn draft creates developer
                  and deployer liability with a federal cause of action, and
                  the CLAIM Act and the SAFE AI Act would make developers liable
                  for their models&apos; conduct regardless of the care they
                  took. The White House prefers existing law and would bar
                  states from penalizing developers for third parties&apos;
                  unlawful conduct.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
