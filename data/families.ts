import type { ProposalSlug } from "@/lib/types";

export interface FamilyColumn {
  key: string;
  label: string;
  hint: string;
}

export interface FamilyMember {
  slug: ProposalSlug;
  /** Cell text keyed by column key. */
  cells: Record<string, string>;
}

export interface Family {
  slug: string;
  title: string;
  subtitle: string;
  intro: string[];
  columns: FamilyColumn[];
  /** In chronological order, so the table reads as the design's evolution. */
  members: FamilyMember[];
  /** Proposals that borrow part of the design, with what they share and where they part. */
  related: { slug: ProposalSlug; note: string }[];
  observations: string[];
}

export const frontierFamily: Family = {
  slug: "frontier",
  title: "Frontier Bills",
  subtitle:
    "Eleven proposals built on one design, and how they differ on who checks, who can stop a model, and what states keep",
  intro: [
    "The most common design for frontier-model regulation began as a California transparency law and now runs through two state laws that adopted it, a House discussion draft, an introduced House bill, an unpublished Senate draft, two industry proposals, California's plan to rebuild SB 53 around state supervision, a bipartisan House discussion draft, and the California bill that would enact much of that plan. Every member shares the same skeleton: covered developers write and follow a safety framework, publish a report when they release a new model, and report critical safety incidents on a short clock. Catastrophic risk is typically defined by a casualty-or-damage threshold: more than 50 deaths or $1 billion from a single incident in SB 53, the FRONTIER Act, and Anthropic's text, a threshold California's AB 1 would lower to a single death.",
    "What changes from one version to the next is what is built on top of that skeleton. Read in order, the table shows three additions: someone outside the developer checking its claims, someone able to stop a model in an emergency, and, in the federal versions, preemption of exactly the state laws the design began as.",
  ],
  columns: [
    {
      key: "form",
      label: "Form",
      hint: "What kind of instrument it is and where it stands; the date under each name is when it entered the debate",
    },
    {
      key: "coverage",
      label: "Coverage",
      hint: "Which developers and models the obligations reach",
    },
    {
      key: "checks",
      label: "Who checks",
      hint: "Whether anyone outside the developer verifies its frameworks, reports, or models",
    },
    {
      key: "incidents",
      label: "Incident clock",
      hint: "Deadline for reporting a critical safety incident, and for one posing imminent risk to life",
    },
    {
      key: "stop",
      label: "Who can stop a model",
      hint: "Whether anyone outside the developer can suspend or block a frontier model, and on what showing",
    },
    {
      key: "preemption",
      label: "Preemption",
      hint: "What the proposal does to state law on the same subjects",
    },
  ],
  members: [
    {
      slug: "ca-sb53",
      cells: {
        form: "State law, in force since Jan 1, 2026",
        coverage: "Frontier developers above 10^26 operations; frameworks and penalties only above $500M in revenue",
        checks: "No one — developers describe their own risk management",
        incidents: "15 days; 24 hours if imminent harm",
        stop: "No one",
        preemption: "State law",
      },
    },
    {
      slug: "ny-raise",
      cells: {
        form: "State law, enacted; takes effect Jan 1, 2027",
        coverage: "Same tiers as SB 53 after the 2026 chapter amendment",
        checks: "No one — published frontier AI frameworks, filed with a DFS oversight office",
        incidents: "72 hours",
        stop: "No one",
        preemption: "State law",
      },
    },
    {
      slug: "openai-blueprint",
      cells: {
        form: "Industry blueprint (no text)",
        coverage: "Large frontier developers (thresholds not specified)",
        checks:
          "Annual third-party audits, plus a mandatory CAISI evaluation before release that is advisory only",
        incidents: "Required; clock not specified",
        stop: "No one — CAISI evaluates and recommends but cannot block, and a developer may ship if CAISI misses its deadline",
        preemption:
          "Seeks it: codify SB 53, RAISE, and SB 315 federally, then preempt state frontier-safety laws; states keep youth protection and energy",
      },
    },
    {
      slug: "gaaia",
      cells: {
        form: "House discussion draft; its frontier title became the FRONTIER Act",
        coverage: "Frontier developers above 10^26 operations and $50M in revenue; frameworks and audits above $500M",
        checks: "Independent Verification Organizations, licensed by CAISI, audit large developers' frameworks",
        incidents: "15 days to CAISI; 24 hours to law enforcement if imminent",
        stop: "No one",
        preemption:
          "Narrow: state laws specifically regulating model development only; lapses after three years with the rest of the frontier title",
      },
    },
    {
      slug: "il-sb315",
      cells: {
        form: "State law, effective Jan 1, 2027",
        coverage: "Above 10^26 operations and $500M in revenue",
        checks: "Annual independent compliance audit from 2028; quarterly internal-use risk summaries to the state",
        incidents: "72 hours; 24 hours to law enforcement if lives are at risk",
        stop: "No one",
        preemption:
          "State law; accepts a federal regime with equivalent incident reporting and audits as satisfying it",
      },
    },
    {
      slug: "frontier-act",
      cells: {
        form: "Introduced House bill (H.R. 9925)",
        coverage:
          "All developers above 10^26 operations; heavier tiers at $50M revenue + $1B AI spending, and at $5B + $10B",
        checks:
          "Annual compliance audit; for the largest tier, a federally licensed verifier judging every six months whether mitigation is adequate",
        incidents: "72 hours; 24 hours to law enforcement if imminent",
        stop: "The Commerce Secretary, by emergency order on a finding of imminent catastrophic risk (45-day provisional, 90-day renewable final), reviewable in D.C. District Court; the 2.0 draft widens the trigger and requires court authorization for any final order",
        preemption:
          "Permanent, limited to frontier risk transparency, third-party auditing and verification, and incident reporting. The 2.0 draft (summarized November, text December 2026) reverses this into a floor, preempting only less protective state law",
      },
    },
    {
      slug: "thune-klobuchar",
      cells: {
        form: "Unpublished Senate draft; stalled, and its Republican sponsors lose the majority in January",
        coverage: "Frontier developers (thresholds not reported)",
        checks: "Developers test their own models and present results to Commerce, reportedly for deployment approval",
        incidents: "Prompt notice of significant capability advances (incident clock not reported)",
        stop: "A federal court, at the government's request, for a developer that fails its risk-management duties, as reported; extent still being negotiated",
        preemption: "State catastrophic-risk laws; scope contested",
      },
    },
    {
      slug: "anthropic-draft",
      cells: {
        form: "Bill text drafted by Anthropic; no sponsor",
        coverage:
          "All developers above 10^25 operations; large developers above $500M in AI revenue or $1B in AI spending",
        checks:
          "A registered independent evaluator every 180 days, with published reports; findings are advisory",
        incidents: "15 days; 24 hours if imminent",
        stop: "The D.C. District Court, on application by the head of Commerce, for 45 days at a time (7 days ex parte), if Commerce proves imminent risk through one of four named pathways and that nothing less restrictive would work, with the court weighing the harm an order would cause",
        preemption:
          "Disclosure, third-party evaluation, and incident reporting, for every AI developer; void if the federal requirements fall. Anthropic says it will narrow this to leave states evaluator standards and labs' shutdown capability",
      },
    },
    {
      slug: "ca-govops-plan",
      cells: {
        form: "State recommendations to the legislature (no text)",
        coverage:
          "Large frontier developers ($500M revenue, plus a proposed R&D spending test); capable models below 10^26 operations and distilled models",
        checks:
          "State-licensed verifiers overseeing every large developer continuously against standards the state sets, with full access and unredacted reports to the state",
        incidents: "48 hours; 24 hours if imminent; near misses, weight theft, and all loss of control reportable",
        stop: "The state, by immediate emergency shutdown when a developer refuses to contain a threat the state has credible reason to believe is imminent, in force during judicial review; also corrective-action orders and a cap on recursive self-improvement",
        preemption: "State law; 'a floor, not a ceiling'",
      },
    },
    {
      slug: "safe-ai-act",
      cells: {
        form: "Bipartisan House discussion draft (text released Dec 2, 2026)",
        coverage: "Above 10^26 operations and $100M in training spend; $10M derived-model developers; capability-based coverage within 2 years",
        checks:
          "A resident CAISI examination team at every developer and two full examinations per domain a year, by CAISI or verifiers it assigns, rotates, and pays from a pooled fund; verifiers only recommend",
        incidents: "72 hours; 1 hour for sabotage of a training run or evaluation; 24 hours to law enforcement if lives are at risk",
        stop: "CAISI, by adequacy halt for up to 90 days; the Commerce Secretary, by 72-hour emergency order extendable by the D.C. District Court; courts on suit by federal or state attorneys general",
        preemption: "None: federal compliance satisfies state law only where at least as protective; field and obstacle preemption disclaimed",
      },
    },
    {
      slug: "ca-ab1",
      cells: {
        form: "State bill introduced Dec 7, 2026; an urgency statute needing a two-thirds vote",
        coverage:
          "Models above 10^25 operations or with a dangerous capability at any compute; developers spending $10M+ a year on frontier R&D; large developers above $100M in spending, replacing the $500M revenue test",
        checks:
          "Embedded evaluators assigned by the state, rotated after three years, and paid by the developer, evaluating every model before use or release and every 90 days, with published reports",
        incidents: "24 hours; 1 hour if imminent; affected third parties notified within 48 hours",
        stop: "Cal OES, by emergency order to cease development, use, or release; developers must suspend a model themselves when catastrophic risk is not negligible, and no model ships before an evaluator reports",
        preemption: "State law; amends SB 53 in place",
      },
    },
  ],
  related: [
    {
      slug: "sanders-casar-asi-ban",
      note: "Not built on the skeleton and opposed to its premise: instead of governing development through frameworks and reports, it stops all training above 10^25 operations until a new Department of AI exists, bans a list of precursor capabilities outright, and requires a charter and pre-deployment approval for every advanced model. The rules it requires before the pause can end — pre-development plans, lifecycle monitoring, audits, and pre-deployment approval — overlap with what the family's later members build.",
    },
    {
      slug: "msft-safety-plan",
      note: "Not built on the SB 53 skeleton — no required frameworks or release reports — but it asks for what the family's later members provide: mandatory government evaluation before release at the true frontier, authority to halt and delay a dangerous model, and mandatory reporting of critical incidents. It adds know-your-customer duties on cloud providers, which no member has.",
    },
    {
      slug: "anthropic-aaif",
      note: "The June framework Anthropic's draft bill translates. Same information layer, but it covers only developers that pass both the compute and money tests, offers an agency power to bar further deployments for procedural failures, and makes preemption conditional on a federal regime that meets or exceeds its strongest measures, a bar the bill does not clear.",
    },
    {
      slug: "cantwell",
      note: "Same components — federal standards, independent audits, incident reporting — but the audit is a gate: no release until it confirms the standards are met. The framework is silent on preemption, though Cantwell has opposed it in the Senate draft.",
    },
    {
      slug: "ari-blueprint",
      note: "Keeps the skeleton but makes the government the checker: regulator-set adequacy standards that can only rise, government examination from the outset with private verifiers phased in only once a market exists, and a 72-hour emergency halt. Treats federal law as a floor, not a ceiling, and sunsets after nine years.",
    },
    {
      slug: "ca-newsom-eo",
      note: "The order that commissioned California's plan: it asked for recommendations on four proposals — certified verifiers embedded in labs, independent verification of SB 53 filings, a verified kill switch, and loss-of-control incident reporting. The plan delivered the last three and left on-site presence to the verifiers' discretion.",
    },
    {
      slug: "ca-sb27",
      note: "Adds to SB 53 rather than restating it, and introduced the same day as AB 1. Instead of frameworks and evaluators, it gives the largest developers (above $1B in frontier R&D spending) monthly public reports on how their compute is split and how much of it their models run on their own, and a statutory cap on the share spent on capabilities research, which Cal OES can adjust every quarter. Verification by a licensed IVO starts in 2028.",
    },
    {
      slug: "rsi-safety-act",
      note: "Only the automated AI R&D reporting layer, lifted from the same template as SAFE's Title V and ARI's blueprint, at a lower 10^25 compute line, with Commerce auditing the records but no framework, evaluation, or power to act.",
    },
    {
      slug: "kelly-safety-package",
      note: "Not built on the skeleton — no frameworks or release reports — but it takes the SAFE AI Act's supervisory core into a Senate bill: a dedicated federal examination team on site at every developer above 10^26 operations, outside evaluators the lab cannot choose, paid from a fee-funded pool, and a halt on training or internal use that lapses in 72 hours unless confirmed. It sits in the Bureau of Industry and Security rather than CAISI, and a companion bill has NIST and DOE build the capability-based hazard standard examiners would test against.",
    },
    {
      slug: "banks-kim-visibility",
      note: "Not built on the skeleton — no frameworks, release reports, or public transparency — but it takes the oversight the later members put on top of it: confidential information to Commerce, a 72-hour acute-risk notice, government examiners with continuing access, and a temporary order that can stop training or internal use. Everything is scoped to a closed list of national-security risks, and nothing touches the states.",
    },
    {
      slug: "va-spanberger-agenda",
      note: "An agenda without bill text. It asks for much of the skeleton — safety controls, transparency, serious-incident reports, and independent evaluation — and adds an emergency brake no member has: instead of ordering the developer to stop, the governor could restrict the compute a dangerous model runs on.",
    },
    {
      slug: "nj-sherrill-framework",
      note: "Principles without bill text, aimed at what the later members add rather than at the skeleton: testing before release by regulators and outside evaluators funded by developer fees, emergency shutdown authority, and power to slow development. It adds liability for catastrophic harm, and does not mention safety frameworks or release reports.",
    },
    {
      slug: "governors-joint-framework",
      note: "New Jersey's principles restated by five governors: immediate disclosure of imminent dangers, shutdown orders, liability, human control over automated development, and independent testing at developers' expense. It binds no one, but it commits the five to a common blueprint.",
    },
    {
      slug: "lieu-kill-switch",
      note: "Only the emergency brake, without the framework-and-report skeleton, and placed on whoever operates the model rather than whoever trained it.",
    },
    {
      slug: "warner-s5576",
      note: "A different route to verification: instead of third-party evaluators, a federal board gets the model and its weights 45 days before release and sets binding standards — but cannot block a release.",
    },
  ],
  observations: [
    "The skeleton has held. Every member requires a framework, release reports, and incident reporting, and the disagreements are about what sits on top of it.",
    "Verification moved from absent to standard. The 2025 state laws relied on developers' own descriptions; every member from mid-2026 has someone outside the developer reviewing its claims, though the reviewers range from the developer's own testers reporting to Commerce to licensed verifiers with a substantive adequacy standard.",
    "The emergency brake arrived in mid-2026 and is placed differently in each version: with a cabinet secretary in the FRONTIER Act, with a federal judge in the Senate draft and Anthropic's text, with the Commerce Secretary in the SAFE AI Act, on CAISI's recommendation and lapsing after 72 hours unless a court extends it, alongside CAISI's own power to halt a model whose mitigations it finds inadequate, and, in California's plan, with the state itself, effective immediately and in force during review, a power AB 1 would give Cal OES. Anthropic's version puts the burden of proof on the government, requires the least restrictive measure, and directs the court to weigh the harm an order would cause but not the harm of declining to act.",
    "Broader coverage does not mean a stricter bill. The industry-drafted Anthropic bill reaches further down (10^25 operations, a single revenue-or-spending test) than the FRONTIER Act (10^26, revenue-and-spending tiers), but the developers it adds owe only disclosure and incident reports, and its evaluators have less authority over anyone.",
    "Federal preemption is aimed at the states where the design began. Every federal member through October displaces state transparency, auditing, and incident-reporting rules — the subjects of SB 53, RAISE, and SB 315 — while preserving child safety, deployment rules, and general state law. They differ on duration: a three-year sunset in GAAIA, permanent in FRONTIER as introduced.",
    "The newest members turn the checker into the government. California's plan and the SAFE AI Act, both released in November 2026, move past developer-retained verifiers: the state sets the standard and licenses verifiers with full access in California, and in SAFE a resident CAISI team examines every developer, with any private verifiers assigned, rotated, and paid from a pool rather than by the lab, and CAISI alone making the call. Both also return to a floor rather than preemption, reversing the trade the earlier federal members made — and the same week the FRONTIER Act's own 2.0 draft did the same, adding a second, government-assigned verifier and a fee-funded pool that pays every licensed one, onsite verifier teams, a 10^25 threshold, and a ten-year sunset; its December text adds penalties of up to 3% of global revenue and court authorization for any emergency order past 45 days. California's AB 1, introduced in December, wrote the plan into bill text and went past it on verification: the state assigns each large developer's evaluator and rotates it every three years, and no model ships until the evaluator reports, though the developer still pays it.",
  ],
};
