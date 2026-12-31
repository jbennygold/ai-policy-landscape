import type { ProposalSlug } from "@/lib/types";

/** Who does the checking of a frontier developer, from no one outside the lab to the government itself. */
export type CheckModel =
  | "self"
  | "developer-hired"
  | "assigned-private"
  | "gov-examiners"
  | "gov-testing";

/** Where the money for the checker comes from. */
export type FundingModel =
  | "none"
  | "developer"
  | "pool"
  | "fees-government"
  | "public"
  | "unspecified";

export interface VerificationRow {
  slug: ProposalSlug;
  /** Overrides the proposal's short name, e.g. for a later revision. */
  label?: string;
  /** A shorter name for the chart, where the label is too long. */
  chartLabel?: string;
  status: string;
  model: CheckModel;
  funding: FundingModel;
  who: string;
  chooses: string;
  pays: string;
  access: string;
  standard: string;
  findings: string;
  publicSees: string;
  /** x: who chooses the checker (0 = the developer, 100 = the government); y: who does the checking (0 = the developer itself, 50 = a private third party, 100 = government staff). */
  chart: { x: number; y: number };
}

export const checkModels: { key: CheckModel; label: string; description: string }[] = [
  {
    key: "self",
    label: "Self-assessment",
    description:
      "The developer tests itself against a framework it writes, and publishes or reports the results. No one outside the company checks the work.",
  },
  {
    key: "developer-hired",
    label: "Lab-hired auditors",
    description:
      "A private auditor or verifier checks the developer, sometimes licensed by the government, but the developer chooses it and pays it.",
  },
  {
    key: "assigned-private",
    label: "Government-assigned private verifiers",
    description:
      "Private verifiers still do the work, but the government assigns at least one. Federal designs pay them from a pool of industry fees; California's AB 1 has the developer pay its assigned evaluator directly.",
  },
  {
    key: "gov-examiners",
    label: "Government examiners",
    description:
      "Federal staff examine the developer continuously or as needed, on the model of bank supervision, sometimes with private evaluators working under them.",
  },
  {
    key: "gov-testing",
    label: "Government pre-release testing",
    description:
      "A government body gets the model itself before release and tests it, and in most designs can delay or block the release.",
  },
];

export const fundingModels: {
  key: FundingModel;
  label: string;
  color: string;
  description: string;
  precedent?: string;
}[] = [
  {
    key: "developer",
    label: "The developer pays its checker",
    color: "#c2410c",
    description:
      "The developer contracts with and pays the auditor or verifier that judges it. The usual safeguard is a ban on payment that depends on the findings, which California's SB 813 already imposes and Anthropic's draft repeats. California's AB 1 keeps the developer paying but takes away the choice: the state assigns the evaluator, rotates it after three years, and alone can remove it.",
    precedent:
      "Public companies hire and pay their own financial auditors; after Arthur Andersen collapsed with Enron, Congress created a board funded by fees on public companies to inspect the auditors, but left the companies paying them. Credit-rating agencies paid by the issuers they rate were widely blamed for inflated mortgage-securities ratings before 2008. Under the FAA's designation program, manufacturers' own employees perform certification work for the agency, a practice criticized after the Boeing 737 MAX crashes.",
  },
  {
    key: "pool",
    label: "Industry fees into a government pool",
    color: "#7c3aed",
    description:
      "Developers still pay, but into a government-administered fund that pays the verifiers, so no verifier's income depends on keeping a particular client. FRONTIER 2.0, the SAFE AI Act, and ARI's blueprint use it for private verifiers; Kelly's Examiner Act uses it for the outside evaluators on its government teams.",
    precedent:
      "After 2008 the Senate passed an amendment to have a government board assign credit-rating agencies to new structured-finance products instead of letting issuers pick them; it was replaced by an SEC study and never adopted. The AI proposals would be the first to put verifiers of a whole industry on this footing.",
  },
  {
    key: "fees-government",
    label: "Industry fees fund government examiners",
    color: "#047857",
    description:
      "Assessments on the regulated companies pay for the government's own examiners, so supervision does not depend on annual appropriations. Kelly's Examiner Act and Jayapal's charter authority are built this way, and New Jersey's framework would use fees for both its regulators and third-party evaluators.",
    precedent:
      "The Office of the Comptroller of the Currency is funded mainly by assessments on the banks it supervises and keeps examiners on site at the largest of them. The Nuclear Regulatory Commission stations resident inspectors at every operating reactor and by law recovers about 90 percent of its budget from licensee fees.",
  },
  {
    key: "public",
    label: "Taxpayer funding",
    color: "#1d4ed8",
    description:
      "The government pays its own examiners from appropriations. SAFE goes furthest, guaranteeing $200 million a year in mandatory funding exempt from sequestration; ARI assigns the cost to the government without naming a source.",
    precedent:
      "CAISI's voluntary pre-release testing of frontier models today runs on appropriated funds.",
  },
  {
    key: "unspecified",
    label: "Not specified",
    color: "#a8a29e",
    description:
      "The proposal creates a government checker but does not say how it is paid for, leaving it to future appropriations. This is the most common answer among the government-testing designs.",
  },
  {
    key: "none",
    label: "No outside checker",
    color: "#d6d3d1",
    description:
      "No one outside the developer checks its work, so there is nothing to fund beyond the developer's own compliance.",
  },
];

export const verificationColumns: {
  key: "who" | "chooses" | "pays" | "access" | "standard" | "findings" | "publicSees";
  label: string;
}[] = [
  { key: "who", label: "Who checks" },
  { key: "chooses", label: "Who chooses the checker" },
  { key: "pays", label: "Who pays" },
  { key: "access", label: "What they can see" },
  { key: "standard", label: "Judged against" },
  { key: "findings", label: "Power behind the findings" },
  { key: "publicSees", label: "What the public sees" },
];

export const verificationRows: VerificationRow[] = [
  // Self-assessment
  {
    slug: "ca-sb53",
    chartLabel: "SB 53",
    status: "California law, signed Sep 29, 2025",
    model: "self",
    funding: "none",
    who: "The developer, against its own published framework",
    chooses: "No outside checker; frameworks describe any third-party assessment the developer chooses to use",
    pays: "The developer, for its own compliance",
    access: "None outside the company; summaries of catastrophic-risk assessments, including internal use, go to Cal OES",
    standard: "The developer's own framework, which it writes and may revise",
    findings: "Attorney General penalties of up to $1M per violation for misstatements or departing from the framework",
    publicSees: "Frameworks and transparency reports",
    chart: { x: 5, y: 4 },
  },
  {
    slug: "ny-raise",
    chartLabel: "NY RAISE",
    status: "New York law, amended Mar 27, 2026",
    model: "self",
    funding: "none",
    who: "The developer, reporting to a new office in the Department of Financial Services",
    chooses: "No outside checker",
    pays: "The developer, for its own compliance",
    access: "Quarterly summaries of internal-use risk assessments to the DFS office",
    standard: "The developer's own framework",
    findings: "Attorney General penalties of up to $1M, or $3M for repeat violations",
    publicSees: "Frameworks and transparency reports",
    chart: { x: 12, y: 10 },
  },
  {
    slug: "cn-ai-law",
    chartLabel: "China draft",
    status: "Chinese draft law, first reading Dec 28, 2026",
    model: "self",
    funding: "none",
    who: "The provider assesses its own safeguards before release; providers of critical AI also test before launch and report to the CAC or other regulators",
    chooses: "No outside checker",
    pays: "The provider, for its own compliance",
    access: "Regulators receive critical-AI test results and impact assessments, and may question staff, inspect on site, and run technical tests",
    standard: "The law's general duties and 'relevant national provisions' still to be written; no threshold defines critical AI",
    findings: "Orders to correct, fines up to ¥10M, suspension, or orders to shut down or destroy the AI",
    publicSees: "Product descriptions and labels on generated content; test results are not published",
    chart: { x: 18, y: 14 },
  },
  {
    slug: "thune-klobuchar",
    chartLabel: "Thune–Klobuchar",
    status: "Senate draft, Sept 2026 (unpublished)",
    model: "self",
    funding: "none",
    who: "The developer tests its own models; Klobuchar describes working 'with government experts to verify and test models'",
    chooses: "The developer",
    pays: "The developer",
    access: "Results presented to the Commerce Secretary",
    standard: "A legal duty of care to manage catastrophic risks",
    findings: "Commerce could go to court to stop a release, as reported; extent still being negotiated",
    publicSees: "Unknown; the text is unpublished",
    chart: { x: 22, y: 18 },
  },
  // Lab-hired auditors
  {
    slug: "wh-si-accord",
    chartLabel: "WH Accord",
    status: "Voluntary accord, Sept 29, 2026",
    model: "developer-hired",
    funding: "developer",
    who: "Independent external auditors or evaluators who verify the company's internal controls",
    chooses: "The audited company",
    pays: "The audited company",
    access: "Not specified",
    standard: "Shared standards the signatories write together",
    findings: "Go to the company's own board; no penalties and no government role",
    publicSees: "Nothing required",
    chart: { x: 4, y: 40 },
  },
  {
    slug: "il-sb315",
    chartLabel: "Illinois",
    status: "Illinois law, signed Jul 6, 2026; audits from 2028",
    model: "developer-hired",
    funding: "developer",
    who: "An independent third-party auditor, every year from 2028",
    chooses: "The developer",
    pays: "The developer; developers also pay the state a registration fee",
    access: "What an annual compliance audit requires",
    standard: "Compliance with the developer's own framework, not whether the framework is adequate",
    findings: "A published audit summary; the state cannot stop a model",
    publicSees: "An audit summary and redacted report within 30 days",
    chart: { x: 10, y: 52 },
  },
  {
    slug: "cantwell",
    chartLabel: "Cantwell",
    status: "Senate framework, Oct 7, 2026",
    model: "developer-hired",
    funding: "developer",
    who: "Private audit firms on the financial-statement model, plus government and independent stress-testing",
    chooses: "The developer, as companies choose their financial auditors",
    pays: "The developer",
    access: "Not specified; stress-testing in secure facilities",
    standard: "Measurable, risk-based federal standards set by NIST with DOE, DOD, and NSA",
    findings: "A release gate: no covered model ships until an audit confirms it meets the standards",
    publicSees: "Investor-style plain-language risk disclosure",
    chart: { x: 30, y: 62 },
  },
  {
    slug: "frontier-act",
    chartLabel: "FRONTIER Act",
    label: "FRONTIER Act (as introduced)",
    status: "House bill H.R. 9925, Jul 23, 2026",
    model: "developer-hired",
    funding: "developer",
    who: "A federally licensed IVO for very large developers; an annual independent compliance audit for large ones",
    chooses: "The developer, from licensed IVOs",
    pays: "The developer; registration fees go to Commerce",
    access: "Timely access to unredacted materials, records, personnel, and systems",
    standard: "Whether mitigation is adequate to ensure benefits outweigh catastrophic risk",
    findings: "A 14-day corrective-action cycle; IVOs refer imminent risks within 72 hours for a possible emergency order",
    publicSees: "Redacted IVO reports and audit summaries",
    chart: { x: 24, y: 44 },
  },
  {
    slug: "anthropic-draft",
    chartLabel: "Anthropic draft",
    status: "Industry-drafted bill, Oct 16, 2026",
    model: "developer-hired",
    funding: "developer",
    who: "A registered independent evaluator every 180 days, plus an accredited security audit",
    chooses: "The developer, from evaluators Commerce registers and rates",
    pays: "The developer, provided payment is not tied to results",
    access: "Comparable to the developer's own risk teams",
    standard: "None: evaluators assess, but no one judges whether mitigation is adequate",
    findings: "Advisory; imminent harms go to Commerce within 72 hours, which must act or publish a no-action finding within 30 days, and only a court can block a model",
    publicSees: "Evaluators publish their findings, even over the developer's objection",
    chart: { x: 16, y: 32 },
  },
  {
    slug: "ca-sb27",
    chartLabel: "CA SB 27",
    status: "California bill, Dec 7, 2026; verification from Oct 2028",
    model: "developer-hired",
    funding: "developer",
    who: "An independent verification organization licensed under SB 813 verifies each monthly frontier visibility report from October 2028; embedded evaluators promised only as an intent",
    chooses: "Not specified; under SB 813 the developer engages a licensed IVO",
    pays: "Not specified; IVOs under SB 813 are paid by the developers they verify",
    access: "Not specified beyond what verification requires; unredacted reports go to Cal OES",
    standard: "Whether each report accurately describes compute use, autonomous activity, capabilities, and the staff survey",
    findings: "An unverified report is not compliant; Attorney General injunctions and penalties; Cal OES can tighten the R&D compute cap by regulation",
    publicSees: "Monthly reports naming the verifier and what it checked, redacted where justified",
    chart: { x: 36, y: 40 },
  },
  {
    slug: "ca-govops-plan",
    chartLabel: "California plan",
    status: "California recommendations, Nov 18, 2026",
    model: "developer-hired",
    funding: "developer",
    who: "IVOs licensed and revocable by the state under SB 813, overseeing each large developer continuously",
    chooses: "The developer, from state-licensed IVOs; rotation and state assignment left for the legislature to consider",
    pays: "The developer, directly, with payment barred from depending on findings; a surcharge on the fees would fund CalCompute",
    access: "Full access to personnel and information, on site if the IVO requires it; unredacted assessments shared with the state",
    standard: "Baseline safety, security, and transparency standards the state sets, which IVOs translate into tests",
    findings: "If an IVO cannot attest to compliance, the state may order corrective action, reviewable in court before it takes effect",
    publicSees: "Not specified; assessments go to the state",
    chart: { x: 40, y: 55 },
  },
  // Government-assigned private verifiers
  {
    slug: "frontier-act",
    chartLabel: "FRONTIER 2.0",
    label: "FRONTIER Act 2.0",
    status: "House discussion draft, Dec 16, 2026",
    model: "assigned-private",
    funding: "pool",
    who: "A licensed IVO for each risk category at very large developers, with a resident team on site; an annual independent framework audit for large ones",
    chooses: "An interim assessor chosen by the developer; once licensed capacity exists, one IVO chosen by the developer and a second assigned by Commerce, which designates the lead",
    pays: "A fund financed by fees on very large developers pays every licensed IVO; no other compensation from the developer",
    access: "A Commerce-approved plan covering unredacted materials, weights, internal-use models, and staff",
    standard: "Mitigation adequate to ensure no catastrophic risk, with a margin of safety for uncertainty",
    findings: "IVOs recommend corrective actions and Commerce can order them; IVOs refer imminent risks within 72 hours for emergency orders",
    publicSees: "Redacted framework audits and every corrective order",
    chart: { x: 64, y: 50 },
  },
  {
    slug: "ca-ab1",
    chartLabel: "CA AB 1",
    status: "California bill, Dec 7, 2026",
    model: "assigned-private",
    funding: "developer",
    who: "One or more embedded evaluators at each large developer, evaluating every model before use or release and assessing catastrophic risk every 90 days; from Dec 2027, firms on the state's AI auditor registry",
    chooses: "Cal OES, with GovOps; the developer may object only that an evaluator is unqualified, only the state can remove one, and no evaluator stays more than three years",
    pays: "The developer, directly, at a reasonable market rate",
    access: "Information, staff, compute, facilities, and models, with evaluations run at the evaluator's direction; anything the developer's own risk staff can see is presumed necessary; a published on-site access agreement",
    standard: "Statutory: catastrophic risk, redefined to include a single death, must be negligible before use or release; compliance with the Act",
    findings: "No use or release until the evaluator reports, but no approval needed; Cal OES can order corrective action by regulation and issue emergency orders, including halting development",
    publicSees: "Signed evaluator reports with methods and conflicts disclosed, published after a comment window; developers publish redacted copies of what they send the state",
    chart: { x: 82, y: 54 },
  },
  // Government examiners
  {
    slug: "ari-blueprint",
    chartLabel: "ARI",
    status: "Advocacy blueprint, Aug 6, 2026",
    model: "gov-examiners",
    funding: "public",
    who: "Federal evaluation teams test models and a standing team examines practices; accredited IVOs phased in later, domain by domain",
    chooses: "The government; later a developer-chosen IVO, then a developer-chosen and a government-assigned one, with the government keeping a share of examinations",
    pays: "The government, with no funding source identified; IVO fees routed through a regulator-administered fund, with a cap on any IVO's revenue from one developer",
    access: "Standing supervision modeled on the Federal Reserve's oversight of the largest banks",
    standard: "Federal minimum adequacy standards set by the regulator alone and reviewed on a fixed cycle",
    findings: "The adequacy judgment is never delegated; a residual 72-hour emergency halt that a court must extend",
    publicSees: "Frameworks in a public catalog and system cards with evaluation results",
    chart: { x: 76, y: 80 },
  },
  {
    slug: "safe-ai-act",
    chartLabel: "SAFE",
    status: "House discussion draft, Dec 2, 2026",
    model: "gov-examiners",
    funding: "public",
    who: "A resident CAISI examination team at each developer, plus two full examinations per risk domain each year by CAISI or verifiers it assigns",
    chooses: "CAISI; verifiers are assigned, and rotated after 3 to 5 years",
    pays: "Examiners from $200M a year in mandatory federal funding; verifiers only from a Treasury fund financed by developer fees",
    access: "Weights, pre-mitigation and unsafeguarded models, internal deployments, compute, records, and staff under a CAISI access plan",
    standard: "Minimum safety requirements CAISI sets in four risk domains, which can be tightened but not weakened without a published finding",
    findings: "Verifiers only recommend; CAISI can halt a model for up to 90 days on an adequacy notice",
    publicSees: "Published frameworks; R&D-automation filings stay confidential except a safety summary",
    chart: { x: 86, y: 86 },
  },
  {
    slug: "kelly-safety-package",
    chartLabel: "Kelly",
    label: "Kelly Examiner Act",
    status: "Senate bills, Dec 16, 2026",
    model: "gov-examiners",
    funding: "fees-government",
    who: "A dedicated BIS examination team on site at every developer above 10^26 operations, plus an annual full-scope examination; accredited outside evaluators join the teams",
    chooses: "BIS; the developer cannot choose its evaluators",
    pays: "Assessments on covered developers, deposited in a Federal AI Examination Fund available without further appropriation",
    access: "Staff (including private interviews), facilities, records, systems, and models and weights including pre-safeguard versions, plus compute for examiners' own tests; weights may not leave the premises",
    standard: "National-security risks listed in statute; a companion bill has NIST and DOE build a capability-based hazard framework, not tied to the examinations",
    findings: "Remediation plans BIS verifies; examiners can halt a training run or internal deployment for 72 hours, 14 days with the Secretary's confirmation, and longer only by court order",
    publicSees: "Nothing; Congress gets aggregate annual reports",
    chart: { x: 97, y: 92 },
  },
  {
    slug: "banks-kim-visibility",
    chartLabel: "Banks–Kim",
    status: "Senate bill, Dec 14, 2026",
    model: "gov-examiners",
    funding: "unspecified",
    who: "Commerce examiners as needed; cleared staff and contractors with continuing access on a written finding of substantial or imminent risk",
    chooses: "Commerce",
    pays: "Not specified; no dedicated office or funding",
    access: "Records, personnel, facilities, systems, and evaluations; continuing access in renewable 180-day periods",
    standard: "A closed list of national-security risks; no evaluation standard",
    findings: "Temporary cease-and-desist orders, 30 days at a time and 120 days at most unless Commerce goes to court",
    publicSees: "Nothing; submissions are FOIA-exempt",
    chart: { x: 92, y: 66 },
  },
  {
    slug: "rsi-safety-act",
    chartLabel: "RSI Safety Act",
    status: "House bill, Nov 24, 2026",
    model: "gov-examiners",
    funding: "unspecified",
    who: "A new Commerce office reviews every R&D-automation filing and audits each developer's records at least every two years",
    chooses: "Commerce",
    pays: "No dedicated funding",
    access: "Records, on site or by subpoena",
    standard: "A statutory test of meaningful human oversight",
    findings: "Recommendations to Congress; no power to act",
    publicSees: "Summaries of safety and oversight work only",
    chart: { x: 74, y: 64 },
  },
  // Government pre-release testing
  {
    slug: "blackburn",
    chartLabel: "Blackburn",
    status: "Senate discussion draft, Mar 18, 2026",
    model: "gov-testing",
    funding: "unspecified",
    who: "A mandatory evaluation program at the Department of Energy",
    chooses: "DOE",
    pays: "Not specified",
    access: "Code, training data, and weights on request",
    standard: "A risk-based evaluation program",
    findings: "A deployment gate: developers above 10^26 operations may not deploy unless they participate, with fines of at least $1M a day",
    publicSees: "Not specified",
    chart: { x: 64, y: 92 },
  },
  {
    slug: "warner-s5576",
    chartLabel: "Warner",
    status: "Senate bill, Sept 29, 2026",
    model: "gov-testing",
    funding: "unspecified",
    who: "A permanent AI Safety Board in Commerce of cleared government and outside experts",
    chooses: "The Board",
    pays: "Not specified for the Board; NSA and national-lab test beds available to developers on a cost-recovery basis",
    access: "Each frontier model, including weights, configuration files, and runtimes, at least 45 days before release",
    standard: "Binding Board standards on evaluations, security, and secure test environments",
    findings: "No power to delay or block a release; standards enforceable at $250,000 a day",
    publicSees: "Not specified",
    chart: { x: 86, y: 74 },
  },
  {
    slug: "msft-safety-plan",
    chartLabel: "Microsoft",
    status: "Industry plan, Dec 8, 2026",
    model: "gov-testing",
    funding: "unspecified",
    who: "Government evaluators, alongside developers' internal controls and third-party evaluations",
    chooses: "The government",
    pays: "Not specified",
    access: "Not specified",
    standard: "Not specified; the 'true frontier' is left undefined",
    findings: "Legal authority to halt and delay a dangerous release and require more safety work",
    publicSees: "More public transparency for safety evaluations",
    chart: { x: 74, y: 99 },
  },
  {
    slug: "sanders-casar-asi-ban",
    chartLabel: "Sanders–Casar",
    status: "Senate and House bills, Sept 23–24, 2026",
    model: "gov-testing",
    funding: "unspecified",
    who: "A cabinet Department of AI that monitors advanced systems from pre-training through deployment",
    chooses: "The Department",
    pays: "Not specified",
    access: "Full access to systems, processes, staff, and infrastructure as a condition of the charter",
    standard: "A statutory list of prohibited precursor capabilities",
    findings: "Approval withheld if dangerous characteristics are present; systems with precursors paused and destroyed unless verified clean",
    publicSees: "Not specified",
    chart: { x: 92, y: 99 },
  },
  {
    slug: "jayapal-charter",
    chartLabel: "Jayapal",
    status: "Framework, Oct 1, 2026",
    model: "gov-testing",
    funding: "fees-government",
    who: "Government testing in isolated facilities, federal inspectors with immediate access, and surprise red-teaming by government and certified nonprofits",
    chooses: "The National AI Charter Authority",
    pays: "A fee-funded prudential regulator",
    access: "Immediate inspector access; inspectors can trigger a mandated kill switch",
    standard: "Not defined in the framework",
    findings: "No release of a high-risk system without federal approval; charter suspension",
    publicSees: "Not specified",
    chart: { x: 97, y: 80 },
  },
  {
    slug: "nj-sherrill-framework",
    chartLabel: "New Jersey",
    status: "Governor's framework, Dec 17, 2026",
    model: "gov-testing",
    funding: "fees-government",
    who: "Government regulators and third-party evaluators, who would test frontier models before deployment and evaluate them continuously afterward",
    chooses: "Not specified; states would collaborate on accrediting evaluators",
    pays: "Fees on frontier developers, covering both the regulators and the evaluators",
    access: "Full, continuous, and employee-level access to frontier models",
    standard: "To be set and enforced by the regulators and evaluators, consistent across states",
    findings: "Authority to stop dangerous deployments; no process described",
    publicSees: "Not specified",
    chart: { x: 80, y: 72 },
  },
];

export const verificationChart = {
  xAxisLabel: "Who chooses the checker",
  yAxisLabel: "Who does the checking",
  xLow: "The developer",
  xHigh: "The government",
  yLow: "The developer itself",
  yHigh: "Government staff",
  readingNote:
    "The lower-left is self-assessment: SB 53, the RAISE Act, and the Senate draft leave the developer testing itself. The band across the middle-left is the auditor model, where a private verifier does the work but the developer picks it — Illinois, Cantwell, Anthropic's draft, the FRONTIER Act as introduced, the White House accord, California's SB 27, whose compute reports a licensed verifier must check from 2028, and California's plan, which moves furthest right because the state sets the standard and licenses the verifiers. FRONTIER 2.0 crosses the center line: still private verifiers, but one assigned by Commerce and all paid from a pool. California's AB 1 goes further right, with the state assigning every evaluator, though the developer still pays it. The upper-right holds every design in which government staff do the checking, either as standing examiners (SAFE, Kelly, ARI, Banks–Kim, the RSI Safety Act) or as pre-release testers (Blackburn, Warner, Microsoft, Sanders–Casar, Jayapal). New Jersey's framework sits a little lower because third-party evaluators would share the work, and its horizontal position is approximate because it does not say who would choose them. Color shows who pays.",
};

export const verificationTradeoffs: { title: string; body: string }[] = [
  {
    title: "Capacity versus independence",
    body: "The government cannot hire enough cleared technical staff quickly, and the private verifier market barely exists. Every serious design phases in around that problem, or runs into it. California's AB 1 lets the state assign any qualified firm until its auditor registry opens in December 2027, but its first evaluator assessments are due in April 2027. FRONTIER 2.0 starts with interim assessors the developer picks and moves to licensed, partly assigned verifiers only once Commerce finds enough capacity; ARI starts with government examiners and adds private verifiers domain by domain; Kelly fills the gap with interim teams detailed from CAISI, the National Laboratories, and NSA, and bars missing regulations from delaying them. The designs that do neither, such as Banks–Kim and the RSI Safety Act, create a checker with no money to hire one.",
  },
  {
    title: "Capture runs both ways",
    body: "Letting the developer pay its verifier invites the problem financial auditing and credit rating never solved: a checker that depends on keeping its client. Pools and assignment address that. But a government examiner can be captured too, by the revolving door, so the examiner designs add their own guards: Kelly's post-employment limits on examiners, SAFE's revolving-door bans and rotation for verifiers, ARI's revenue caps and rotation of both verifiers and government teams, and Sanders–Casar's ban on former staff representing anyone before the department. California's AB 1 relies on rotation instead of a pool: the state assigns the evaluator, replaces it after three years, bars the developer from interfering with its findings, and requires the lead evaluator to sign each report under penalty of perjury — but the developer still pays it.",
  },
  {
    title: "Testing models versus auditing practices",
    body: "Two different jobs share the word evaluation. One is testing what a model can do — weapons uplift, cyber capability, loss of control — which needs the weights, compute, and often classified information. The other is checking whether a developer follows its safety framework and whether that framework is adequate. Illinois's auditors and the original FRONTIER Act's compliance audits do the second; Blackburn's DOE program, Warner's board, and Kelly's split of work between DOE's labs (CBRN and classified) and CAISI (everything else) do the first. SAFE and Kelly's examiners do both.",
  },
  {
    title: "Security of the weights",
    body: "Every design that gives outsiders the weights creates a new place they can leak from. Kelly bars examiners from copying or removing weights from the developer's premises and requires security clearances; Warner requires standards for secure evaluation environments with real-time monitoring and termination conditions; SAFE and FRONTIER 2.0 govern access through an approved plan. The designs that put testing inside government — DOE, NSA test beds — trade that risk for the government's own security record.",
  },
  {
    title: "Who acts on what the checker finds",
    body: "In most designs the checker and the decision-maker are different people. SAFE's verifiers only recommend and CAISI decides; FRONTIER 2.0's IVOs recommend and Commerce orders; California's IVOs attest and the state orders corrective action; Anthropic's evaluators advise and only a court can block a model. Kelly is the exception: the examiner on site can halt a training run directly, for 72 hours, before anyone more senior confirms it. California's AB 1 makes the evaluation a gate without making it an approval: no model ships until the evaluator reports, but what it finds binds the developer only if Cal OES orders something. Cantwell makes the audit itself the gate, Blackburn makes participation in government testing a condition of deployment, and Sanders–Casar and Jayapal require government approval before release.",
  },
  {
    title: "What the public learns",
    body: "The designs that rely on private auditors tend to publish more — Illinois's audit summaries, FRONTIER's redacted reports, Anthropic's evaluators who may publish over the developer's objection — while the national-security examiner bills publish almost nothing. Kelly's examinations and Banks–Kim's submissions are confidential, with Congress receiving aggregate reports. Stronger government access has mostly come with less public visibility. California's AB 1 is the exception: its state-assigned evaluators publish signed reports, and developers must publish redacted copies of everything they send the state.",
  },
];

export const verificationObservations: string[] = [
  "The checker is moving from inside the lab to inside the government. In 2025 the model was self-assessment, in SB 53. By mid-2026 it was lab-hired auditors, in Illinois, the FRONTIER Act, and Anthropic's draft. Since August the newest designs — ARI, SAFE, Kelly, and Banks–Kim — put government staff at the center, the FRONTIER Act's own 2.0 draft moved from developer-paid to pooled, partly assigned verifiers, and California's AB 1 has the state assign every evaluator.",
  "Choice is moving to the government faster than payment. The federal designs since November that use private verifiers — SAFE, FRONTIER 2.0, and Kelly's outside evaluators — both assign verifiers and bar the developer from paying them directly, routing the fees through a pool. California has split the two. Its November report kept developers choosing and paying their verifiers and left rotation, assignment, and pooled payment to the legislature; AB 1, introduced three weeks later, adopted assignment and rotation but not the pool, so the state picks the evaluator and the developer pays it.",
  "Access has grown from documents to the models themselves. The newer designs reach weights, pre-safeguard and internal-use models, and staff, with a resident team on site in SAFE, Kelly, and FRONTIER 2.0, at the IVO's discretion in California's plan, and under a published standing agreement in AB 1, which presumes an evaluator needs anything the developer's own risk staff can see. Warner's board gets every frontier model 45 days before release.",
  "Fee funding is replacing appropriations. Kelly bills the labs for their own examiners and FRONTIER 2.0 and SAFE bill them for their verifiers, insulating supervision from annual appropriations. New Jersey's framework calls for the same, and the five governors' joint framework says developers, not taxpayers, should pay for testing, without saying whether they would pay the evaluators directly. The other government-testing proposals mostly leave funding unaddressed.",
];

export const verificationGaps: { title: string; body: string }[] = [
  {
    title: "No validated standard",
    body: "Checkers need something to check against, and most designs leave it to a future rule or to the developer's own framework. Kelly's AI Risk Assessment and Safety Act is the only proposal on this map that would have independent teams test the evaluation standard itself, using blinded reference cases, before anyone relies on it.",
  },
  {
    title: "No workforce",
    body: "Resident teams at every frontier developer, plus pre-release testing of every model, require cleared technical staff the government does not have. SAFE authorizes 500 special hires and Kelly borrows from CAISI, the labs, and NSA. California's AB 1 needs enough qualified private firms to embed at every large developer and replace each after three years. No proposal shows where the full workforce would come from.",
  },
  {
    title: "Open weights and smaller developers",
    body: "Most designs cover only the largest developers, and Banks–Kim and Microsoft's plan leave open-weight models out of their checks. Kelly's examiners reach anyone who substantially modifies a covered model, including open weights; the others leave capabilities that diffuse below the frontier, or are released openly, unchecked.",
  },
];
