import type { ProposalSlug } from "@/lib/types";

/**
 * How far a proposal goes on one question about recursive self-improvement.
 * "partial" means the proposal reaches the question only indirectly, only as
 * an option, or without a mechanism.
 */
export type RsiLevel = "yes" | "partial" | "no";

export interface RsiCell {
  level: RsiLevel;
  text: string;
}

export interface RsiRow {
  slug: ProposalSlug;
  /** Overrides the proposal's short name, e.g. for a later revision. */
  label?: string;
  status: string;
  measure: RsiCell;
  check: RsiCell;
  stop: RsiCell;
  cap: RsiCell;
}

export const rsiColumns: { key: "measure" | "check" | "stop" | "cap"; label: string; hint: string }[] = [
  {
    key: "measure",
    label: "Measure it",
    hint: "Does the developer have to measure and report how much of its research AI is doing?",
  },
  {
    key: "check",
    label: "Check the numbers",
    hint: "Does anyone outside the developer verify what it reports?",
  },
  {
    key: "stop",
    label: "Stop it in an emergency",
    hint: "Can anyone outside the developer halt development or internal use when risk is imminent?",
  },
  {
    key: "cap",
    label: "Limit it in advance",
    hint: "Can anyone set a cap or bound on automated AI research before an emergency?",
  },
];

/** Ordered from the most to the least that a proposal would do about RSI. */
export const rsiRows: RsiRow[] = [
  {
    slug: "sanders-casar-asi-ban",
    status: "Introduced Senate and House bills, Sept 23–24, 2026",
    measure: {
      level: "partial",
      text: "The department monitors every advanced system from pre-training on for precursor characteristics, including the capacity to automate or greatly accelerate AI R&D; no quantitative measures",
    },
    check: {
      level: "yes",
      text: "Department evaluations at every stage of training and after deployment, with full access as a condition of the charter",
    },
    stop: {
      level: "yes",
      text: "A mandatory pause on all training above 10^25 operations from enactment; systems with precursor characteristics are paused, cut off from the internet, and destroyed within 30 days unless verified clean",
    },
    cap: {
      level: "yes",
      text: "An outright ban: automating or greatly accelerating AI research and self-modification are prohibited precursor characteristics, and the pause expressly covers recursive self-improvement",
    },
  },
  {
    slug: "ca-govops-plan",
    status: "State recommendations to the legislature, Nov 18, 2026",
    measure: {
      level: "yes",
      text: "Developers report key metrics on automating AI R&D, including the share of compute devoted to it",
    },
    check: {
      level: "yes",
      text: "Verifying those metrics is the first job of the state-licensed verifiers",
    },
    stop: {
      level: "yes",
      text: "Immediate state shutdown on credible reason to believe a catastrophic or major loss-of-control threat is imminent, if the developer refuses to contain it",
    },
    cap: {
      level: "yes",
      text: "State authority to cap the development and use of RSI if it judges automation above a certain level may cause catastrophic risk",
    },
  },
  {
    slug: "ca-sb27",
    status: "California bill, Dec 7, 2026",
    measure: {
      level: "yes",
      text: "Monthly public reports splitting all compute among serving customers, safety, capabilities R&D, and other uses, with the share run by models without human direction, an anonymous staff survey on AI uplift, and the capabilities of the most capable model, released or not",
    },
    check: {
      level: "yes",
      text: "An SB 813 independent verification organization must verify each report from October 2028; embedded evaluators only as a statement of intent",
    },
    stop: {
      level: "partial",
      text: "No emergency order; Cal OES can adopt emergency regulations limiting R&D compute or the use of models in AI research, and the Attorney General can seek injunctions",
    },
    cap: {
      level: "yes",
      text: "A statutory cap on the share of compute spent on capabilities R&D from April 2027 (percentage blank), a waiting period before a new model can be used in R&D, and quarterly Cal OES power to limit the rate of capability growth or the use of models in AI research",
    },
  },
  {
    slug: "ca-ab1",
    status: "California bill, Dec 7, 2026",
    measure: {
      level: "partial",
      text: "No automation metrics; recursive self-improvement outside an evaluation is a 24-hour reportable incident, every model action is logged, and a new state Preparedness Center must track the automation of AI R&D",
    },
    check: {
      level: "yes",
      text: "State-assigned embedded evaluators test for dangerous capabilities, which include recursive self-improvement, before each use or release and every 90 days, and can direct the developer's own evaluations",
    },
    stop: {
      level: "yes",
      text: "Cal OES emergency orders to cease research, development, use, or release to prevent or halt a critical safety incident; developers must suspend a model themselves once catastrophic risk is not negligible",
    },
    cap: {
      level: "yes",
      text: "Recursive self-improvement outside an evaluation is itself a catastrophic risk that must be negligible before a model is used or released, and every model must stay under active and continuous human oversight, including when developing other models; no numerical bound",
    },
  },
  {
    slug: "safe-ai-act",
    status: "House discussion draft, Dec 2, 2026",
    measure: {
      level: "yes",
      text: "Quarterly filings on the share of compute in autonomous research, a developer assessment of whether automation could produce self-reinforcing capability growth within 12 months, 4-business-day material-shift filings, and 30 days' notice before a system's first fully autonomous research cycle",
    },
    check: {
      level: "yes",
      text: "A resident CAISI team writes its own quarterly assessment to compare with each filing; sabotage that hits a frontier training run or pre-deployment evaluation is a 1-hour reportable incident",
    },
    stop: {
      level: "yes",
      text: "CAISI adequacy halts of up to 90 days, and Commerce emergency orders that lapse after 72 hours unless a court extends them",
    },
    cap: {
      level: "partial",
      text: "CAISI may set binding bounds on the rate of capability growth or on development inputs, enforceable as halting conditions, by rule and on measured trends rather than forecasts alone",
    },
  },
  {
    slug: "frontier-act",
    label: "FRONTIER Act 2.0",
    status: "House discussion draft text, Dec 16, 2026",
    measure: {
      level: "yes",
      text: "Large developers report quarterly on AI R&D capabilities and internal use, with a 72-hour rapid report on a substantial increase in that risk",
    },
    check: {
      level: "yes",
      text: "Very large developers retain a licensed verifier for automated R&D risk, with a second assigned by Commerce once capacity exists, all paid from a fee-funded pool; building that capacity gets priority",
    },
    stop: {
      level: "yes",
      text: "Commerce emergency orders on an imminent substantial risk to national security or public safety, reaching development and internal use; orders past 45 days need a court's approval, and corrective orders can require specific fixes",
    },
    cap: { level: "no", text: "None" },
  },
  {
    slug: "ari-blueprint",
    status: "Advocacy blueprint, Aug 6, 2026",
    measure: {
      level: "yes",
      text: "Quarterly confidential filings on auditable measures such as compute share and review-sampling rates, a meaningful-oversight test, and 4-business-day material-change filings",
    },
    check: {
      level: "yes",
      text: "Government examiners, with accredited verifiers phased in only once capacity exists",
    },
    stop: {
      level: "yes",
      text: "Residual emergency halt of development or internal deployment, lapsing after 72 hours unless a court extends it",
    },
    cap: {
      level: "no",
      text: "No cap; automated AI R&D is a statutory risk domain under regulator-set adequacy standards",
    },
  },
  {
    slug: "kelly-safety-package",
    label: "Kelly Examiner Act package",
    status: "Senate bills, Dec 16, 2026",
    measure: {
      level: "partial",
      text: "Examiners assess development of a model or its successors without human supervision, and the hazard framework must evaluate capability for recursive self-improvement; no standing quantitative measures",
    },
    check: {
      level: "yes",
      text: "A resident federal examination team with access to models, weights, and compute for its own tests, plus an annual full-scope on-site examination",
    },
    stop: {
      level: "yes",
      text: "Examiners may halt a training run or internal deployment when automated AI R&D is outpacing the developer's ability to oversee it: 72 hours, 14 days if the Secretary confirms, then only by court order",
    },
    cap: { level: "no", text: "None" },
  },
  {
    slug: "banks-kim-visibility",
    status: "Senate bill, Dec 14, 2026",
    measure: {
      level: "partial",
      text: "AI-accelerated AI R&D is a covered risk, and a model modifying training code, data, or weights with limited human oversight is a statutory example of a 72-hour acute-risk event; no standing quantitative measures",
    },
    check: {
      level: "yes",
      text: "Commerce examinations of records, evaluations, and systems, with cleared examiners given continuing access on a finding of substantial or imminent risk",
    },
    stop: {
      level: "yes",
      text: "Temporary cease-and-desist orders reaching training and internal deployment, 30 days at a time and 120 days at most unless Commerce sues for an injunction",
    },
    cap: { level: "no", text: "None" },
  },
  {
    slug: "rsi-safety-act",
    status: "Introduced House bill, Nov 24, 2026",
    measure: {
      level: "yes",
      text: "Quarterly filings in four categories on autonomous compute shares, review-sampling rates, unreviewed actions, closed-loop research cycles, and oversight status; 4-business-day material-shift reports",
    },
    check: {
      level: "yes",
      text: "Commerce reviews every filing and audits the underlying records at least every two years, on site or by subpoena",
    },
    stop: { level: "no", text: "None" },
    cap: {
      level: "no",
      text: "None; Commerce recommends to Congress whether to impose 'limits, restrictions, or conditions'",
    },
  },
  {
    slug: "anthropic-aaif",
    status: "Industry framework, Jun 10, 2026",
    measure: {
      level: "partial",
      text: "Automated AI R&D that could amplify other risks is one of four enumerated risks; risk reports every six months, possibly more often if progress accelerates, covering riskier internal deployments",
    },
    check: {
      level: "yes",
      text: "An independent evaluator with unredacted reports and access to the most capable models",
    },
    stop: {
      level: "partial",
      text: "A menu of options, including a bar on further deployments, rather than a design",
    },
    cap: { level: "no", text: "None" },
  },
  {
    slug: "openai-blueprint",
    status: "Industry blueprint, Jun 2, 2026",
    measure: {
      level: "partial",
      text: "Mandatory severe-risk evaluations that include RSI, which it says may become the defining governance challenge of the decade",
    },
    check: {
      level: "partial",
      text: "Annual third-party audits; CAISI's pre-release evaluation is advisory",
    },
    stop: {
      level: "no",
      text: "None; CAISI cannot block a release",
    },
    cap: { level: "no", text: "None" },
  },
  {
    slug: "msft-safety-plan",
    status: "Industry plan, Dec 8, 2026",
    measure: { level: "no", text: "None" },
    check: {
      level: "partial",
      text: "Mandatory government evaluations before release at the true frontier, not specific to automated research",
    },
    stop: {
      level: "partial",
      text: "Legal authority to halt and delay a dangerous model's release, which does not reach automation inside the lab",
    },
    cap: {
      level: "yes",
      text: "Autonomous RSI with unlimited compute and without meaningful human oversight 'needs to be put off limits'; raises limits on compute at the absolute frontier",
    },
  },
  {
    slug: "cantwell",
    status: "Senate framework, Oct 7, 2026",
    measure: {
      level: "partial",
      text: "Unsafe recursive self-improvement is a reportable incident",
    },
    check: {
      level: "yes",
      text: "Continuous government and independent stress-testing, including whether systems halt self-modification that bypasses safety controls or human oversight",
    },
    stop: {
      level: "partial",
      text: "A pre-release audit gate, which does not reach automation inside the lab",
    },
    cap: { level: "no", text: "None" },
  },
  {
    slug: "nj-sherrill-framework",
    status: "Governor's framework, Dec 17, 2026",
    measure: {
      level: "partial",
      text: "Government visibility into companies' work on RSI; no measures or reports specified",
    },
    check: {
      level: "partial",
      text: "Fee-funded regulators and evaluators with full, continuous, employee-level access to models, not specific to automated research",
    },
    stop: {
      level: "partial",
      text: "Authority to order rogue systems shut down in an emergency and to stop dangerous deployments; reach over internal use not stated",
    },
    cap: {
      level: "partial",
      text: "Authority to slow down development, with no trigger or method",
    },
  },
  {
    slug: "governors-joint-framework",
    status: "Five-governor op-ed, Dec 30, 2026",
    measure: {
      level: "partial",
      text: "Oversight of companies' attempts to automate development; no measures specified",
    },
    check: {
      level: "partial",
      text: "Independent testing of every new model before and after release, not specific to automated research",
    },
    stop: {
      level: "partial",
      text: "Government orders to shut down rogue systems threatening lives; reach over internal use not stated",
    },
    cap: {
      level: "partial",
      text: "Authority to stop companies from cutting humans out of the development process, with no mechanism",
    },
  },
  {
    slug: "va-spanberger-agenda",
    status: "Governor's agenda, Dec 10, 2026",
    measure: { level: "no", text: "None stated" },
    check: {
      level: "partial",
      text: "Developers would submit to independent evaluation, not specific to automated research",
    },
    stop: {
      level: "partial",
      text: "The governor could restrict compute to dangerous models in a declared emergency; reach over training or internal use not stated",
    },
    cap: {
      level: "partial",
      text: "Would regulate the use of RSI to develop new models; no detail",
    },
  },
  {
    slug: "cht-roadmap",
    status: "Advocacy roadmap, Apr 2, 2026",
    measure: { level: "no", text: "None" },
    check: {
      level: "partial",
      text: "Technical verification of international limits",
    },
    stop: { level: "no", text: "None" },
    cap: {
      level: "partial",
      text: "RSI should be significantly limited and closely monitored internationally, with no enforcement mechanism",
    },
  },
];

export const rsiFootnote =
  "California's SB 53, New York's RAISE Act, Illinois SB 315, and the FRONTIER Act as introduced require reports on catastrophic risk from internal use, including a model circumventing oversight, which reaches automated research only indirectly. The Senate draft, Anthropic's draft bill, and the White House's actions say nothing specific about it.";

export const rsiObservations: string[] = [
  "Measurement is the common core. Six proposals since August — ARI's blueprint, FRONTIER 2.0, California's plan, the SAFE AI Act, the RSI Safety Act, and California's SB 27 — require developers to measure how much of their research AI is doing, and three of them — ARI's blueprint, SAFE, and the RSI Safety Act — use the same template: four categories of research, the share of compute spent on autonomous work, how much of it humans actually review, a test of meaningful human oversight, quarterly filings, and a four-business-day clock for material shifts.",
  "The numbers stay private. Each of those three keeps the filings confidential and publishes only the safety-and-oversight category, so the public would learn how much AI is doing safety work but not how much it is doing capabilities research. California's SB 27 breaks the pattern: its monthly reports would publish the share of compute spent on capabilities research and how much of it models run without human direction, redacted only where justified.",
  "Limits are rare, and only two bills write one into law. Sanders and Casar's bill is the only federal text that prohibits the automation itself: a system able to automate or greatly accelerate AI research, or to modify its own functions, may not be built or held, and the pause it imposes expressly covers recursive self-improvement. California's SB 27 caps it instead of banning it: from April 2027 the largest developers could spend no more than a set share of their compute on capabilities research (the percentage is blank in the introduced text), and Cal OES could adjust the cap every quarter or replace it with limits on the rate of capability growth or on the use of models in AI research. California's plan recommends a state power to cap RSI, and AB 1, the bill that followed it, makes recursive self-improvement outside an evaluation a catastrophic risk that developers must keep negligible before using or releasing a model; and Microsoft's December plan says autonomous RSI without meaningful human oversight should be off limits. SAFE writes bounds into bill text, but as a tool CAISI may use by rule, on measured trends rather than forecasts. The RSI Safety Act asks Commerce to tell Congress whether limits are needed. In December the governors joined in without details: Virginia's agenda would regulate the use of RSI, New Jersey's framework wants authority to slow development, and the five governors jointly want authority to stop companies from cutting humans out of it.",
  "Emergency powers reach the lab, not just the market. Every proposal with a real stop — California's plan and AB 1, SAFE, FRONTIER 2.0, ARI, Kelly's Examiner Act, and the Banks–Kim bill — can halt development or internal use, not only public release, which is where automated research happens. The governors' December proposals call for emergency powers too, but do not say whether they would reach a model used only inside the lab.",
  "The industry documents name the risk but stop short of the machinery. OpenAI says RSI may become the defining governance challenge of the decade and Anthropic lists automated R&D among its four enumerated risks, but neither proposes standing quantitative measures or any way to limit it. Microsoft goes furthest, calling for autonomous RSI to be put off limits, but proposes no way to measure how close a lab is to it.",
];
