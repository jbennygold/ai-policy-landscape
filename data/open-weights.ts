import type { ProposalSlug } from "@/lib/types";

/** How a proposal treats the publication of model weights, from prohibiting it to shielding it. */
export type OpenWeightStance =
  | "ban"
  | "review"
  | "emergency"
  | "same-rules"
  | "shielded"
  | "distribution"
  | "liability";

export interface OpenWeightRow {
  slug: ProposalSlug;
  /** Overrides the proposal's short name, e.g. for a later revision. */
  label?: string;
  status: string;
  stance: OpenWeightStance;
  /** Whether fine-tuning, distilling, or otherwise modifying someone else's model brings a company into the regime. */
  modifiers: string;
  /** What, if anything, stands between a covered developer and publishing its weights. */
  release: string;
  /** What reaches a model once its weights are out. */
  afterRelease: string;
}

export const openWeightStances: { key: OpenWeightStance; label: string; description: string }[] = [
  {
    key: "ban",
    label: "Bans capable open releases",
    description:
      "Publishing the weights of a capable model is prohibited outright, along with possessing or modifying one.",
  },
  {
    key: "review",
    label: "Reviews the release decision",
    description:
      "A covered developer must wait, pass an audit, or meet a risk standard before publishing weights, with open releases singled out or caught by the definition of release.",
  },
  {
    key: "emergency",
    label: "Can stop a release in an emergency",
    description:
      "Publishing weights counts as deployment, so an emergency order could stop it beforehand, but there is no routine review of the decision.",
  },
  {
    key: "same-rules",
    label: "Same disclosure, open or closed",
    description:
      "Transparency reports and incident reporting apply when weights are published as when a model is served, and nothing addresses the release itself.",
  },
  {
    key: "shielded",
    label: "Exempts or shields open weights",
    description:
      "Open-weight models are left outside the checks, or the government is barred from regulating them.",
  },
  {
    key: "distribution",
    label: "Controls distribution, not release",
    description:
      "Publication is allowed; the rule attaches at the point of download.",
  },
  {
    key: "liability",
    label: "Liability, tax, or penalties on modifiers",
    description:
      "No rule on release; those who modify open models are reached through liability, taxation, or criminal penalties.",
  },
];

export const openWeightColumns: { key: "modifiers" | "release" | "afterRelease"; label: string }[] = [
  { key: "modifiers", label: "Fine-tuners and modifiers" },
  { key: "release", label: "Publishing the weights" },
  { key: "afterRelease", label: "After the weights are out" },
];

export const openWeightRows: OpenWeightRow[] = [
  // Ban
  {
    slug: "sanders-casar-asi-ban",
    status: "Senate and House bills, Sept 23–24, 2026",
    stance: "ban",
    modifiers:
      "Fine-tuning or modifying any system trained above 10^25 operations is barred during the pause, so companies customizing open models stop too",
    release:
      "Bans releasing anything that 'may be foreseeably modified' into a system with prohibited precursor capabilities, and every advanced system needs pre-deployment approval",
    afterRelease:
      "Possession of systems with precursor capabilities is banned, which could reach researchers, hosts, and downstream users; such systems are to be disabled and destroyed unless verified clean",
  },
  // Review the release decision
  {
    slug: "ca-ab1",
    status: "California bill, Dec 7, 2026",
    stance: "review",
    modifiers:
      "Fine-tuning counts toward the 10^25 line, but developers spending under $10M a year on frontier R&D are excluded",
    release:
      "Publishing weights is a 'release': a large developer must wait for its embedded evaluator's report, and every frontier developer must first make catastrophic risk 'negligible', a bar that removable safeguards may put out of reach for a model with dangerous capabilities",
    afterRelease:
      "Containment and suspension duties reach only models under the developer's control",
  },
  {
    slug: "safe-ai-act",
    status: "House discussion draft, Dec 2, 2026",
    stance: "review",
    modifiers:
      "Anyone spending $10M to fine-tune, distill, or merge a frontier model is covered, though CAISI may lighten their examinations",
    release:
      "Frameworks must set open-weight release thresholds; a pre-deployment waiting period with CAISI evaluation access, extendable a second time only for irreversible open-weight releases; no approval required",
    afterRelease: "Nothing specific to published weights",
  },
  {
    slug: "cantwell",
    status: "Senate framework, Oct 7, 2026",
    stance: "review",
    modifiers: "Not specified",
    release:
      "A pre-release audit gate for frontier systems, and specialized NIST standards for open-source models, the only proposal to treat them as their own category",
    afterRelease: "Not specified",
  },
  // Emergency power
  {
    slug: "frontier-act",
    label: "FRONTIER Act 2.0",
    status: "House discussion draft, Dec 16, 2026",
    stance: "emergency",
    modifiers: "Fine-tuning and other modification count toward the 10^25 line",
    release:
      "Making a model available for copying or modification is 'deployment', so an emergency order on a finding of imminent risk could stop a publication before it happens",
    afterRelease:
      "Orders reach models made by fine-tuning, quantizing, pruning, or merging the named model, and later models trained substantially on its outputs or weights, but bind only the developer, its affiliates, and those acting in concert with notice of the order",
  },
  {
    slug: "kelly-safety-package",
    label: "Kelly Examiner Act",
    status: "Senate bill, Dec 16, 2026",
    stance: "emergency",
    modifiers:
      "Anyone who substantially modifies a model above 10^26 operations is covered, with no spending test or open-weight exemption, so fine-tuning open weights can bring a full examination program",
    release:
      "Examiners cannot delay a release; only the Secretary, on substantial evidence of present or imminent severe harm, can halt public deployment",
    afterRelease: "Not addressed",
  },
  {
    slug: "ca-govops-plan",
    status: "California recommendations, Nov 18, 2026",
    stance: "emergency",
    modifiers: "Coverage extended to distilled models",
    release:
      "Open-weight frontier models get the same evaluation, verification, and auditing as closed ones; removable guardrails should not by themselves block a release, and verifiers should weigh an open release against models already available",
    afterRelease:
      "Shutdown and containment duties apply only to deployments the developer controls: an open developer 'cannot deliver an emergency shutdown for a model that others host and deploy'",
  },
  // Same rules
  {
    slug: "ca-sb53",
    status: "California law, in force since Jan 1, 2026",
    stance: "same-rules",
    modifiers: "Compute from fine-tuning and other modification counts toward the 10^26 line",
    release:
      "Making a model available for copying or modification is deployment, so a transparency report is due when weights are published; nothing more",
    afterRelease:
      "Incident reporting continues, though the developer cannot see what happens to downloaded copies",
  },
  {
    slug: "anthropic-draft",
    status: "Industry-drafted bill, Oct 16, 2026",
    stance: "same-rules",
    modifiers:
      "A 10^25 line that counts a preceding model's compute, so fine-tuning a large open model arguably makes the fine-tuner a frontier developer",
    release: "A transparency report at deployment; no review of the release decision",
    afterRelease:
      "Incident reports owed on models a developer may be unable to monitor once released",
  },
  {
    slug: "ca-sb27",
    status: "California bill, Dec 7, 2026",
    stance: "same-rules",
    modifiers:
      "Lowers the line to 10^25, but its reports and cap reach only developers spending over $1B on frontier R&D",
    release:
      "Nothing specific; a lab that publishes weights still files monthly compute reports and stays under the R&D compute cap",
    afterRelease: "Not addressed",
  },
  {
    slug: "cn-ai-law",
    status: "Chinese draft law, first reading Dec 28, 2026",
    stance: "same-rules",
    modifiers:
      "A developer is anyone whose design, training, evaluation, or tuning substantially shapes a system's functions or performance, so fine-tuners can become developers",
    release:
      "No rule on publishing weights; the general duties, including the extreme-risk measures, apply to open and closed developers alike",
    afterRelease:
      "Developers that release a model free under an open license and disclose its functions and safety risks are not liable in tort for others' use, except for intent or gross negligence",
  },
  // Shielded
  {
    slug: "banks-kim-visibility",
    status: "Senate bill, Dec 14, 2026",
    stance: "shielded",
    modifiers: "Not covered",
    release:
      "Bars Commerce from regulating the development, release, distribution, modification, or use of open-weight models; read literally, even a covered developer's publication of a dangerous model",
    afterRelease: "Not covered",
  },
  {
    slug: "msft-safety-plan",
    status: "Industry plan, Dec 8, 2026",
    stance: "shielded",
    modifiers: "Not covered",
    release:
      "Mandatory government evaluation applies only at the 'true frontier', sparing the open-weight ecosystem",
    afterRelease:
      "Deters misuse through know-your-customer checks at cloud providers instead, which self-hosted weights escape",
  },
  {
    slug: "lieu-kill-switch",
    status: "House bill H.R. 9917, Jul 23, 2026",
    stance: "shielded",
    modifiers: "Not addressed",
    release: "Not addressed",
    afterRelease:
      "A shutdown duty placed on operators, which the operator-and-revenue test largely exempts open models from and which cannot reach self-hosted copies",
  },
  // Distribution
  {
    slug: "trace-act",
    status: "House bill H.R. 11301, Dec 9, 2026",
    stance: "distribution",
    modifiers:
      "Covers models derived from a covered model by fine-tuning, distilling, merging, quantizing, or otherwise modifying its weights",
    release: "Does not restrict publication",
    afterRelease:
      "Platforms must verify and record the identity of anyone uploading or downloading a large model from a foreign entity of concern, or one marketed for offensive cyber or weapons use, and keep the records for investigators",
  },
  // Liability and tax
  {
    slug: "trahan-claim",
    status: "House bill H.R. 11312 and Senate bill S. 5886, Dec 9, 2026",
    stance: "liability",
    modifiers:
      "Whoever modifies the weights and substantially changes a capability or behavior is the liable developer, in place of the original one, for injuries arising from the change",
    release:
      "Does not restrict publication",
    afterRelease: "Liability follows harm, wherever the model runs",
  },
  {
    slug: "casar-ai-tax",
    status: "House bill H.R. 10044, Aug 6, 2026",
    stance: "liability",
    modifiers:
      "Anyone who modifies an open-weight model and earns revenue from it, or uses it to cut its own workforce, owes the excise tax",
    release: "Not addressed",
    afterRelease: "Not applicable",
  },
  {
    slug: "va-spanberger-agenda",
    status: "Governor's agenda, Dec 10, 2026",
    stance: "liability",
    modifiers:
      "Criminal penalties for anyone who strips an open-weight model of its safeguards to further a criminal or terrorist plot; ordinary modification is not mentioned",
    release: "Not addressed",
    afterRelease:
      "The governor could restrict compute to dangerous models in a declared emergency; whether that would reach copies others host is not stated",
  },
];

export const openWeightObservations: string[] = [
  "Coverage of modifiers depends on one drafting choice: whether the compute in a model's lineage counts toward the threshold. Most frontier bills count it, so fine-tuning a large open model can make the fine-tuner a covered developer. What protects small modifiers is a spending floor, $10M in SAFE and AB 1, and Kelly's Examiner Act has none.",
  "The release decision is where the proposals really differ. Sanders–Casar would end capable open releases; AB 1, SAFE, and Cantwell would put a review, a waiting period, or an audit in front of them; Banks–Kim forbids regulating them at all. FRONTIER 2.0 and Kelly leave routine releases alone but give the executive an emergency power that could stop one before it happens.",
  "No emergency power can recall published weights, and Virginia's proposal to restrict compute could at most deny them hardware inside the state. California's plan says so directly, AB 1 limits its containment duties to models a developer controls, and FRONTIER 2.0, the most ambitious attempt, reaches derivatives on paper but binds only the developer and those acting in concert with it. Whatever control a bill has over open weights, it has before publication, not after.",
  "The newest California texts disagree with the report that preceded them. The GovOps plan said removable guardrails should not by themselves block an open release; AB 1's negligible-risk standard, applied to a model whose safeguards can be fine-tuned away, may do exactly that for any model with dangerous capabilities.",
  "The alternatives to regulating release attach elsewhere: identity checks at download in the TRACE Act, know-your-customer rules for cloud providers in Microsoft's plan, liability or tax on the companies that modify open models in the CLAIM Act and Casar's tax, and criminal penalties for stripping safeguards to further a crime in Virginia's agenda. Each accepts that open weights will be published and tries to govern what happens next.",
];

export const openWeightGaps: { title: string; body: string }[] = [
  {
    title: "No test for when openness is safe",
    body: "California's plan asks verifiers to weigh an open release against models already available and to measure whether safeguards survive fine-tuning, but no bill writes that comparison into law. The proposals either treat open and closed releases alike or single open releases out without saying what would make one acceptable.",
  },
  {
    title: "No one responsible after release",
    body: "Once weights are published, responsibility shifts to whoever runs or modifies them, but only the liability proposals say so, and none of the safety regimes assigns incident reporting or shutdown duties to the hosts and fine-tuners who then control the model.",
  },
  {
    title: "Foreign open models",
    body: "The TRACE Act is the only proposal aimed at open models from abroad, and it records downloads rather than evaluating the models. The state and federal frontier bills reach developers in their jurisdiction and say nothing about capable open models published elsewhere and downloaded here.",
  },
];
