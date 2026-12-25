import Link from "next/link";
import { proposals } from "@/data/proposals";
import { dimensions } from "@/data/dimensions";
import { charts } from "@/data/charts";
import { monthValue } from "@/data/trends";
import { ProposalCard } from "@/components/proposal-card";
import { SectionHeading } from "@/components/section-heading";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const monthYear = (d: string) =>
  `${MONTHS[Number(d.slice(5, 7)) - 1]} ${d.slice(0, 4)}`;

const byRecent = [...proposals].sort(
  (a, b) => monthValue(b.introduced) - monthValue(a.introduced),
);
const newest = byRecent.slice(0, 6);
const firstDate = byRecent[byRecent.length - 1].introduced;

const topics = [
  {
    // Keeps old links to /#rsi landing on the topic that moved.
    id: "rsi",
    href: "/self-improvement",
    title: "Self-improvement",
    body: "How each proposal would measure, check, stop, or limit AI that builds AI.",
  },
  {
    href: "/families/frontier",
    title: "Frontier bills",
    body: "The related bills aimed at the most advanced AI models, compared with one another.",
  },
  {
    href: "/verification",
    title: "Verification",
    body: "Who would evaluate frontier developers, who picks the evaluators, and who pays them.",
  },
  {
    href: "/open-weights",
    title: "Open weights",
    body: "How the safety proposals treat models anyone can download, run, and modify.",
  },
  {
    href: "/datacenters",
    title: "Data centers",
    body: "Which proposals address data centers, and the questions they contest.",
  },
  {
    href: "/gaps",
    title: "What's missing",
    body: "Notable gaps across the current landscape of proposals.",
  },
];

const moreLink = "text-sm font-medium text-[#1a56db] hover:underline";

export default function Home() {
  return (
    <main className="pb-16">
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 mt-16">
        <h1
          className="max-w-3xl text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Mapping the AI Regulation Landscape
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-stone-700">
          {proposals.length} U.S. proposals for governing AI since{" "}
          {monthYear(firstDate)}, from the White House, Congress, the states, AI
          companies, and advocacy groups, compared on who would regulate, what
          they would cover, and who would bear the cost.
        </p>
        <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">
          Democrats won control of both chambers of Congress in November 2026,
          which resets which of these bills can move when the new Congress
          meets in January.
        </p>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/proposals" className={moreLink}>
            Browse all {`${proposals.length} proposals →`}
          </Link>
          <Link href="/compare" className={moreLink}>
            Compare them side by side &rarr;
          </Link>
        </div>
      </section>

      {/* Consensus and disagreement */}
      <section className="mx-auto max-w-5xl px-6 mt-16">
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
            <ul className="space-y-5 text-sm leading-relaxed text-stone-600">
              <li>
                <h4 className="font-semibold text-stone-900">Frontier safety basics</h4>
                <p className="mt-1">
                  Every frontier-safety proposal builds on the same skeleton: a
                  published safety framework, a report when a new model ships,
                  and incident reporting on a short clock. The state laws use
                  California&apos;s $500M revenue line for their heaviest
                  duties, while the newer federal texts, and California&apos;s
                  AB 1, have moved to compute and spending tests.
                </p>
              </li>
              <li>
                <h4 className="font-semibold text-stone-900">Child safety</h4>
                <p className="mt-1">
                  Child safety is the area of greatest bipartisan alignment and
                  the most likely candidate for near-term legislation. The White
                  House framework, the Blackburn draft, and CHT&apos;s roadmap
                  all prioritize it, and California regulates companion
                  chatbots in a separate law, SB 243.
                </p>
              </li>
              <li>
                <h4 className="font-semibold text-stone-900">Transparency</h4>
                <p className="mt-1">
                  Even the lightest-touch proposals endorse some form of
                  transparency. The debate is over whether transparency alone is
                  sufficient or must be paired with pre-deployment testing or
                  liability.
                </p>
              </li>
              <li>
                <h4 className="font-semibold text-stone-900">Workers</h4>
                <p className="mt-1">
                  The proposals that address the economy agree that AI-driven
                  workforce disruption needs a response. The disagreement is
                  over mechanism: reporting, redistribution, public jobs, or
                  structural intervention. Most frontier-safety bills say
                  nothing about workers.
                </p>
              </li>
              <li>
                <h4 className="font-semibold text-stone-900">Digital replicas</h4>
                <p className="mt-1">
                  Digital replicas need a federal rule. The White House and the
                  Blackburn draft both back federal protection for voice and
                  likeness. On training data they split: the White House leaves
                  fair use to the courts, while Blackburn&apos;s draft declares
                  unlicensed training is not fair use.
                </p>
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
            <ul className="space-y-5 text-sm leading-relaxed text-stone-600">
              <li>
                <h4 className="font-semibold text-stone-900">State preemption</h4>
                <p className="mt-1">
                  Federal preemption of state AI laws is the deepest divide.
                  The White House wants states barred from regulating AI
                  development. OpenAI and Anthropic accept preemption only in
                  exchange for a strong federal regime. The newest frontier
                  texts — the SAFE AI Act, FRONTIER 2.0, and California&apos;s
                  plan — set a federal floor instead, and Blackburn&apos;s draft
                  preempts only conflicting state law.
                </p>
              </li>
              <li>
                <h4 className="font-semibold text-stone-900">Who can stop a model, and when</h4>
                <p className="mt-1">
                  Cantwell would bar release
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
                </p>
              </li>
              <li>
                <h4 className="font-semibold text-stone-900">The economic structure of AI</h4>
                <p className="mt-1">
                  Sanders&apos; moratorium has no
                  analog elsewhere. Jayapal would bar one company from owning both
                  AI infrastructure and AI systems, and Sanders has said OpenAI
                  should be broken up. The proposals that would pay
                  displaced workers disagree on who pays: Kelly taxes ads, AI
                  output, and excess profits, Casar taxes tokens, Bores
                  proposes equity warrants, and Sanders a public equity stake.
                  The White House and Blackburn contain no redistribution
                  provisions.
                </p>
              </li>
              <li>
                <h4 className="font-semibold text-stone-900">The role of liability</h4>
                <p className="mt-1">
                  The Blackburn draft creates developer
                  and deployer liability with a federal cause of action, and
                  the CLAIM Act and the SAFE AI Act would make developers liable
                  for their models&apos; conduct regardless of the care they
                  took. The White House prefers existing law and would bar
                  states from penalizing developers for third parties&apos;
                  unlawful conduct.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Newest proposals */}
      <section className="mx-auto max-w-5xl px-6 mt-20">
        <SectionHeading title="Newest Proposals" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {newest.map((proposal) => (
            <ProposalCard key={proposal.slug} proposal={proposal} />
          ))}
        </div>
        <div className="mt-6">
          <Link href="/proposals" className={moreLink}>
            See all {`${proposals.length} proposals →`}
          </Link>
        </div>
      </section>

      {/* Topics */}
      <section className="mx-auto max-w-5xl px-6 mt-20">
        <SectionHeading title="Topics in Depth" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topics.map((topic) => (
            <Link
              key={topic.href}
              id={topic.id}
              href={topic.href}
              className="block scroll-mt-20 rounded-lg border border-[#e7e5e4] bg-white p-5 transition-shadow hover:shadow-md"
            >
              <h3
                className="text-lg font-semibold text-stone-900"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {topic.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {topic.body}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Dimensions preview */}
      <section className="mx-auto max-w-5xl px-6 mt-20">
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

      {/* Charts */}
      <section className="mx-auto max-w-5xl px-6 mt-20">
        <SectionHeading
          title="Charts"
          subtitle="Each one places the proposals along two policy questions"
        />
        <ul className="grid grid-cols-1 gap-x-8 md:grid-cols-2">
          {charts.map((chart) => (
            <li key={chart.slug} className="border-b border-[#e7e5e4]">
              <Link
                href={`/explorer?chart=${chart.slug}`}
                className="block py-3 font-medium text-stone-900 hover:underline"
              >
                {chart.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
