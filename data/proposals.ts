import { Proposal } from "../lib/types";

export const proposals: Proposal[] = [
  {
    slug: "wh-framework",
    name: "White House AI Legislative Framework",
    shortName: "WH Framework",
    sponsor: "White House",
    year: "2026",
    introduced: "2026-03-20",
    instrument: "framework",
    sources: [
      {
        label: "Legislative recommendations (PDF)",
        url: "https://www.whitehouse.gov/wp-content/uploads/2026/03/03.20.26-National-Policy-Framework-for-Artificial-Intelligence-Legislative-Recommendations.pdf",
        kind: "text",
      },
      {
        label: "White House announcement",
        url: "https://www.whitehouse.gov/releases/2026/03/president-donald-j-trump-unveils-national-ai-legislative-framework/",
        kind: "official",
      },
    ],
    themes: ["child-safety", "economic", "infrastructure"],
    oversight: "none",
    preemption: "seeks",
    color: "#6366f1",
    primaryFrame: "Innovation and competitiveness",
    oneLiner:
      "Asks Congress to override state laws on AI development, alongside recommendations on child safety, intellectual property, speech, innovation, and jobs.",
    summary:
      "The White House released legislative recommendations outlining a National Policy Framework for Artificial Intelligence, structured around seven pillars addressed to Congress. The framework covers child safety, community protection, intellectual property, anti-censorship, innovation, workforce, and federal preemption. It positions state regulation as the primary threat to U.S. competitiveness and frames preemption as the central legislative priority.",
    keyProvisions: [
      "Commercially reasonable age-assurance requirements, and a requirement that AI platforms likely to be used by minors build features that reduce risks of sexual exploitation and self-harm",
      "Residential ratepayers must not bear increased electricity costs from data centers, while federal permitting is streamlined so developers can build on-site and behind-the-meter power",
      "Regulatory sandboxes, and federal datasets made AI-ready and accessible to industry and academia",
      "No new federal rulemaking body for AI; sector-specific regulation through existing agencies",
      "Preemption: states may not regulate AI development or penalize developers for a third party's unlawful conduct, but keep general police-power laws (child protection, fraud, consumer protection), zoning and siting of AI infrastructure, and rules for their own use of AI",
      "National-security agencies should build capacity to understand frontier capabilities, in consultation with frontier developers",
      "Non-regulatory workforce training, plus federal study of task-level workforce realignment and land-grant technical assistance",
      "Federal digital replica protection framework and collective licensing support",
    ],
    regulatoryPhilosophy:
      "Light-touch, innovation-first. The framework says Congress 'should not create any new federal rulemaking body to regulate AI' and asks for no compliance regime for AI developers beyond child-safety requirements on platforms. Enforcement of existing laws and sector regulators, not new AI-specific mandates, is the preferred mechanism.",
    strengths: [
      "Protects residential ratepayers from bearing data center electricity costs, addressing a concrete consumer harm that other proposals ignore",
      "Regulatory sandboxes and AI-ready federal datasets open data resources to industry and academia rather than leaving them to large incumbents",
      "Preserves state police powers for fraud, child protection, and consumer protection, maintaining proven enforcement mechanisms",
      "Federal digital replica protection and collective licensing support address creator concerns without imposing rigid copyright mandates",
      "Clarity on preemption reduces compliance fragmentation for companies operating across multiple states",
    ],
    weaknesses: [
      "Amounts to a regulatory blank check for the AI industry — beyond child safety, no new mandatory obligations, no new enforcement authority, and no accountability mechanisms for harms that existing laws were never designed to address",
      "Preemption of state laws strips the only governments actually regulating AI of their authority, while offering nothing meaningful in return at the federal level",
      "Offers workers only study and 'non-regulatory' training while entire job categories face elimination",
      "Defers copyright questions to courts, effectively stalling protections for creators whose work is already being used to train models without compensation",
      "The 'innovation-first' framing is indistinguishable from the lobbying position of the companies it would regulate, raising serious questions about regulatory capture",
    ],
    layers: {
      incidence: {
        frontier: "none",
        apps: "secondary",
        hyperscalers: "secondary",
        chips: "none",
      },
      base:
        "Data center electricity cost allocation; age assurance",
      note:
        "A framework whose net effect is to remove cost rather than impose it. Preemption and regulatory sandboxes are transfers toward the frontier and app layers. The burdens that remain fall on two layers. Hyperscalers carry the requirement that residential ratepayers not absorb data center electricity costs, which converts a cost the buildout currently externalizes into one the builder carries, though streamlined permitting for on-site power offsets some of it. Consumer-facing apps carry age assurance and the child-safety feature requirements.",
    },
    dataCenter: {
      posture: "ratepayer-only",
      addresses: [
        "electricity",
        "siting",
      ],
      decisionMaker:
        "States and localities on siting, which the framework exempts from preemption; utility regulators on cost allocation",
      summary:
        "Engages data centers on electricity and permitting: residential ratepayers must not bear increased electricity costs, and Congress should streamline federal permitting so developers can build on-site and behind-the-meter power. It expressly leaves state zoning and the placement of AI infrastructure outside preemption. Water, emissions, noise, and subsidies are not addressed.",
    },
    chartPositions: {
      "enforcement-scope": { x: 20, y: 25 },
      "prevention-authority": { x: 75, y: 25 },
      "innovation-worker": { x: 20, y: 85 },
      "preemption-obligations": { x: 20, y: 90 },
    },
  },
  {
    slug: "wh-ai-eo",
    name: "Promoting Advanced AI Innovation and Security (Executive Order 14409)",
    shortName: "WH AI EO",
    sponsor: "President Trump (Executive Order)",
    year: "2026",
    introduced: "2026-06-02",
    instrument: "executive-order",
    sources: [
      {
        label: "Executive order text",
        url: "https://www.whitehouse.gov/presidential-actions/2026/06/promoting-advanced-artificial-intelligence-innovation-and-security/",
        kind: "text",
      },
      {
        label: "Federal Register, 91 FR 34565 (PDF)",
        url: "https://www.govinfo.gov/content/pkg/FR-2026-06-05/pdf/2026-11415.pdf",
        kind: "text",
      },
      {
        label: "White House fact sheet",
        url: "https://www.whitehouse.gov/fact-sheets/2026/06/fact-sheet-president-donald-j-trump-promotes-advanced-artificial-intelligence-innovation-and-security/",
        kind: "official",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "verification",
    preemption: "silent",
    color: "#475569",
    primaryFrame: "Deregulation + national-security cyber",
    oneLiner:
      "Directs agencies to strengthen cyber defenses with AI and design a voluntary program for early government access to frontier models, while ruling out mandatory licensing.",
    summary:
      "A signed executive order (EO 14409, June 2, 2026; 91 FR 34565) directing the federal government to deploy advanced AI for cyber defense while explicitly disclaiming any authority to regulate private AI development — framing deregulation itself as innovation policy. Operationally it is a cybersecurity-and-national-security instrument: it orders the Committee on National Security Systems, the Department of War, DHS through CISA, Treasury, OMB, and OPM to harden federal and critical-infrastructure systems and build cyber capacity within 30–60 days, creates an interagency AI Cybersecurity Clearinghouse for vulnerability scanning and patch coordination, and establishes classified NSA-led benchmarking to designate 'covered frontier models' by their cyber capabilities. It directs agencies to design, within 60 days, a voluntary framework under which developers could give the government access to covered frontier models for up to 30 days before releasing them to other trusted partners (with IP and confidentiality protections), and states emphatically that nothing in its frontier-model section authorizes any 'mandatory governmental licensing, preclearance, or permitting' for AI development or release. The Attorney General is directed to prioritize prosecution of AI-enabled computer crimes under existing statutes. Unlike the White House's legislative framework, it is operative now — but as an executive order it can be undone by a future president.",
    keyProvisions: [
      "Orders the Committee on National Security Systems, the Department of War, DHS/CISA, Treasury, OMB, and OPM to prioritize federal and critical-infrastructure cyber defense within 30–60 days, including AI-enabled defensive tools for rural hospitals, community banks, and local utilities",
      "Creates an interagency AI Cybersecurity Clearinghouse (Treasury/NSA/CISA) for voluntary vulnerability scanning, discovery, and patch coordination with the AI industry",
      "Establishes classified, NSA-led benchmarking to assess models' cyber capabilities and designate 'covered frontier models'",
      "Directs agencies to design, within 60 days, a voluntary framework for developers to give the government access to covered frontier models for up to 30 days before release to other trusted partners, with IP and confidentiality protections",
      "States that nothing in its frontier-model section authorizes a mandatory licensing, preclearance, or permitting requirement for AI model development or release",
      "Directs the Attorney General to prioritize criminal enforcement (18 U.S.C. §§ 1028, 1030, 1343) against AI-enabled unauthorized access, data theft, and fraud",
    ],
    regulatoryPhilosophy:
      "Deregulation as innovation policy, executed through national-security channels. The order treats burdensome regulation — not AI risk — as the primary threat to American leadership, and deliberately forecloses the licensing and preclearance regimes that safety advocates favor. Where it does engage frontier models, it does so through voluntary collaboration and classified cyber benchmarking aimed at national defense, not mandatory safety evaluation. It is an executive instrument: immediate and operative, but narrower and less durable than legislation, and confined largely to cyber defense and criminal enforcement rather than broad AI governance.",
    strengths: [
      "Concretely hardens federal and critical-infrastructure cybersecurity — including under-resourced targets like rural hospitals, community banks, and local utilities — against AI-enabled attacks",
      "The AI Cybersecurity Clearinghouse creates real interagency machinery for vulnerability discovery and coordinated patching, a tangible defensive capability",
      "Classified NSA benchmarking of frontier models' cyber capabilities gives the government genuine, security-grade visibility that private audits cannot replicate",
      "The voluntary 30-day pre-release access program offers a low-friction path for early government insight into frontier models without a heavy compliance regime",
      "Directing criminal enforcement against AI-enabled computer crime applies existing, proven statutes to new misuse rather than waiting for novel legislation",
    ],
    weaknesses: [
      "It is deregulation dressed as security — its central legal move is to foreclose mandatory licensing, preclearance, or permitting, ruling out the very tools that could prevent unsafe frontier deployment",
      "Everything aimed at developers is voluntary: a 30-day access 'invitation' with no obligation, no enforcement, and no consequence for declining",
      "The frontier-model lens is narrowly cyber — it benchmarks cyber capabilities for national defense while ignoring CBRN, loss-of-control, misalignment, consumer fraud, and labor impacts",
      "As an executive order it is inherently fragile: it creates no statutory institutions, is 'subject to available appropriations,' and can be rescinded by the next administration with a signature",
      "Routing frontier-model access through classified national-security channels concentrates early capability and trust among incumbents and the government, with little transparency or public accountability",
    ],
    layers: {
      incidence: {
        frontier: "indirect",
        apps: "none",
        hyperscalers: "none",
        chips: "none",
      },
      base:
        "None — the order forecloses mandatory obligations",
      note:
        "Like the White House accord that followed it, the order assesses nothing on anyone. Its central legal move is to prohibit mandatory licensing, preclearance, or permitting, and its only contact with the frontier layer is a voluntary invitation to share pre-release access. No layer bears a cost it did not agree to, which is precisely the design.",
    },
    chartPositions: {
      "enforcement-scope": { x: 25, y: 15 },
      "prevention-authority": { x: 75, y: 30 },
      "innovation-worker": { x: 12, y: 88 },
      "preemption-obligations": { x: 15, y: 15 },
    },
  },
  {
    slug: "wh-si-accord",
    name: "Executive Order 14434 & the White House Accord on Super Intelligence",
    shortName: "WH SI Accord",
    sponsor:
      "President Trump, with the heads of Google, Anthropic, Meta, OpenAI, xAI, and Nvidia",
    year: "2026",
    introduced: "2026-09-29",
    instrument: "industry",
    formLabel: "Executive order and company pledge",
    sources: [
      {
        label: "Executive Order 14434 text",
        url: "https://www.whitehouse.gov/presidential-actions/2026/09/inaugurating-the-era-of-super-intelligence/",
        kind: "text",
      },
      {
        label: "Executive Order 14434, Federal Register (PDF)",
        url: "https://www.govinfo.gov/content/pkg/FR-2026-10-02/pdf/2026-20321.pdf",
        kind: "text",
      },
      {
        label: "Accord text (Wikisource transcription; no White House copy found)",
        url: "https://en.wikisource.org/wiki/White_House_Accord_on_Super_Intelligence",
        kind: "text",
      },
      {
        label: "White House fact sheet",
        url: "https://www.whitehouse.gov/fact-sheets/2026/09/fact-sheet-president-donald-j-trump-inaugurates-the-era-of-super-intelligence/",
        kind: "official",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "verification",
    preemption: "silent",
    color: "#78716c",
    primaryFrame: "Industry self-governance + rebranding",
    oneLiner:
      "Leaders of six AI companies voluntarily commit to internal controls, outside audits, and board review, with no penalties; a paired order adopts the term “Super Intelligence.”",
    summary:
      "Two instruments released together on September 29, 2026. Executive Order 14434, 'Inaugurating the Era of Super Intelligence,' directs the executive branch to use 'Super Intelligence' and 'SI' in place of 'Artificial Intelligence' and 'AI' in official documents and communications and to 'not acknowledge' the old terms, while keeping the existing statutory definition of AI for now; its one forward-looking clause directs the President's science adviser to propose, within 60 days, legislative language for a federal definition of Super Intelligence, including whether it should supersede the statutory definition of artificial intelligence. Alongside it, Trump and the leaders of six companies — Sundar Pichai (Google), Dario Amodei (Anthropic), Mark Zuckerberg (Meta), Greg Brockman (OpenAI), Elon Musk (xAI), and Jensen Huang (Nvidia) — signed the White House Accord on Super Intelligence, a voluntary pact committing each participant to four layers of controls and audits: internal controls monitoring model capabilities and alignment during training and deployment (cyber, biological, and chemical threats, and models accessing systems in unintended ways), an internal team that runs and remediates those controls, independent external auditors or evaluators, and an independent committee of the board that receives both sets of reports. Signatories also agree to meet regularly to develop standards and best practices. Leaders of Microsoft, Amazon, AMD, and Palantir attended but did not sign. The accord carries no penalties, no public disclosure of audit results, and no government role; Trump called it 'morally binding,' and its closing line allows that 'over time, it may make sense to codify these steps into laws or regulations.'",
    keyProvisions: [
      "EO 14434: the executive branch uses 'Super Intelligence' and 'SI' in place of 'Artificial Intelligence' and 'AI' in correspondence, websites, reports, and policy documents, and will 'not acknowledge' the old terms",
      "EO 14434 (91 FR 63129): for purposes of the order, AI keeps its existing statutory definition (15 U.S.C. § 9401(3))",
      "EO 14434: the APST has 60 days to propose legislative language for a federal definition of Super Intelligence, assess whether it should supersede the statutory AI definition, and recommend conforming amendments",
      "Accord layer 1: internal controls monitoring model capabilities and alignment during training and deployment, covering cybersecurity, biosecurity, chemical threats, and models hacking or accessing systems in unintended ways",
      "Accord layers 2 and 3: an internal team that operates the controls and remediates issues, and independent external auditors or evaluators that verify the controls work",
      "Accord layer 4: an independent committee of each company's board that receives internal and external reports and ensures identified issues are corrected",
      "Signatories meet regularly to develop shared safety standards and best practices; no penalties, no required disclosure of audit results, and no government oversight role",
    ],
    regulatoryPhilosophy:
      "Self-governance under presidential sponsorship. The accord adopts the vocabulary of the mandatory proposals — external audits, independent oversight, capability monitoring — but places every element inside the company: the controls are internal, the auditors are chosen by the audited, the oversight body is the company's own board, and the standards are written by the signatories collectively. The government's role is to convene and to lend the White House's name. The executive order is the administration's framing move: it recasts AI from a risk to be governed into a destiny to be inaugurated, and its definitional clause lays groundwork for a statutory redefinition whose regulatory consequences are not yet visible.",
    strengths: [
      "Brings five leading frontier developers and Nvidia under a single written set of commitments that goes further than earlier voluntary pledges by naming an organizational structure, not just practices",
      "The four-layer structure is a recognizable corporate-governance design: separating the controls, the people who run them, outside verification, and board-level oversight is how financial and security risk is managed in mature industries",
      "Names specific risk domains — cyber, biological, chemical, and models accessing systems in unintended ways — and applies monitoring during training, not only at release",
      "Board-level accountability creates a fiduciary channel: directors who receive audit findings and fail to act on them face a different legal exposure than management that never escalated them",
      "The codification clause signals that the signatories accept these steps as a possible statutory floor, which gives legislators an industry-endorsed starting point",
    ],
    weaknesses: [
      "Entirely voluntary — 'morally binding' in the President's words — with no penalties, no enforcement, and nothing that happens to a signatory that walks away",
      "The audited companies choose their own auditors, and no audit result has to be disclosed to the public or the government, so outsiders cannot verify that any layer is functioning",
      "The standards are to be written by the signatories themselves meeting together, which places frontier-safety rulemaking with six competitors in a room — a structure with obvious antitrust and capture problems",
      "Nothing in the accord can delay or stop a release; it governs how risk is monitored and reported internally, not what happens when the monitoring finds something",
      "Major developers and deployers stayed out — leaders of Microsoft, Amazon, AMD, and Palantir attended the signing lunch but did not sign, and Apple was absent — so the accord covers a self-selected subset of the industry",
      "The executive order changes words, not obligations, and an executive branch that will 'not acknowledge' the term AI complicates the plain reading of statutes, contracts, and regulations that still use it",
      "Silent on workers, children, consumers, copyright, data centers, and preemption",
    ],
    layers: {
      incidence: {
        frontier: "indirect",
        apps: "none",
        hyperscalers: "none",
        chips: "none",
      },
      base:
        "None — voluntary commitments by six signatories",
      note:
        "The accord's commitments describe how a company that trains frontier models should monitor and oversee them, so whatever cost it carries falls on the frontier layer, and only on the members who chose to sign. Google and Meta sign as model developers, not as cloud or platform operators. Nvidia's signature is the outlier: the four layers are written for model training and deployment, and a chip company joins them as an endorser rather than as a party that would change its business. Like the earlier executive order, it assesses nothing on anyone who did not agree to it.",
    },
    chartPositions: {
      "enforcement-scope": { x: 15, y: 8 },
      "prevention-authority": { x: 62, y: 55 },
      "innovation-worker": { x: 8, y: 92 },
      "preemption-obligations": { x: 15, y: 35 },
    },
    contrast: {
      slug: "cantwell",
      title: "The Accord vs. Cantwell: the same audit, a different owner",
      body: "Published a week apart, both frameworks are built on independent audits of frontier developers, and both borrow from corporate finance — Cantwell's financial-statement audits, the accord's board audit committee. The difference is who holds each piece. Under Cantwell, NIST writes the standards, the audit confirms compliance before a covered model can be released, risks are disclosed publicly, and liability stays intact. Under the accord, the signatories write the standards together, each company picks its auditor, findings go to its own board, nothing is disclosed, and nothing stops a release.",
    },
  },
  {
    slug: "si-force-memo",
    name: "Super Intelligence Force — Coordinating the Enforcement of Federal Law to Protect America and the American People",
    shortName: "SI Force Memo",
    sponsor: "Super Intelligence Force (chaired by DNI Jay Clayton)",
    year: "2026",
    introduced: "2026-12-22",
    instrument: "executive-order",
    sources: [
      {
        label: "Memorandum to heads of federal agencies (PDF)",
        url: "https://www.whitehouse.gov/wp-content/uploads/2026/12/SI_Force_Protecting_America.pdf",
        kind: "text",
      },
      {
        label: "Nextgov/FCW: White House tells agencies to enforce existing laws on AI",
        url: "https://www.nextgov.com/artificial-intelligence/2026/12/white-house-tells-agencies-enforce-existing-laws-ai/417961/",
        kind: "reporting",
      },
      {
        label: "PBS NewsHour: Trump names Jay Clayton to lead a new federal AI task force",
        url: "https://www.pbs.org/newshour/politics/trump-names-national-intelligence-director-jay-clayton-to-lead-a-new-federal-ai-task-force",
        kind: "reporting",
      },
    ],
    themes: ["child-safety", "frontier-safety"],
    oversight: "liability",
    preemption: "silent",
    color: "#94a3b8",
    primaryFrame: "Existing law, vigorously enforced",
    oneLiner:
      "Tells federal agencies to use existing criminal, civil, and regulatory powers against harms involving AI, and to consider updating or adding regulations where necessary.",
    summary:
      "The first public product of the Super Intelligence Force, the interagency task force Trump created on October 4, 2026, chaired by Director of National Intelligence Jay Clayton with FTC Chair Andrew Ferguson, Under Secretary of War Emil Michael, and OPM Director Scott Kupor as vice chairs. Released December 22, 2026, the 18-page memorandum to heads of federal agencies creates no new rules. It catalogs the criminal, civil, and regulatory authorities that already reach harms 'committed or facilitated through SI,' sorted into four risk categories: harms to children and families (FTC, DOJ, FCC); fraud and financial crime (DOJ, Treasury and the IRS, SEC); cyberattacks and threats to critical infrastructure (DOJ, CISA, FCC, Treasury, SEC, the Department of War); and threats to national security and American SI leadership (DOJ, Commerce, Treasury, War). Its legal claim is that developers as well as users remain responsible for unlawful conduct, including by agentic systems, and that facts about how an autonomous system was built, monitored, and safeguarded can show knowledge or willful blindness. It singles out children as SI Force's particular focus, invoking the Take It Down Act and recent COPPA cases, and says the task force 'will not hesitate to recommend further legislation' to protect them. Agencies are told to enforce, coordinate, staff up to monitor SI in their jurisdictions, and 'consider the modernization of existing regulations or the adoption of additional regulations as may be necessary.' It repeats EO 14409's line that government should not impede SI development with 'unduly burdensome regulation,' and as internal executive-branch management it creates no right enforceable by anyone.",
    keyProvisions: [
      "Agencies use existing criminal, civil, and regulatory authorities against unlawful conduct committed or facilitated through SI, coordinate enforcement, and share information",
      "Developers and users alike remain responsible: 'where an SI firm designs a product in an unlawful manner, it must be held responsible'; existing statutes reach agentic systems where the elements are met",
      "Facts about the development, deployment, monitoring, safeguarding, and continued use of autonomous systems may establish knowledge or willful blindness for criminal liability, and some civil statutes impose liability without regard to intent",
      "Children are SI Force's special focus: full use of existing federal law, including the Take It Down Act and COPPA, and a pledge to recommend further legislation",
      "Four risk categories mapped to lead agencies: children and families; fraud and financial crime; cyberattacks and critical infrastructure; national security and American SI leadership",
      "Sector regulators keep their authority when SI is built into products they already regulate or pay for, such as FDA medical devices, CMS claims, and NHTSA and FMCSA vehicle rules",
      "Commerce export controls on SI hardware, on services for restricted end uses, and on foreign access to frontier models; Treasury sanctions, CFIUS, and outbound investment rules",
      "Agencies monitor SI developments, commit personnel, and consider modernizing existing regulations or adopting new ones as necessary",
      "Internal executive-branch management only; creates no right or benefit enforceable at law",
    ],
    regulatoryPhilosophy:
      "Enforcement, not regulation. The memo's premise is that SI changes nothing about legal responsibility: the laws that govern fraud, hacking, child exploitation, and consumer deception already apply, and the government's job is to use them 'just as it does every single day for every industry.' Its one real move is to aim that responsibility at developers as well as users, putting the design and safeguarding of autonomous systems in evidence. It is the administration's answer to calls for an AI regulator: no new body, no new obligations, and coordination through a task force, with new rules held in reserve for children and for gaps the agencies find.",
    strengths: [
      "Puts the whole executive branch on notice that existing law already reaches SI-enabled fraud, hacking, impersonation, and child exploitation, and maps each harm to the statutes and agencies responsible",
      "Says plainly that developers, not only users, can be held liable for unlawfully designed products, and that how an autonomous system was monitored and safeguarded can prove knowledge",
      "Treats children as the priority, backed by real enforcement: COPPA penalties and Take It Down Act prosecutions",
      "Leaves sector regulators such as FDA, NHTSA, and CMS in charge of SI inside the products they already oversee, rather than carving SI out",
      "Opens the door to new regulation where existing authority falls short, a step past EO 14409's deregulatory framing",
    ],
    weaknesses: [
      "Creates nothing: no new obligations, no new authority, no new resources, and no right anyone can enforce",
      "Reaches only harms that already fit existing crimes and torts, after they happen; nothing addresses catastrophic risk, loss of control, or testing a model before release",
      "The frontier labs appear mostly as victims of theft and espionage to be protected, not as parties whose models might need oversight",
      "Liability for developers turns on mental-state elements that are hard to prove against companies, which the memo itself acknowledges",
      "Silent on workers, data centers, copyright, and preemption; as internal guidance it can be withdrawn at will",
    ],
    layers: {
      incidence: {
        frontier: "indirect",
        apps: "secondary",
        hyperscalers: "none",
        chips: "indirect",
      },
      base:
        "None new; existing criminal, consumer-protection, and export-control law",
      note:
        "Nothing new is assessed on anyone. The exposure it sharpens falls first on consumer-facing apps, where COPPA, FTC Act, robocall, and child-exploitation enforcement already bite. Frontier developers face only the reminder that an unlawfully designed product can make them liable, and the memo mostly casts them as victims of theft to be protected. Chips and frontier models meet existing export controls.",
    },
    chartPositions: {
      "enforcement-scope": { x: 45, y: 35 },
      "prevention-authority": { x: 80, y: 15 },
      "innovation-worker": { x: 10, y: 85 },
      "preemption-obligations": { x: 5, y: 20 },
    },
    contrast: {
      slug: "wh-ai-eo",
      title: "The memo vs. EO 14409: from foreclosing rules to holding them in reserve",
      body: "Six months apart and citing one another, both instruments rest on enforcing existing law rather than writing new rules. EO 14409 goes out of its way to rule out licensing, preclearance, or permitting, and directs prosecutors at AI-enabled computer crime. The SI Force memo widens that enforcement to children, consumers, fraud, and national security, aims it at developers as well as users, and tells agencies to consider new regulations where existing ones fall short. Neither imposes anything on a frontier developer before harm occurs.",
    },
  },
  {
    slug: "blackburn",
    name: "Blackburn TRUMP AMERICA AI Act",
    shortName: "Blackburn",
    sponsor: "Sen. Marsha Blackburn",
    year: "2026",
    introduced: "2026-03-18",
    instrument: "draft-bill",
    sources: [
      {
        label: "Discussion draft text (PDF)",
        url: "https://www.blackburn.senate.gov/services/files/15AAEA28-5403-480D-8720-5E4C2D6F2A9A",
        kind: "text",
      },
      {
        label: "Section-by-section summary (PDF)",
        url: "https://www.blackburn.senate.gov/services/files/FBF38798-2235-4550-B49B-14F7C7A0C7A6",
        kind: "official",
      },
      {
        label: "Blackburn press release",
        url: "https://www.blackburn.senate.gov/2026/3/technology/blackburn-releases-discussion-draft-of-national-policy-framework-for-artificial-intelligence/3b3b6458-b6c7-478b-9859-374949586765",
        kind: "official",
      },
    ],
    themes: ["frontier-safety", "child-safety", "rights"],
    oversight: "verification",
    preemption: "seeks",
    color: "#dc2626",
    primaryFrame: "Comprehensive federal regulation",
    oneLiner:
      "Combines child safety, liability, copyright, and reporting rules in one bill, and requires developers of the largest models to join a federal evaluation program before deploying them.",
    summary:
      "The most comprehensive federal AI bill to date, spanning 17 titles and hundreds of pages. Despite being framed as implementing the White House's deregulatory vision, the bill contains significantly more regulatory density than the White House framework suggests. It creates multiple enforcement pathways, mandatory reporting obligations, and a Department of Energy evaluation program that developers of systems above 10^26 operations must join before deploying. Its preemption is narrow: conflict-only clauses in individual titles, plus a general rule (Sec. 1701) that nothing in the Act preempts generally applicable state or common law that may address AI. It remains a discussion draft with no bill number.",
    keyProvisions: [
      "Duty of care requiring AI chatbot developers to exercise reasonable care in design and operation",
      "Quarterly AI-related workforce change disclosures to the Bureau of Labor Statistics",
      "Repeal of Section 230 of the Communications Act, effective two years after enactment",
      "Mandatory Advanced AI Evaluation Program at the Department of Energy: developers of systems trained above 10^26 operations must participate and hand over code, training data, and weights on request, may not deploy unless compliant, and face fines of at least $1 million per day",
      "Training AI on copyrighted works without authorization is declared not to be fair use, and output that reproduces copyrighted works is infringement (Title XV)",
      "Developer and deployer liability with a federal cause of action",
      "Limited preemption: conflict-only clauses in some titles (state child-safety and chatbot laws may be more protective), a NO FAKES preemption of state digital-replica claims, and a general savings clause for generally applicable state and common law",
    ],
    regulatoryPhilosophy:
      "Comprehensive and interventionist, despite the deregulatory framing. The bill creates multiple enforcement pathways (FTC, state AGs, private right of action), mandatory reporting obligations, and a risk-based evaluation program. The tension between its stated purpose and its actual scope is one of its most notable features.",
    strengths: [
      "Creates a duty of care for AI chatbot developers, establishing a legal standard that does not currently exist in federal law",
      "Quarterly workforce change disclosures to BLS would generate the first systematic national data on AI-driven job displacement",
      "Multiple overlapping enforcement pathways — FTC, state AGs, and private right of action — ensure accountability cannot be blocked by a single captured regulator",
      "The DOE evaluation program is a real pre-deployment gate: no system above 10^26 operations can be deployed unless its developer participates, backed by a $1 million-per-day minimum fine",
      "Content provenance requirements and the NO FAKES Act address deepfakes and digital replicas with specific enforceable standards",
    ],
    weaknesses: [
      "A 17-title, hundreds-of-pages bill branded as 'deregulation' is an exercise in doublespeak — the gap between its stated purpose and actual scope undermines trust in the legislative process",
      "Full repeal of Section 230 would devastate small platforms and startups while doing nothing to address AI-specific harms, a reckless giveaway to trial lawyers",
      "The bill's sheer complexity makes it a lobbyist's playground — by the time it passes committee, industry carve-outs will render the strongest provisions toothless",
      "Declaring AI training categorically not fair use would expose every model trained on the open web to infringement claims, a result that would hand the frontier to whichever foreign labs ignore U.S. copyright",
      "Developer and deployer liability frameworks are so broadly drawn that they will chill open-source development and academic research, concentrating AI power further among deep-pocketed incumbents",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "primary",
        hyperscalers: "indirect",
        chips: "none",
      },
      base:
        "Developer and deployer conduct; Section 230 repeal",
      note:
        "The only proposal that names developers and deployers as separate liable parties, which lands it squarely on the frontier and app layers at once. Section 230 repeal is an app-layer event above all — it reaches every platform that hosts or surfaces AI output, not the labs that trained the model. Hyperscalers are touched only as pass-through, and the chip layer not at all.",
    },
    chartPositions: {
      "enforcement-scope": { x: 80, y: 85 },
      "prevention-authority": { x: 70, y: 70 },
      "innovation-worker": { x: 45, y: 50 },
      "preemption-obligations": { x: 85, y: 45 },
    },
  },
  {
    slug: "openai-lehane",
    name: "OpenAI / Chris Lehane Policy Position",
    shortName: "OpenAI/Lehane",
    sponsor: "OpenAI (Chris Lehane, Chief Global Affairs Officer)",
    year: "2025",
    introduced: "2025-12",
    instrument: "industry",
    sources: [
      {
        label: "Report on Lehane's December 2025 LinkedIn post (EdTech Innovation Hub)",
        url: "https://www.edtechinnovationhub.com/news/openais-chris-lehane-chief-global-affairs-officer-calls-for-unified-national-ai-safety-standards",
        kind: "reporting",
      },
      {
        label: "Later Lehane post on the same theme (OpenAI, Jul 15, 2026)",
        url: "https://openai.com/index/advancing-ai-safety-through-state-and-federal-action/",
        kind: "official",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "verification",
    preemption: "seeks",
    color: "#0891b2",
    primaryFrame: "Prevention-first safety",
    oneLiner:
      "Argues that frontier safety standards should be national and built on federal testing, whether through legislation, aligned state laws, or an executive order.",
    summary:
      "In a December 2025 LinkedIn post, OpenAI's chief global affairs officer argued that frontier safety standards should be set nationally because frontier models are tested on classified systems 'which only the federal government has access to,' making federal testing a prevention approach where state laws rely on liability after harm. He offered three alternative paths to a national standard, any of which would do: federal legislation enabling CAISI testing and setting national standards for frontier safety; states voluntarily aligning their laws with federal testing, as California had begun to do; or an executive order exempting companies that take part in voluntary CAISI testing and reporting from state frontier-safety rules. 'All three of these paths get us to our North Star.' By September 2026 the position had moved to a call for mandatory national regulation.",
    keyProvisions: [
      "Frontier safety testing should run through CAISI because only the federal government can test on classified systems",
      "Path one: federal legislation enabling CAISI testing and setting national frontier-safety standards, leaving states free to legislate outside frontier safety",
      "Path two: states align their requirements with federal testing, so that California and New York together form a national standard ('reverse federalism')",
      "Path three: an executive order exempting companies in voluntary CAISI testing and reporting from state frontier-safety rules",
      "Cites OpenAI's own voluntary testing agreement with CAISI and its published preparedness framework",
    ],
    regulatoryPhilosophy:
      "Prevention-first, federal, and flexible about the means. The post argues that only the federal government can do pre-deployment evaluation on classified systems, so frontier safety belongs with CAISI rather than the states. It is agnostic between legislation, state alignment, and an executive order, and one of its three paths rests entirely on voluntary testing rewarded with relief from state law. This puts OpenAI to the left of the White House on federal testing capacity while seeking to displace state frontier-safety rules.",
    strengths: [
      "Makes the case for federal pre-deployment testing on classified systems, a prevention model that state liability regimes cannot offer",
      "Leveraging classified government capabilities for testing frontier systems would identify national security risks that private audits cannot",
      "Offering several routes to one national standard, including states aligning on their own, gives a practical way out of regulatory fragmentation",
      "CAISI as a cornerstone institution would create durable, non-partisan technical evaluation capacity",
      "Leaves states free to legislate on everything outside frontier safety",
    ],
    weaknesses: [
      "This is the fox designing the henhouse — an AI company writing the rules for its own industry, then positioning that as public safety leadership",
      "The executive-order path is a Trojan horse: companies would trade voluntary testing for exemption from state law, so states lose authority without any federal framework ever being enacted",
      "Conspicuously silent on worker displacement, economic concentration, and distributional impacts — the issues that actually affect most Americans",
      "Classified testing creates an opaque system where the public has no way to verify that safety evaluations are rigorous or independent",
      "The position conveniently ensures that only the largest, best-resourced companies can navigate federal compliance, locking out smaller competitors and open-source alternatives",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "none",
        hyperscalers: "none",
        chips: "none",
      },
      base:
        "Frontier model developers, via federal pre-deployment testing",
      note:
        "A burden on the frontier layer, proposed by a member of it. Federal testing is a fixed compliance cost, which is regressive across firm size: it is an annoyance at OpenAI's scale and a barrier at a startup's. This is the layer's characteristic move — accept oversight that raises the cost of entry while seeking relief from state law — and no other layer pays anything.",
    },
    chartPositions: {
      "enforcement-scope": { x: 25, y: 30 },
      "prevention-authority": { x: 80, y: 90 },
      "innovation-worker": { x: 20, y: 80 },
      "preemption-obligations": { x: 30, y: 60 },
    },
    revisions: [
      {
        label: "\"The AI policy window is open\" (September 2026)",
        beforeLabel: "December 2025 post",
        date: "2026-09-09",
        status:
          "Post by Chris Lehane on openai.com, September 9, 2026, following OpenAI's June 2026 Blueprint for a Federal Framework (a separate entry on this map).",
        summary:
          "Nine months later OpenAI's position is that voluntary commitments are not enough. It asks Congress for mandatory national regulation before it adjourns, backs state laws in the meantime, and says AI-accelerated research is the reason.",
        changes: [
          {
            area: "Mandatory or voluntary",
            before:
              "Legislation enabling CAISI testing, or an executive order rewarding voluntary testing",
            after:
              "'Mandatory, capability-based national regulation that can evolve as the technology does,' limited to the handful of labs at the frontier",
          },
          {
            area: "States",
            before:
              "State frontier-safety rules should align with federal testing or be displaced",
            after:
              "'Until Congress acts, states should continue to move to fill the vacuum and raise the bar'; endorses California's SB 813, AB 1405, SB 1119, and AB 1864",
          },
          {
            area: "Recursive self-improvement",
            before: "Not addressed",
            after:
              "Governments should measure AI-accelerated research, preserve meaningful human control, and set 'shared safety bars for when and how development should slow or stop'",
          },
          {
            area: "Verification",
            before: "CAISI testing on classified systems",
            after:
              "Common testing and independent-assessment requirements, with 'independent verification' replacing private self-governance",
          },
        ],
        direction:
          "From federal testing as an alternative to state law toward a mandatory federal floor, with the states encouraged to keep legislating until it arrives.",
      },
    ],
  },
  {
    slug: "openai-industrial",
    name: "OpenAI — Industrial Policy for the Intelligence Age",
    shortName: "OpenAI Industrial",
    sponsor: "OpenAI",
    year: "2026",
    introduced: "2026-04-06",
    instrument: "industry",
    sources: [
      {
        label: "Full document (PDF)",
        url: "https://cdn.openai.com/pdf/561e7512-253e-424b-9734-ef4098440601/Industrial%20Policy%20for%20the%20Intelligence%20Age.pdf",
        kind: "text",
      },
      {
        label: "OpenAI announcement",
        url: "https://openai.com/index/industrial-policy-for-the-intelligence-age/",
        kind: "official",
      },
    ],
    themes: ["frontier-safety", "economic"],
    oversight: "verification",
    preemption: "silent",
    color: "#10b981",
    primaryFrame: "Industrial policy and shared prosperity",
    oneLiner:
      "Proposes a public wealth fund, portable benefits, a 32-hour workweek pilot, and a shift in taxes from labor toward capital to spread the gains from AI.",
    summary:
      "OpenAI's most expansive policy document to date, moving well beyond its earlier safety-focused position to propose a comprehensive industrial policy agenda for the transition to superintelligence. The document is organized around two pillars: building an open economy with broad participation and shared prosperity, and building a resilient society through safety systems, alignment, and governance. It proposes a Public Wealth Fund giving every citizen a stake in AI-driven growth, portable benefits decoupled from employers, adaptive safety nets with automatic triggers, a 32-hour workweek pilot, modernized taxation of capital over labor, and a global network of AI Institutes. The framing explicitly invokes the Progressive Era and the New Deal as precedents for the scale of institutional response required.",
    keyProvisions: [
      "Public Wealth Fund providing every citizen a direct stake in AI-driven economic growth",
      "Adaptive safety nets that automatically scale up when displacement metrics exceed pre-defined thresholds",
      "32-hour / four-day workweek pilots with no loss in pay, converting AI efficiency gains into worker time",
      "Modernized tax base shifting from labor/payroll taxes toward capital gains, corporate income, and automated labor taxes",
      "Portable benefits (healthcare, retirement, training) decoupled from any single employer",
      "Says a narrow set of highly capable models that could materially advance CBRN or cyber risks may eventually need stronger controls, including pre- and post-deployment audits by a competitive market of auditors working to CAISI standards",
      "Global network of AI Institutes for international information-sharing and coordinated evaluation",
      "AI data centers should pay their own way on energy and generate local jobs and tax revenue",
      "Worker voice mechanisms giving employees formal input on workplace AI deployment",
    ],
    regulatoryPhilosophy:
      "Ambitious public-private industrial policy modeled on the Progressive Era and New Deal. The document treats AI not as a narrow technology policy problem but as a civilizational transition requiring new social contracts. It endorses market mechanisms but argues markets alone are insufficient, calling for government to shape incentives, build institutions, and redistribute gains. Notably, it couples strong safety and alignment proposals with equally strong economic redistribution mechanisms — a broader scope than any other industry position in the current debate.",
    strengths: [
      "The Public Wealth Fund is the most concrete mechanism proposed by any actor in this debate for ensuring citizens directly share in AI-driven economic growth, not just benefit indirectly through lower prices",
      "Adaptive safety nets with automatic triggers avoid the political paralysis of waiting for Congress to act during each wave of disruption — a genuinely novel institutional design",
      "Explicitly names OpenAI itself as a potential vector for wealth concentration, a rare instance of corporate self-awareness in a policy document",
      "The 32-hour workweek pilot and efficiency dividend proposals directly translate productivity gains into worker benefits, addressing the core 'who captures the surplus' question",
      "International coordination through a global network of AI Institutes addresses the governance gap that purely domestic proposals cannot reach",
    ],
    weaknesses: [
      "This is the single most ambitious lobbying document in history disguised as progressive policy — OpenAI is writing the rules for the entire economy while positioning itself as the public's champion",
      "The Public Wealth Fund is deliberately vague on funding: 'policymakers and AI companies should work together to determine how to best seed the Fund' is a commitment to nothing",
      "Mentions antitrust only to ask for safe harbors so companies can share safety information without running afoul of it, and proposes no breakup or structural limit on AI company power — the one intervention that would actually threaten OpenAI's market position",
      "The document calls for 'mission-aligned corporate governance' while OpenAI itself only months earlier completed a contested restructuring into a for-profit public benefit corporation, undermining its credibility as a governance model",
      "Every proposal that could constrain OpenAI (auditing, testing) is scoped to 'a small number of companies and the most advanced models' — conveniently the regulatory moat that protects incumbents from competition",
    ],
    layers: {
      incidence: {
        frontier: "secondary",
        apps: "indirect",
        hyperscalers: "primary",
        chips: "secondary",
      },
      base:
        "Capital ownership, via modernized taxation of capital over labor",
      note:
        "The document's tax proposal is the tell. A frontier lab proposing to shift the burden from labor toward capital is proposing to tax the layers that own physical assets more heavily than the one that increasingly rents them. Incidence lands on the hyperscalers and, through them, on the chip layer that sells the assets. Audits for CBRN and cyber risk are a possible future frontier cost, scoped to a small number of companies and models.",
    },
    chartPositions: {
      "enforcement-scope": { x: 60, y: 55 },
      "prevention-authority": { x: 70, y: 75 },
      "innovation-worker": { x: 70, y: 70 },
      "preemption-obligations": { x: 55, y: 45 },
    },
  },
  {
    slug: "openai-blueprint",
    name: "OpenAI — Democratic Governance of Frontier AI: A Blueprint for a Federal Framework",
    shortName: "OpenAI Blueprint",
    sponsor: "OpenAI",
    year: "2026",
    introduced: "2026-06-02",
    instrument: "industry",
    sources: [
      {
        label: "Full blueprint (PDF)",
        url: "https://cdn.openai.com/pdf/25752ecb-0e5c-47f9-b9e4-c0f4d76f8d3d/a-blueprint-for-a-federal-framework.pdf",
        kind: "text",
      },
      {
        label: "OpenAI announcement",
        url: "https://openai.com/index/frontier-safety-blueprint/",
        kind: "official",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "verification",
    preemption: "seeks",
    color: "#0e7490",
    primaryFrame: "Reverse federalism + frontier safety",
    oneLiner:
      "Asks Congress to turn state frontier laws into one national standard that preempts them, with mandatory federal evaluation of the most capable models but no power to block release.",
    summary:
      "OpenAI's June 2026 blueprint for federal frontier-AI governance, framed around 'democratic governance' — the principle that democratic governments, not private companies, should set the rules. It advances a three-part strategy. First, 'reverse federalism': Congress should codify the emerging consensus from state frontier-safety laws (California's SB 53, New York's RAISE Act, Illinois's SB 315) into a national framework — severe-risk evaluations (cyber, CBRN, loss-of-control, misalignment, and recursive self-improvement), public safety frameworks and transparency reports, annual third-party audits, critical-incident reporting, model-weight security, and whistleblower protections — and then preempt state laws covering the same frontier-safety risks, while leaving states authority over youth protection, energy and environment, and AI literacy. Second, build CAISI into the premier federal institution for frontier evaluation, with statutory authority, CHIPS-style hiring, classified compute, and a mandatory pre-release evaluation of the most capable models — though CAISI would only evaluate and recommend, never approve or block deployment, and developers could ship if CAISI misses a statutory deadline. Third, a whole-of-government resilience strategy: international safety coordination, compute-advantage protection via export controls, a ban on government use of unevaluated frontier systems, and biodefense and cyber investment so defense outpaces offense. It singles out recursive self-improvement (RSI) as what 'may become the defining frontier safety and governance challenge of the coming decade.' The mandatory CAISI evaluation is phased in once CAISI has the expertise and capacity, and developers must publicly disclose evaluation findings and how they responded.",
    keyProvisions: [
      "'Reverse federalism': codify the state frontier-safety consensus (SB 53, RAISE, Illinois SB 315) into a federal framework, then preempt state laws covering the same frontier-safety risks",
      "Mandatory severe-risk evaluations and mitigations for cyber, CBRN, loss-of-control, misalignment, and recursive self-improvement (RSI), plus public frontier-safety frameworks and transparency reports",
      "Annual independent third-party audits of large frontier developers, critical safety-incident reporting, model-weight security, and whistleblower protections",
      "Build CAISI into the premier federal frontier institution — statutory authority, CHIPS-style hiring, classified compute, and national-security data access",
      "Mandatory CAISI pre-release evaluation of the most capable models, but CAISI only evaluates and recommends (never approves or blocks); developers may deploy if CAISI misses a statutory deadline",
      "Whole-of-government resilience: international safety coordination, export controls to protect the compute advantage, a ban on government use of unevaluated frontier systems, and defense-outpaces-offense investment",
    ],
    regulatoryPhilosophy:
      "Prevention-first frontier safety delivered through federal institutions and 'democratic governance' rhetoric. The blueprint accepts mandatory pre-release evaluation, third-party audits, and incident reporting — a genuine regulatory regime — but deliberately caps the state's hand: CAISI advises rather than gatekeeps, deployment decisions stay with developers, and missed deadlines default to release. It is the most detailed industry articulation yet of how to convert the state-law consensus into a single federal standard, paired with conditional preemption. Compared to OpenAI's earlier Lehane position it is more institutionally specific and RSI-focused; compared to its Industrial Policy document it drops the economic-redistribution agenda and narrows to catastrophic national-security risk.",
    strengths: [
      "The most concrete industry roadmap to date for turning the SB 53 / RAISE / SB 315 state consensus into durable federal law, with specific institutional design for CAISI",
      "Endorses genuinely mandatory measures — pre-release evaluation, annual third-party audits, incident reporting, model-weight security, and whistleblower protections — not merely voluntary commitments",
      "Foregrounds recursive self-improvement (RSI) and loss-of-control as first-order governance problems, pushing measurement and monitoring that the rest of the debate largely ignores",
      "Explicitly rejects blanket liability safe harbors and insists accountability survive for severe harms — a notable concession from a frontier developer",
      "The resilience pillar — biodefense, cybersecurity, export controls, and a multi-source evaluation ecosystem rather than a single gatekeeper — addresses national-security gaps most domestic proposals skip",
    ],
    weaknesses: [
      "It is still the regulated industry drafting its own rulebook — and the design conveniently routes oversight through evaluation and disclosure rather than any authority that could actually stop OpenAI from shipping a model",
      "CAISI 'evaluates and recommends' but cannot approve or block, and developers may deploy if CAISI misses a deadline — a safety regime with the brakes deliberately disconnected",
      "Preemption is the payoff: states surrender authority over frontier-safety risks in exchange for a federal framework whose stringency OpenAI is simultaneously lobbying to shape — the same conditional-preemption Trojan horse as its earlier position",
      "The narrow CBRN / cyber / RSI catastrophic-risk framing sidelines the harms people actually experience — discrimination, fraud, labor displacement, deepfakes — and drops the worker and redistribution agenda OpenAI itself championed in its Industrial Policy document",
      "Heavy reliance on classified evaluation and trade-secret redactions leaves the public unable to verify whether any of this 'democratic governance' is actually rigorous or independent",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "none",
        hyperscalers: "none",
        chips: "secondary",
      },
      base:
        "Frontier developers above a capability threshold; export controls",
      note:
        "Evaluations, third-party audits, incident reporting, and weight security all assess the frontier layer, and the blueprint accepts them in exchange for preemption. The overlooked line item is export controls to protect the compute advantage: it is the most direct instrument on this map that reaches the chip layer, and it arrives framed as national security rather than as revenue, which is why the chip layer opposes it using the same patriotic vocabulary as its proponents.",
    },
    chartPositions: {
      "enforcement-scope": { x: 22, y: 62 },
      "prevention-authority": { x: 82, y: 82 },
      "innovation-worker": { x: 15, y: 82 },
      "preemption-obligations": { x: 58, y: 60 },
    },
    contrast: {
      slug: "gaaia",
      title: "OpenAI Blueprint vs. GAAIA",
      body: "The Blueprint and Rep. Obernolte's GAAIA draft share an architecture — a statutory CAISI, the SB 53 / RAISE transparency model, and third-party verification (the Blueprint's certified assessors mirror GAAIA's licensed IVOs). They diverge on teeth and scope. The Blueprint adds a mandatory CAISI pre-release evaluation of the most capable models — but one that only recommends, never blocks — and confines itself to catastrophic CBRN, cyber, and recursive-self-improvement risk. GAAIA has no evaluation gate at all, yet enforces disclosure with hard tools ($1M/day fines, federal and state AG injunctions) and spans a far wider surface, including the workforce and fraud provisions the Blueprint omits. And where the Blueprint is industry advocacy, GAAIA is operative legislative text.",
    },
  },
  {
    slug: "anthropic-aaif",
    name: "Anthropic — Advanced AI Framework (Policy on the AI Exponential)",
    shortName: "Anthropic Framework",
    sponsor: "Anthropic",
    year: "2026",
    introduced: "2026-06-10",
    instrument: "industry",
    sources: [
      {
        label: "Full Advanced AI Framework (PDF)",
        url: "https://assets.claude.com/0a58d567024a8b448ff15158ebc3625328dfcc1f.pdf",
        kind: "text",
      },
      {
        label: "Framework summary page",
        url: "https://www.anthropic.com/policy-on-the-ai-exponential/aaif",
        kind: "official",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "intervention",
    preemption: "seeks",
    color: "#9a3412",
    primaryFrame: "Tested, evaluated, and published risk + agency power to bar deployment",
    oneLiner:
      "Would set national transparency rules for frontier developers, require audits of large ones, and preempt state laws on model development, with those provisions expiring after three years.",
    summary:
      "Published June 10, 2026 alongside an Economic Policy Framework under the banner 'Policy on the AI Exponential,' the Advanced AI Framework is Anthropic's statement of what governments should do about the most serious risks from frontier AI. It is the source document for the company's later draft bill, which its federal affairs lead described in October as a translation of the framework into legislative language. Part 1 sets obligations for developers that both train models above 10^25 operations and earn more than $500M in AI revenue or spend more than $1B a year on AI R&D. They must test for four enumerated risks (biological weapons, offensive cyber operations, loss of control, and automated AI R&D that amplifies the others), publish a safety framework, certify compliance annually, publish risk reports every six months that cover substantially riskier internal models, publish system cards for materially more capable or less safeguarded releases, report critical safety incidents within 15 days, maintain a security program with penetration testing, and engage at least one qualified independent evaluator who sees unredacted reports and the most capable models and publishes a review. The framework floats evaluator licensing, government or pooled funding so evaluators are not paid by the labs they assess, ratings, and random assignment of highly rated evaluators to prevent 'evaluator shopping.' For enforcement it offers a menu rather than a design: an agency could find violations, from missing reports or an evaluator without sufficient time or access to a significant risk of catastrophic harm that persists after safeguards, and respond with fines, a bar on deploying further covered models until the violation is corrected, or, in extreme cases, restrictions on deployed models. It pairs that with optional safeguards: court enforcement with provisional remedies, discretion confined to listed violations, and expedited judicial review. On preemption it says Congress should not preempt state law unless it enacts a rigorous federal regime that 'meets or exceeds the strongest measures proposed in this framework,' and then only for the specific functions Congress occupies, with no safe harbor and ambiguity resolved for the states. Part 2 is a societal-resilience agenda for biological and cyber threats: gene synthesis screening, pathogen-agnostic biosurveillance, stockpiles and countermeasures, open-source and legacy software security, coordinated vulnerability remediation at scale, and binding patch-deployment schedules for critical-infrastructure operators.",
    keyProvisions: [
      "Coverage: developers meeting both a compute test (above 10^25 training operations) and a money test (above $500M in annual AI revenue or $1B a year in AI R&D), with a capability threshold suggested for later; criteria reviewed at least annually",
      "Catastrophic risk defined in line with California's SB 53; obligations focused on biological weapons, offensive cyber operations, loss of control, and automated AI R&D that could amplify them",
      "Published safety framework naming an accountable officer, annual compliance certification, risk reports every six months (possibly more often if progress accelerates) covering substantially riskier internal deployments, and system cards for materially more capable or less safeguarded releases",
      "Critical safety incidents reported to the agency within 15 days, shared with federal agencies and national laboratories, exempt from public records laws",
      "Independent evaluation within six months of enactment: an evaluator with no financial interest in the developer, unredacted reports, access to the most capable models, and the right to publish its review and concerns",
      "Evaluator ecosystem: published standards, a licensing system to be explored, government or pooled funding for financial independence, ratings, random assignment in high-stakes cases, and an eventual government evaluation function",
      "Security program across weights, training and inference infrastructure, and insider threats; distillation-attack reporting channels; regular penetration testing reported to the agency",
      "Enforcement under any design: a ban on false statements, civil penalties scaling with global revenue, and whistleblower protections with anonymous channels and no contractual gag",
      "Options for blocking or deterring unsafe models: agency findings of four kinds of violation, with remedies from fines to a bar on further covered deployments until corrected to restrictions on deployed models, and safeguards such as court enforcement, provisional remedies, cabined discretion, and expedited review",
      "Preemption only if Congress enacts a regime that 'meets or exceeds the strongest measures proposed in this framework,' limited to the functions Congress occupies, with no field preemption, no safe harbor, and narrow construction; absent strong federal law, states keep full authority",
      "Societal resilience: biosecurity modernization, gene synthesis screening, biosurveillance, stockpiles and broad-spectrum antivirals; open-source security funding, vulnerability remediation at 10–100 times today's volume, binding critical-infrastructure patch schedules, and legacy system replacement",
    ],
    regulatoryPhilosophy:
      "A menu with a bar set high. The framework commits firmly to the information layer — testing, risk reports, system cards, independent evaluators who publish — and to the principle that there must ultimately be a way to block or deter a dangerous model, then deliberately declines to pick a design for that power, offering policymakers a range from lighter-touch to agency-led and suggesting they start light and tighten as capabilities and the evaluator ecosystem mature. Its preemption clause is the most demanding any frontier developer has written: a federal law earns preemption only by meeting or exceeding the framework's strongest measures. That makes the framework the yardstick for Anthropic's own bill, and the bill measures short of it.",
    strengths: [
      "Sets an explicit, testable condition on preemption — a federal regime must meet or exceed the framework's strongest measures — and insists on narrow construction, no safe harbor, and full state authority absent strong federal law",
      "Names evaluator shopping as a problem and proposes concrete fixes: pooled or government funding, ratings, random assignment, cooling-off periods, and licensing",
      "One of its enforcement options lets an agency bar a developer from deploying further covered models for procedural failures, such as a missing risk report or an evaluator without enough access, not only for proven imminent danger",
      "Reaches internal deployments and puts automated AI R&D on the list of enumerated risks",
      "Pairs developer obligations with a substantial resilience agenda for biological and cyber threats, recognizing that defenses must work wherever a capability originates",
    ],
    weaknesses: [
      "On the hardest question, who can stop a model and on what showing, it offers options rather than a position, leaving the company free to choose the weakest of them when it drafts a bill",
      "Covers only developers that pass both a compute and a revenue-or-spending test, so a well-funded smaller lab or a capable model from a modest developer falls outside every obligation",
      "Evaluator licensing, independent funding, and random assignment are things to 'explore' or that 'could' be done, not requirements",
      "Incident reporting runs on a single 15-day clock, with no faster deadline for imminent danger",
      "Written by a frontier developer that would be among the handful of companies covered",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "none",
        hyperscalers: "none",
        chips: "none",
      },
      base:
        "Developers above 10^25 training operations that also exceed $500M in AI revenue or $1B a year in AI R&D",
      note:
        "Part 1 falls entirely on a handful of frontier developers. Part 2's costs land outside the industry's four layers: on gene synthesis providers and benchtop synthesizer makers, which would have to screen orders, and on critical-infrastructure operators, which would face binding patch schedules and legacy replacement, largely with public funding.",
    },
    chartPositions: {
      "enforcement-scope": { x: 28, y: 72 },
      "prevention-authority": { x: 80, y: 72 },
      "innovation-worker": { x: 10, y: 65 },
      "preemption-obligations": { x: 72, y: 50 },
    },
    contrast: {
      slug: "anthropic-draft",
      title: "From framework to bill",
      body: "Anthropic's October draft bill is, by its federal affairs lead's account, this framework in legislative form, and on the information layer it tracks closely: the same four enumerated risks, safety frameworks, six-month risk reports reaching internal models, system cards, 15-day incident reports, and evaluators who publish. The bill goes further in places: a 24-hour clock for imminent danger, an audited security standard, and detailed whistleblower remedies. It reaches further down too, putting transparency and incident duties on every developer above 10^25 operations, where the framework covered only those that also passed the revenue-or-spending test. On every point the framework left open, the bill picks the lighter option. Of the framework's four grounds for agency action, it keeps only one, narrowed to imminent risk and decided by a court. It drops the bar on further deployments until a violation is corrected. Evaluators are rated but not licensed, and are paid by the developer. And it preempts disclosure, evaluation, and incident reporting for every AI developer. The framework said Congress should not preempt state law unless the federal regime meets or exceeds its strongest measures; on blocking authority and evaluator independence, the bill does not.",
    },
  },
  {
    slug: "anthropic-draft",
    name: "Anthropic — Draft Frontier AI Bill (working titles: AEGIS Act; Advanced Artificial Intelligence Accountability Act of 2026)",
    shortName: "Anthropic Draft Bill",
    sponsor: "Anthropic (draft circulated to lawmakers; no congressional sponsor)",
    year: "2026",
    introduced: "2026-10-16",
    instrument: "draft-bill",
    sources: [
      {
        label: "Reuters (via The Star), citing Politico, Oct 17, 2026",
        url: "https://www.thestar.com.my/tech/tech-news/2026/10/17/anthropic-quietly-pitches-its-own-ai-safety-bill-to-lawmakers-politico-reports",
        kind: "reporting",
      },
      {
        label: "Semafor: leaked bill sparks backlash, Oct 20, 2026",
        url: "https://www.semafor.com/article/10/20/2026/anthropics-leaked-ai-bill-sparks-backlash",
        kind: "reporting",
      },
      {
        label: "Anthropic's Advanced AI Framework, which the draft reflects",
        url: "https://www.anthropic.com/policy-on-the-ai-exponential/aaif",
        kind: "official",
      },
      {
        label: "PPC Land: draft bill would let courts halt AI models for 45 days",
        url: "https://ppc.land/draft-bill-tied-to-anthropic-would-let-courts-halt-ai-models-for-45-days/",
        kind: "reporting",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "intervention",
    preemption: "seeks",
    color: "#c2410c",
    primaryFrame: "Audited transparency + court-ordered blocking",
    oneLiner:
      "A leaked draft that would reportedly require safety frameworks, risk reports, and independent evaluators at large developers, let a federal court suspend a dangerous model for 45 days, and preempt overlapping state rules.",
    summary:
      "First reported by Politico on October 16, 2026 and confirmed by Anthropic the same day, this is full legislative text, dated September 29, that a frontier developer has written and circulated to Congress. Its working titles are the Artificial Intelligence Evaluation, Governance, and Incident Safety (AEGIS) Act and the Advanced Artificial Intelligence Accountability Act of 2026. Its structure tracks the FRONTIER Act closely, with Commerce as the sole regulator. Every frontier developer (a foundation model trained above 10^25 operations, counting fine-tuning and RL) must publish a transparency report at each new deployment and report critical safety incidents within 15 days, or within 24 hours to Commerce and law enforcement if there is an imminent risk of death or serious injury. Large frontier developers, those with more than $500M in AI revenue or more than $1B in AI development spending, must also publish and follow a safety framework, certify compliance annually, publish risk reports every 180 days that cover internally used models substantially riskier than anything deployed, and maintain a security program audited against a Commerce-designated standard. They must also engage a registered independent evaluator every 180 days. The evaluator gets access comparable to the developer's own risk teams, publishes its findings, and must send Commerce any assessment finding an imminent risk of an enumerated harm within 72 hours, after giving the developer at least 48 hours to respond. Under the Act, only a federal judge can stop a model. On application by the head of Commerce, the D.C. District Court may issue a 45-day blocking order suspending development, deployment, or internal use, but only if Commerce proves by a preponderance of the evidence that the model presents an imminent risk of more than 50 deaths or $1B in damage through one of four enumerated pathways: biological weapons, loss of control, offensive cyber operations, or automated AI research that amplifies those risks. Commerce must also show that no less restrictive measure would work. Preemption covers state disclosure, third-party evaluation, and incident-reporting obligations on any AI developer, and falls away if the federal requirements are struck down. That weekend Anthony Cimino, who leads Anthropic's federal affairs team, described the text as a translation of the company's Advanced AI Framework into bill form, shared with a small number of congressional offices, and said it was intended to be the strongest proposal on the table. He said Anthropic would revise the preemption language so that states keep a role in standards for independent evaluators and in regulating a lab's capacity to shut down a model; defended the blocking-order standard as guarding a substantial power against abuse, while noting that it leaves other national-security authorities and export controls in place; said the thresholds were worth re-evaluating; and said the company was developing stricter incident-reporting requirements, evaluator standards, safeguards against 'evaluator shopping,' and policies for adjusting the industry-wide pace of frontier development.",
    keyProvisions: [
      "Coverage: frontier models above 10^25 operations including fine-tuning and RL; large frontier developers above $500M in AI revenue or $1B in AI development spending, aggregated across affiliates",
      "Large developers: published safety framework naming a responsible officer, annual compliance certification, material changes published within 30 days with a justification",
      "Transparency report before or with each new general-access deployment; large developers add risk assessments, test methods and results, observed behaviors, and third-party involvement for models materially more capable or less safeguarded than before",
      "Risk reports every 180 days covering externally deployed models and any internal model substantially riskier than those deployed, with enough evidence and reasoning that a reasonable person could reach a similar conclusion; unredacted copy to the board",
      "Critical safety incidents (weight theft, catastrophic harm, loss of control causing injury, deceptive subversion of controls, containment failures) reported within 15 days; imminent risk to life within 24 hours to Commerce and law enforcement",
      "Security program over weights and training and inference infrastructure, annual red-teaming and penetration testing including for distillation attacks, and an accredited independent audit against a Commerce-designated standard",
      "Qualified independent evaluators registered and rated by Commerce, engaged every 180 days, paid by the developer only if payment is not tied to results; published reports, 72-hour referral of present or impending enumerated harm, and Commerce required to act or publish a no-action determination within 30 days",
      "Blocking orders: only the D.C. District Court, on application by the head of Commerce without delegation, for 45 days at a time, with ex parte orders of up to 7 days before the developer is heard; preponderance standard, least-restrictive-means and narrow-tailoring findings, de novo review, an independent assessment required, no order resting on information the developer has not seen, and no order requiring deletion or disclosure of weights; in judging whether a less restrictive measure would work, the court must weigh the harm an order would cause to the developer, users, and the public",
      "Whistleblower protections for employees and contractors of developers and evaluators: no NDAs or arbitration waivers, an anonymous internal channel, double back pay, and jury trials",
      "Civil penalties of the greater of $1M or an unspecified percentage of global revenue ($3M for repeat violations), imposed only by a federal court in suits brought by Commerce alone",
      "Rulemaking limited to adjusting the numerical coverage thresholds (in either direction, at most once every 24 months unless the change expands coverage), forms, the security standard, and accreditation bodies; definitions otherwise changeable only by Congress",
      "Preemption of state obligations on any AI developer covering risk disclosure, third-party evaluation, and incident reporting; state tort law, child safety, deployment and use rules, whistleblower supplements, and procurement preserved; no safe harbor; narrow construction; preemption void if the federal requirements fall",
    ],
    regulatoryPhilosophy:
      "Verification by default, intervention by a court. The draft accepts almost everything the safety community has asked for on information — frameworks, recurring risk reports, independent evaluators with real access and a public voice, incident reporting, security audits, whistleblower protection — and then fences the power to act on that information as tightly as any proposal on this map. Evaluators can only advise. Commerce can only ask. The decision to stop a model belongs to a federal judge applying a statutory test, with the burden on the government at every stage and each order lasting 45 days. The design reads as the view of a developer that wants to be checked and does not want to be stopped by anyone who has not proved the case.",
    strengths: [
      "Near-complete statutory text, with a few bracketed placeholders, the most detailed proposal any frontier developer has put before Congress",
      "Its coverage threshold of 10^25 operations is lower than the FRONTIER Act's 10^26, and large-developer status turns on revenue or spending rather than both, though developers below the large tier owe only transparency and incident reports",
      "Commerce can lower the coverage thresholds as well as raise them, and changes that expand coverage are exempt from the once-every-24-months limit; the FRONTIER Act allows only increases",
      "Independent evaluators get access comparable to the developer's internal risk teams, may publish over the developer's objection, and must state whether redactions affected their conclusions",
      "Risk reports must reach internally used models that are riskier than anything deployed, and must be reasoned enough for an outsider to check the conclusion",
      "Strong whistleblower provisions — no arbitration, an anonymous channel, double back pay, and jury trials — extend to the evaluators' own staff",
      "Preemption is drawn to fall away automatically if the federal requirements are struck down, and preserves state tort law, child safety, and deployment rules with an explicit rule of narrow construction",
    ],
    weaknesses: [
      "Written by a company it would regulate, and every procedural safeguard on blocking orders protects the developer: head-of-agency signoff, an independent assessment, least-restrictive-means findings, de novo review, 45-day automatic expiry, and a bar on orders based on information the developer has not seen",
      "10^25 operations is GPT-4-era compute, well below current frontier training runs, and because compute from a preceding foundation model counts toward the total, anyone who fine-tunes a large open-weight model arguably becomes a frontier developer, owing incident reports on a model it may be unable to monitor once released; Anthropic's own June framework covered only developers that also passed the revenue-or-spending test",
      "Falls short of the condition Anthropic's June framework set for preemption, a federal regime that 'meets or exceeds the strongest measures proposed': the framework let an agency bar further deployments for missing reports, an evaluator without sufficient time or access, or significant catastrophic risk after safeguards, and proposed licensing, pooled funding, and random assignment for evaluators; the draft keeps only a court order for imminent risk and developer-paid, unlicensed evaluators",
      "The test for a blocking order weighs only one side: the court must consider the harm an order would cause to the developer, users, and the public, with no matching instruction to weigh the harm of letting the model run",
      "Drops the FRONTIER Act's substantive standard and corrective-action cycle: no one must judge whether a developer's mitigation is adequate, and nothing requires a developer to fix what an evaluator finds",
      "The enumerated risks that can justify a blocking order are narrower than those in its own catastrophic-risk definition: biological but not chemical, radiological, or nuclear weapons, and no autonomous crime short of offensive cyber operations",
      "Lawful activity of the federal government is excluded from both risk definitions",
      "Preemption reaches every AI developer, not only those the Act covers, so a state could not require disclosure or evaluation from a developer below the federal thresholds that the federal law also leaves untouched",
      "Only Commerce can enforce, only in court, and the revenue-based penalty percentage is left blank",
      "Evaluators are paid by the developers they assess and immune from most liability, and nothing in the draft funds an independent alternative unless Congress appropriates it",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "none",
        hyperscalers: "none",
        chips: "none",
      },
      base:
        "Frontier developers above 10^25 operations; large frontier developers above $500M in AI revenue or $1B in AI development spending",
      note:
        "Every obligation falls on model developers. Revenue and spending are aggregated across affiliates, so labs inside hyperscaler parents are measured at parent scale but regulated as developers, not cloud operators. Deployers are expressly outside the preemption definition. The one place the bill reaches beyond the frontier layer is preemption itself, which protects every AI developer from state disclosure, evaluation, and incident-reporting rules.",
    },
    chartPositions: {
      "enforcement-scope": { x: 20, y: 80 },
      "prevention-authority": { x: 88, y: 55 },
      "innovation-worker": { x: 10, y: 70 },
      "preemption-obligations": { x: 75, y: 65 },
    },
    contrast: {
      slug: "frontier-act",
      title: "The developer's version of the FRONTIER Act",
      body: "Anthropic's draft borrows the FRONTIER Act's architecture — tiered developers, independent evaluators on a recurring cycle, mandatory referral of imminent risks, catastrophic risk set at 50 deaths or $1B, an exclusive federal mechanism for stopping a model, and preemption of three named subject areas — and changes who decides and how. Coverage is broader: 10^25 operations rather than 10^26, and a single large-developer tier reached by revenue or spending. Oversight is lighter: evaluators are registered and rated rather than licensed, and their findings bind no one. The emergency power moves from the Commerce Secretary to a federal judge, who may act only on a preponderance of the evidence, for 45 days at a time, after finding that nothing less restrictive would work. The FRONTIER Act's requirement that verifiers judge whether mitigation is adequate, and its corrective-action cycle, are gone. The draft also defines state suspension of a model, including by judicial decree, as a fourth preempted function, effective once the blocking-order section is enacted; it is meant to leave the power to stop a model with the federal government alone, and only a drafting error, a preemption clause that cites the first three functions, keeps it from doing so. Reaction from safety advocates ranged from qualified to sharply critical. The Institute for Law & AI's Charlie Bullock called it reasonable and more than other labs have offered, but weaker than the FRONTIER Act; Nathan Calvin argued that passing it would leave the public less protected against catastrophic risk than current law; and Alex Bores, author of New York's RAISE Act, said the bill is weaker than the framework and in places weaker than existing state laws, citing internal use, reporting timelines, and the types of risk covered, so that by Anthropic's own June standard it should not preempt anything. On blocking authority and evaluator independence, too, it falls short of the framework's strongest measures. Anthropic's federal affairs lead answered that the draft is meant to be the strongest proposal on the table and that its preemption language would be narrowed. Measured against the FRONTIER Act, it is stronger on coverage, evaluator access, and whistleblower protection, and weaker on rulemaking, emergency authority, penalties, and the adequacy standard.",
    },
  },
  {
    slug: "msft-safety-plan",
    name: "Microsoft — AI Safety Can't Wait: Five Steps for Bold Action",
    shortName: "Microsoft Five Steps",
    sponsor: "Microsoft (Brad Smith, President and Vice Chair)",
    year: "2026",
    introduced: "2026-12-08",
    instrument: "industry",
    sources: [
      {
        label: "Microsoft white paper (PDF)",
        url: "https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/msc/documents/presentations/CSR/Microsoft-AI-Safety-Cant-Wait.pdf",
        kind: "text",
      },
      {
        label: "Brad Smith, AI safety can't wait (Microsoft On the Issues)",
        url: "https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/",
        kind: "official",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "intervention",
    preemption: "silent",
    color: "#0078d4",
    primaryFrame: "Legal limits + government pre-release evaluation + cloud KYC",
    oneLiner:
      "Asks Congress to limit the most dangerous AI capabilities and require government evaluation of the most advanced models before release, with authority to delay them.",
    summary:
      "Published on the Official Microsoft Blog on December 8, 2026 by Brad Smith, alongside a white paper and a convening in Washington, the plan asks Congress to pass 'comprehensive and ambitious AI safety legislation on a bipartisan basis in the first half of 2027.' Its premise is that 'the AI sector will not save itself': labs that privately fear losing control keep racing because slowing down cedes ground, and voluntary, informal, or ad hoc oversight, including the Trump Administration's informal interventions to delay releases this year, will not prove sufficient or scale across international markets. It proposes five steps. First, legal limits on the most dangerous capabilities: governments, not companies, should decide which AI risks are off limits to private parties, starting with clear limits on deploying AI designed to break encryption, and autonomous recursive self-improvement with unlimited compute and without meaningful human oversight 'needs to be put off limits.' It also asks whether there should be limits on compute or other aspects of private training at the absolute frontier, with the most dangerous research confined to government as in nuclear power. Second, mandatory government evaluations before release at the 'true frontier,' with explicit legal authority to halt and delay a dangerous model and require further safety work, sparing smaller developers and the open-weight ecosystem. Third, risk-based know-your-customer requirements on cloud providers for access to frontier-scale compute and high-risk model capabilities, modeled on anti-money-laundering rules after September 11, and agents governed as insider risks with external controls and safety brakes. Fourth, societal resilience and incident response, with mandatory reporting of defined critical incidents. Fifth, international collaboration modeled on the aviation reciprocity of the Chicago Convention and the Financial Action Task Force.",
    keyProvisions: [
      "Legal limits on dangerous capabilities: governments decide which AI risks are off limits to private parties, beginning with clear limits on private deployment of AI applications designed to break encryption",
      "Autonomous recursive self-improvement 'with unlimited amounts of compute at the frontier,' without meaningful human primacy or oversight, should be put off limits",
      "Raises, as a question for public debate, private-sector limits on compute or other aspects of training at the absolute frontier, with the most societally risky frontier research possibly confined to government and national laboratories, as in nuclear power",
      "Mandatory government evaluations before release for models at the 'true frontier,' with explicit legal authority to halt and delay a release deemed too dangerous and to require additional safety improvements",
      "No such requirement for models below the true frontier, including the open-weight ecosystem; the definition of the frontier should evolve with the technology",
      "Government testing complements developers' internal controls, third-party evaluations, and board oversight, with more public transparency for safety evaluations that are now often heavily redacted",
      "Risk-based know-your-customer requirements for access to frontier-scale compute and elevated access to high-risk model capabilities at cloud providers, designed to catch evasion through intermediaries and continue after access is granted; larger providers should share KYC tools with smaller ones",
      "AI agents governed like insider risks: distinct identities, explicit permissions, controls outside the model, verifiable records, and independently enforceable safety brakes able to pause, constrain, isolate, or terminate them",
      "Resilience: faster vulnerability remediation, hardening of critical infrastructure and open-source software, AI-enabled cyber defense, biological preparedness, and government support for critical sectors' hardware security",
      "Incident response: mandatory reporting of defined critical incidents by whoever has visibility and control, protected sharing of near misses and vulnerabilities, coordinated government channels, and cross-border response",
      "International collaboration: an ICAO-style reciprocity regime for frontier-model regulation, FATF-style global KYC standards, U.S.–China bilateral work, and the 2027 G20 process",
    ],
    regulatoryPhilosophy:
      "Regulate AI the way the world regulates aviation, nuclear materials, and money. Smith's argument is that every transformative technology earned public trust only after rules were in place, and that self-regulation and product liability alone have never sufficed. The plan therefore combines three older models: prohibitions on the most dangerous activities, as with weapons-grade nuclear fuel or select pathogens; pre-release government certification for the few systems at the true frontier, as with aircraft; and customer due diligence by the infrastructure that bad actors depend on, as with banks. It deliberately shifts part of the burden off model builders and onto compute access, arguing that misuse by bad actors is a larger risk than AI going rogue on its own and that KYC at the cloud layer can protect open-weight models without restricting their release. It addresses regulatory capture directly, arguing that voluntary systems are easier to capture than public laws administered by objective regulators and reviewed by independent courts.",
    strengths: [
      "Asks plainly for government authority to halt and delay a dangerous release and require safety improvements, going further than OpenAI's Blueprint, whose CAISI evaluation only recommends",
      "Says autonomous recursive self-improvement without meaningful human oversight should be put off limits, the most direct call by a major technology company for a limit on RSI",
      "Moves part of the safety burden from model builders to compute access, giving a way to deter misuse of open-weight models without restricting their publication",
      "Confines the heaviest obligations to the true frontier, sparing startups and open-weight developers the evaluation regime",
      "Treats agents as insider risks with external, independently enforceable controls, a practical design standard the frontier bills mostly leave to developers",
      "Proposes an international reciprocity model so that one regulator's approval can count elsewhere, addressing the duplication that national regimes would otherwise create",
      "Sets a deadline: comprehensive bipartisan legislation in the first half of 2027",
    ],
    weaknesses: [
      "A blog post and white paper, not legislative text: it names no agency, threshold, timeline, or standard of proof, and leaves the 'true frontier' undefined",
      "Microsoft is one of the largest cloud providers, and the KYC step puts duties on the layer where it already has compliance machinery and offers to help smaller providers with it, raising costs for smaller clouds more than for itself",
      "The halt power reaches a model's release, not its internal use, which is where automated research and the containment failures the post describes take place",
      "Exempting open-weight models from evaluation leaves capabilities that diffuse below the frontier governed only through cloud KYC, which self-hosted weights escape",
      "Compute caps and confining frontier research to government are raised as questions, not proposed, and if adopted would entrench the few firms already at the frontier",
      "Silent on federal preemption of state law, liability rules, workers, and copyright",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "secondary",
        hyperscalers: "primary",
        chips: "none",
      },
      base:
        "Developers at the 'true frontier' (evaluation and limits) and cloud providers (know-your-customer duties)",
      note:
        "A hyperscaler's proposal that assigns real duties to hyperscalers, which is the first thing to notice and the second thing to discount. The evaluation regime and capability limits fall on the handful of developers at the true frontier. The KYC step deliberately moves the cost of misuse prevention from start-ups and model builders onto cloud providers, the layer Microsoft occupies, where it says it already runs layered identity, ownership, and end-use checks and is prepared to supply tools to smaller providers. The agent-control standards reach IT suppliers and the organizations that deploy agents. Open-weight developers below the frontier and the chip layer carry nothing new.",
    },
    contrast: {
      slug: "openai-blueprint",
      title: "Two industry blueprints, and who holds the brake",
      body: "OpenAI's June Blueprint and Microsoft's December plan both ask Congress for federal frontier safety law built around government evaluation, and both single out recursive self-improvement. They split on what happens when an evaluation goes badly. OpenAI's CAISI evaluates and recommends but never approves or blocks, and a developer may ship if CAISI misses its deadline; Microsoft wants explicit legal authority for the government to halt and delay a dangerous release and require more safety work. OpenAI treats RSI as something to evaluate; Microsoft says autonomous RSI without meaningful human oversight should be put off limits. OpenAI pairs its regime with preemption of state frontier-safety laws; Microsoft does not mention the states. And where OpenAI's obligations fall on developers, Microsoft puts a second set on the cloud providers that sell compute — its own layer of the industry. OpenAI's own September post moved part of the way, calling for mandatory national regulation.",
    },
    chartPositions: {
      "enforcement-scope": { x: 32, y: 80 },
      "prevention-authority": { x: 85, y: 88 },
      "innovation-worker": { x: 10, y: 62 },
      "preemption-obligations": { x: 75, y: 15 },
    },
  },
  {
    slug: "cht-roadmap",
    name: "Center for Humane Technology — The AI Roadmap",
    shortName: "CHT Roadmap",
    sponsor: "Center for Humane Technology",
    year: "2026",
    introduced: "2026-04-02",
    instrument: "framework",
    sources: [
      {
        label: "Full report (PDF)",
        url: "https://www.datocms-assets.com/160835/1777905205-cht_report_theairoadmap.pdf",
        kind: "text",
      },
      {
        label: "Report page",
        url: "https://www.humanetech.com/ai-roadmap",
        kind: "official",
      },
    ],
    themes: ["frontier-safety", "economic", "child-safety", "rights"],
    oversight: "verification",
    preemption: "opposes",
    color: "#9333ea",
    primaryFrame: "Humane technology and public interest",
    oneLiner:
      "Sets out seven principles for how AI should be built and governed, to be pursued through social norms, laws, and product design.",
    summary:
      "The Center for Humane Technology's most comprehensive AI policy document, structured around seven principles for how AI should be built, deployed, and governed. The Roadmap operates across three intervention domains -- norms, laws, and product design -- arguing that no single reform is sufficient and that change requires layered, simultaneous pressure on the AI development paradigm. CHT explicitly draws parallels to the Big Tobacco and nuclear weapons movements, framing its theory of change as identifying high-leverage intervention points and applying coordinated civil society pressure across them. Unlike industry or legislative proposals, this is a civil society document setting expectations for what governance should look like rather than introducing bills.",
    keyProvisions: [
      "Mandatory pre-deployment testing and risk management for AI systems with standardized reporting",
      "Federal whistleblower protections for all AI employees and contractors (not just catastrophic risk)",
      "Statutory clarification that AI is a product subject to product liability, not a service or legal person",
      "Federal chatbot design standards focused on psychosocial harms, with enhanced protections for minors",
      "Tax incentives flipping the current capital-over-labor bias to reward worker retention and upskilling",
      "Right to cognitive liberty, expanded publicity rights, and firm limits on biometric surveillance",
      "International agreements to significantly limit and closely monitor recursive self-improvement, and red lines on autonomous weapons, with technical verification",
      "Upgraded antitrust enforcement targeting AI consolidation, lobbying transparency, and democratic ownership models",
    ],
    regulatoryPhilosophy:
      "Civil-society systems-change approach combining norms, laws, and product design. CHT explicitly rejects the framing that any single intervention can fix AI, arguing instead for layered pressure modeled on the campaigns against Big Tobacco and nuclear weapons. The philosophy treats the AI race itself -- the 'if I don't build it, someone else will' incentive structure -- as the root problem, and seeks to change the underlying paradigm rather than negotiate within it. Notably ecumenical: it endorses product liability (a market mechanism), antitrust reform (a structural mechanism), and international red lines (a treaty mechanism) as complementary rather than competing approaches.",
    strengths: [
      "The only proposal that explicitly addresses anthropomorphic chatbot design and psychosocial harms with concrete product-design standards, building on the GUARD Act and the California and Utah chatbot laws it cites",
      "Treating AI as a product subject to product liability is a legally elegant solution that leverages centuries of common-law accountability without requiring a new regulatory regime",
      "The norms-laws-design framework recognizes that legislation alone cannot move a multi-trillion-dollar industry, building in cultural and technical change as parallel levers",
      "Advances cognitive liberty and a right to think free from surveillance as new legal rights — the most ambitious rights framework in any AI proposal",
      "Whistleblower protections extending to all AI employees (not just those working on catastrophic risk) acknowledges that the people closest to harm have the greatest knowledge to surface it",
    ],
    weaknesses: [
      "A 36-page roadmap of principles is not legislation — CHT names a few first-step vehicles, such as the AI LEAD Act, the NO FAKES Act, and the AI Whistleblower Protection Act, but hedges on every hard tradeoff",
      "The 'AI is a product' framing collapses when applied to general-purpose foundation models — strict product liability would functionally ban open-source release and end academic research",
      "Calls for international limits on recursive self-improvement while offering no enforcement mechanism beyond moral suasion — the same mechanism that has failed to constrain frontier labs domestically",
      "The norms-laws-design theory of change is vague enough to be unfalsifiable — every advocacy outcome can be claimed as progress while the AI race accelerates regardless",
      "Sidesteps the question of who decides what 'humane' means — by substituting CHT's editorial judgment for democratic process, it risks the same paternalism it accuses tech companies of",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "primary",
        hyperscalers: "secondary",
        chips: "indirect",
      },
      base:
        "Product liability; engagement-driven design; capital expenditure",
      note:
        "Reaches the frontier through product liability and mandatory testing, and the app layer through design standards and duty of care for chatbots — the app layer is arguably the real target, since CHT's core objection is to engagement optimization rather than to model capability. The proposed tax flip, rewarding labor retention over capital expenditure, is a hyperscaler-incidence instrument attached to a consumer-protection agenda.",
    },
    chartPositions: {
      "enforcement-scope": { x: 75, y: 80 },
      "prevention-authority": { x: 50, y: 75 },
      "innovation-worker": { x: 75, y: 30 },
      "preemption-obligations": { x: 75, y: 25 },
    },
  },
  {
    slug: "ari-blueprint",
    name: "Americans for Responsible Innovation — Responsible Innovation at the Frontier: A Blueprint for Federal AI Governance",
    shortName: "ARI Blueprint",
    sponsor: "Americans for Responsible Innovation (principal author Iskandar Haykel)",
    year: "2026",
    introduced: "2026-08-06",
    instrument: "framework",
    sources: [
      {
        label: "Full blueprint (PDF)",
        url: "https://ari.us/wp-content/uploads/2026/08/26.08.06-Frontier-AI-Framework-FINAL.pdf",
        kind: "text",
      },
      {
        label: "ARI press release",
        url: "https://ari.us/americans-for-responsible-innovation-releases-framework-for-federal-ai-governance/",
        kind: "official",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "intervention",
    preemption: "opposes",
    color: "#0f766e",
    primaryFrame: "Government-set adequacy standards + government examination + a federal floor",
    oneLiner:
      "Would have the government set minimum safety standards, examine every covered developer directly, and hold emergency power to halt a model.",
    summary:
      "Published August 6, 2026 by Americans for Responsible Innovation, the advocacy group led by former congressman Brad Carson, the blueprint is a position paper rather than legislative text; ARI says statutory language will decide its position on any bill. It starts from a gap in the design the state frontier laws and the developers' own federal blueprints share: developers publish safety frameworks, but they write those frameworks themselves, can revise them at will, and nothing guarantees they are adequate. ARI's answer is three functions it calls inseparable. Standards: each covered developer publishes a framework addressing five statutory risk domains (chemical, biological, radiological, nuclear, and explosive threats; offensive cyber; automated AI R&D; harmful manipulation, including foreign influence operations; and autonomy, including misalignment and loss of control), and the regulator sets minimum adequacy standards on a fixed cycle; technical standards may relax as safety science advances, but the public is never exposed to lower safety margins than the previous cycle set. Assurance: the government examines every covered developer from the outset, both for compliance with its framework and for whether the framework is adequate, modeled on the Federal Reserve's standing supervision of the largest banks; accredited private verifiers may later share the compliance work, domain by domain and only once the regulator certifies enough capacity exists, but the adequacy judgment is never delegated. Transparency: confidential quarterly filings on the automation of AI research and development, with a material-change filing within four business days, adapted from the SEC's 10-Q and 8-K regime. Behind all three sits a residual emergency authority: named senior officials may halt development, internal deployment, or release, order mitigations, or recall a model, with orders lapsing after 72 hours unless the government asks a court to extend them. Coverage is deliberately narrow, reaching only developers that have trained a model at 10^26 operations and spent $100 million on training in the past year, and it includes internal use. Federal compliance satisfies a state requirement only where it covers the same conduct and is at least as protective, states may legislate above the floor, compliance confers no safe harbor, and the whole regime sunsets after nine years unless Congress reauthorizes it.",
    keyProvisions: [
      "Coverage: developers that have trained, or begun training, a model at 10^26 operations and have spent at least $100M on AI training in the past year; the regulator reviews the compute threshold on a fixed cycle and, with CAISI, should move to a capabilities-based definition; obligations reach internal as well as external deployment",
      "Published safety frameworks addressing five statutory risk domains (CBRNE, offensive cyber, automated AI R&D, harmful manipulation including foreign influence operations, and autonomy including loss of control), each stating how risk is evaluated and why that is sufficient, the thresholds that trigger mitigation, and when federal authorities are notified; a named accountable officer; frameworks filed with the regulator and published in a public catalog",
      "System cards with evaluation results published alongside public releases, and risk reports published on a regular basis after deployment",
      "Federal minimum adequacy standards reviewed on a fixed cycle, informed by developer practice, CAISI analysis, independent research, and examination findings, but set by the regulator alone; safety margins may never fall below the previous cycle's, and risk domains can be added but never removed",
      "Residual emergency authority, held only by named senior officials, to halt development, internal deployment, or release, order mitigations, or recall a model; orders take effect immediately, lapse after 72 hours unless the government petitions a court, and survive only on substantial evidence of present or imminent severe harm; frameworks must themselves state the conditions for stopping, and a disputed mitigation means a halt until the dispute is resolved",
      "Government assurance from day one: federal evaluation teams test models against the standards and each framework's thresholds, while a standing oversight team examines safety practices; incident reports, statutorily protected whistleblowers, and examiner findings can each trigger a for-cause examination",
      "Accredited independent verification organizations (IVOs) phased in only where the regulator certifies capacity: first government alone, then government plus a developer-chosen IVO, then a developer-chosen and a government-assigned IVO, with the government keeping a share of examinations in every domain and supervising IVOs on the PCAOB model",
      "Verifier independence: examination fees routed through a regulator-administered fund, a cap on any IVO's revenue from one developer, mandatory rotation of IVOs and government teams, revolving-door limits, and review of divergent assessments; IVOs lose liability protection once their examinations are load-bearing",
      "AI R&D automation disclosure: confidential quarterly filings and four-business-day material-change filings anchored on auditable measures such as the share of compute spent on autonomous work, with a statutory test of meaningful human oversight and review-sampling rates; public summaries only for the safety, evaluation, and oversight category; penalties for knowingly false statements or lost records, protection for good-faith corrections",
      "Preemption by compliance equivalence only: federal compliance satisfies a state requirement that covers the same conduct and is no more protective; states remain free to legislate above the floor, and compliance creates no immunity, safe harbor, or presumption against liability",
      "Nine-year sunset unless reauthorized, with staggered efficacy reviews of each function and a GAO review before expiry",
    ],
    regulatoryPhilosophy:
      "Supervision, not self-certification. ARI treats frontier labs the way bank regulators treat the largest banks: the government sets the standard, examines continuously, and never hands the final judgment to anyone else. Where the FRONTIER Act and Anthropic's text build oversight around private evaluators the developers retain, ARI makes the government the primary examiner from the start and treats a private verification market as something that may never emerge, writing the plan so that it works either way. Its central device is the ratchet: standards set by the regulator, informed but not authored by industry, that can only move up. It offers this as a bargain — tight obligations on a handful of developers, a federal floor rather than a ceiling, and a sunset — and presents clear, rules-based authority as the alternative to what it describes as the administration's current practice of preventing frontier releases on unspecified criteria.",
    strengths: [
      "Makes the adequacy of each developer's framework a government judgment that is never delegated, closing the gap the state laws leave open: a developer can comply perfectly with a framework too weak to matter",
      "The ratchet, under which standards cannot fall below the last cycle's and statutory risk domains cannot be removed, ends developers' ability to quietly revise their own safety commitments downward",
      "Does not depend on a private verifier market existing, and when one does, guards it against capture with pooled fees, revenue caps, rotation, revolving-door limits, and no immunity for verifiers whose work is load-bearing, the reverse of the FRONTIER Act's IVO liability shield",
      "The most detailed treatment of AI R&D automation on the map: auditable measures, a test of meaningful human oversight, and a four-business-day clock for material changes, aimed at the capability most likely to outrun any fixed review cycle",
      "Bounds the emergency power tightly: named officials, a 72-hour default lapse, and a substantial-evidence standard, with the conditions for stopping written into each developer's own framework in advance",
      "The most state-protective federal frontier design: a floor rather than a ceiling, no safe harbor from state liability, and a nine-year sunset",
    ],
    weaknesses: [
      "A blueprint, not a bill: it leaves open which agency holds which function, the size of penalties, and any deadline for reporting incidents, and ARI reserves its position on any actual legislation",
      "Requires the government to examine every covered developer across five risk domains from day one, a workforce that does not exist today; it points to national-lab hiring and pay authorities but identifies no funding source",
      "Emergency orders take effect immediately on an executive official's finding and can stay in force through expedited litigation, the kind of executive power over model releases that critics of the current administration's interventions object to",
      "Requiring both 10^26 operations and $100M in training spend leaves out efficient or smaller developers whose models approach frontier capability until the regulator revises the threshold",
      "The 'harmful manipulation' domain, which includes influence operations, is less well defined than the others and invites First Amendment challenges",
      "Compliance-equivalence preemption gives developers little relief from a state patchwork, since any state can still legislate above the floor, removing the main incentive the industry has to support federal law",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "none",
        hyperscalers: "none",
        chips: "none",
      },
      base:
        "Developers that have trained a model at 10^26 operations and spent at least $100M on AI training in the past year",
      note:
        "Falls entirely on the handful of frontier developers and reaches into their internal research pipelines through the R&D disclosure regime. Developers pay examination fees once private verifiers arrive, routed through a regulator-administered fund; the larger cost, a permanent federal examination workforce, falls on the government, and the blueprint does not say how it would be paid for.",
    },
    chartPositions: {
      "enforcement-scope": { x: 22, y: 85 },
      "prevention-authority": { x: 82, y: 80 },
      "innovation-worker": { x: 8, y: 55 },
      "preemption-obligations": { x: 85, y: 18 },
    },
    contrast: {
      slug: "frontier-act",
      title: "Who does the checking",
      body: "ARI's blueprint and the FRONTIER Act start in the same place, published frameworks at the 10^26 frontier with internal use covered, and both add someone outside the developer who judges whether its mitigation is adequate, plus an executive power to stop a model in an emergency. They split on who that someone is. The FRONTIER Act hands ongoing assessment of its largest developers to federally licensed private verifiers from the start and shields them from suit over the models they assess. ARI keeps all examination in government hands until the regulator certifies that a private market can carry it, phases verifiers in domain by domain while the government keeps a share of the work and sole authority over adequacy, and warns that 'there could be nothing worse for frontier AI safety than a robust IVO market that enjoys immunity from its own negligent conduct.' The emergency powers differ in duration: FRONTIER's Commerce Secretary issues 45-day provisional and 90-day renewable orders, while ARI's lapse after 72 hours unless a court extends them. And on the states they point in opposite directions: FRONTIER as introduced permanently preempts state transparency, auditing, and incident-reporting rules on catastrophic risk for every AI developer (its November 2.0 draft turns this into a floor), while ARI lets federal compliance satisfy only state requirements that are no stricter, leaves states free to go further, and sunsets itself after nine years.",
    },
  },
  {
    slug: "warner",
    name: "Sen. Mark Warner — Comprehensive AI Legislative Agenda",
    shortName: "Warner",
    sponsor:
      "Sen. Mark Warner, Vice Chairman of the Senate Intelligence Committee (earlier workforce bills with Sens. Hawley and Rounds)",
    year: "2026",
    introduced: "2026-07-21",
    instrument: "bill",
    sources: [
      {
        label: "SAFE AI Act bill text (PDF)",
        url: "https://www.warner.senate.gov/wp-content/uploads/2026/07/SAFE-AI-Act.pdf",
        kind: "text",
      },
      {
        label: "AI AGENT Act bill text (PDF)",
        url: "https://www.warner.senate.gov/wp-content/uploads/2026/07/AI-AGENT-v260721.pdf",
        kind: "text",
      },
      {
        label: "A Framework for America's AI Future: agenda booklet (PDF)",
        url: "https://www.warner.senate.gov/wp-content/uploads/2026/07/FINAL-AI-Framework-Booklet.pdf",
        kind: "official",
      },
      {
        label: "Press release rolling out the agenda (Jul 21, 2026)",
        url: "https://www.warner.senate.gov/newsroom/press-releases/warner-rolls-out-comprehensive-ai-legislative-agenda-focused-on-responsible-innovation-workers-and-national-security/",
        kind: "official",
      },
      {
        label: "Secure AI Development Act bill text (PDF)",
        url: "https://www.warner.senate.gov/wp-content/uploads/2026/07/BAG26E21.pdf",
        kind: "text",
      },
    ],
    themes: ["frontier-safety", "economic", "infrastructure", "child-safety"],
    oversight: "verification",
    preemption: "silent",
    color: "#0284c7",
    primaryFrame: "Responsible innovation across four pillars",
    oneLiner:
      "Six bills, with a seventh to be reintroduced, covering data center disclosure, help for displaced workers, consumer AI agents, and government access to frontier models 21 days before release.",
    summary:
      "Rolled out July 21, 2026, Warner's agenda is the most legislatively dense package any single member of Congress has put behind AI — seven bills (six new, plus a reintroduced financial-risk bill) organized around four stated priorities: building AI infrastructure responsibly, promoting competition and safety, preparing workers for economic disruption, and strengthening America's national security advantage. The framing is explicitly anti-tradeoff: \"Artificial intelligence will reshape nearly every aspect of our economy and society. The only question is whether Congress is going to help shape that future or spend the next decade scrambling to catch up.\" On infrastructure, the Data Center Tax Accountability and Disclosure Act forces large AI data centers to publish energy, water, emissions, and backup generation data, and denies them bonus depreciation unless they reach LEED Gold or Platinum certification. A separate National Workforce Transition Fund Act disallows bonus depreciation on AI data center property outright for five years and sends that money to a temporary fund for displaced workers. On competition and safety, the AI AGENT Act builds a rights-and-duties regime for consumer-facing AI agents accessing major platforms, and the SAFE AI Act bans federal procurement of models that generate CSAM or non-consensual intimate imagery while creating private remedies for survivors. On national security, the Secure AI Development Act (S. 5061) is a binding pre-release regime: providers must give the NSA's AI Security Center access to a frontier model, including its weights, at least 21 days before putting it into commerce, and must register it in a public NIST registry, with Attorney General enforcement and fines of at least $100,000 a day. It also creates an Artificial Intelligence Risk Board at NIST to define dangerous capabilities, and a voluntary, aviation-style database for AI security incidents. Warner's September bill, S. 5576, expands this access model into a full risk-management regime. The agenda builds on Warner's earlier workforce measures — the AI-Related Job Impacts Clarity Act with Sen. Hawley, the Economy of the Future Commission with Sen. Rounds, and the Investing in American Workers Act — converting what had been a data-and-commission strategy into a full regulatory program.",
    keyProvisions: [
      "Data Center Tax Accountability and Disclosure Act: mandatory public disclosure of energy consumption, water usage, emissions, and backup generation by large AI data centers, with bonus depreciation available only to data centers that reach LEED Gold or Platinum certification (backed by the Chesapeake Bay Foundation, Sierra Club, and Virginia League of Conservation Voters)",
      "National Workforce Transition Fund Act: disallows bonus depreciation on AI data center property for five years and transfers the money to a temporary fund, run by a Labor Department-led board, for worker retraining, individual training accounts, employer retention grants, tuition assistance, workforce data modernization, and pilot programs — an explicit pay-for linking AI infrastructure subsidies to AI displacement",
      "AI AGENT Act (Artificial Intelligence Access, Gatekeeper Exchange, and Nondiscriminatory Transfer Act): establishes rights and responsibilities for consumer-facing AI agents, permitting trusted agents to access major platforms while requiring them to act in the user's interest, secure personal data, and meet privacy and cybersecurity standards; directs NIST to write the technical standards and creates an FTC registry",
      "SAFE AI Act (Safeguarding Against Fabricated Exploitation Through Artificial Intelligence Act): NIST-led testing of AI models, a ban on federal procurement of systems that generate child sexual abuse material or non-consensual intimate images, prohibition of circumvention software, and private legal remedies for survivors",
      "Secure AI Development Act (S. 5061): providers must give the NSA AI Security Center access to a frontier model, weights included, at least 21 days before release and register it in a public NIST registry; Attorney General enforcement with fines of at least $100,000 per day and a 7-day cure; a NIST Artificial Intelligence Risk Board to define high-risk capabilities and best practices; and a voluntary AI security incident database modeled on aviation reporting",
      "Financial Artificial Intelligence Risk Reduction Act (bipartisan reintroduction, since filed as S. 5358): directs FSOC to coordinate on AI risks to financial stability and requires SEC rules on AI governance and testing",
      "PHD Talent Act: expands undergraduate-to-doctoral pathways in AI, cybersecurity, semiconductors, and quantum computing (endorsed by Virginia Tech, Purdue, UVA, and the Southeastern Universities Research Association)",
      "AI-Related Job Impacts Clarity Act (with Sen. Hawley): quarterly disclosures from publicly traded companies and federal agencies to the Bureau of Labor Statistics on AI-driven layoffs, hires, unfilled positions, and retraining, each tagged with NAICS codes, with rulemaking authority to extend reporting to large private companies",
      "Economy of the Future Commission Act (S.4046, with Sen. Rounds): a bipartisan commission of 10 congressionally appointed voting members plus 4 nonvoting agency deputies, with subpoena power, required to deliver 5- and 10-year AI employment projections by 6-digit NAICS code within 7 months and consensus legislative recommendations within 13 months",
      "Investing in American Workers Act: employer tax credits for worker training",
      "Bipartisan letter led by Sens. Kelly, Warner, and Hawley (with Banks, Hassan, Kaine, Hickenlooper, Young, and Rounds) urging BLS and Census to add AI questions to the CPS, JOLTS, and the National Longitudinal Survey",
    ],
    regulatoryPhilosophy:
      "Regulate the seams, and reach the models through national security. Warner's agenda declines both a licensing agency and preemption of the states. Most of it attaches obligations at the points where AI touches something Congress already regulates: the tax code (bonus depreciation for data centers), federal procurement (the CSAM and NCII ban), platform access (the agent registry), financial market integrity, immigration and education pipelines, and classified national security infrastructure. The pay-for structure is the tell — withdrawing a tax subsidy for AI infrastructure funds the retraining of the workers that infrastructure displaces, making the agenda internally financed rather than dependent on new revenue. The frontier models themselves are reached through the Intelligence Committee's lens: the Secure AI Development Act makes pre-release access for the NSA mandatory, but treats the danger as a national-security and supply-chain problem, leaving incident reporting voluntary and creating no agency that can block a release.",
    strengths: [
      "Seven bills spanning tax, procurement, competition, workforce, education, financial regulation, and national security make this the broadest legislative agenda from any single member — it addresses infrastructure, environment, and security gaps that most AI proposals in this landscape leave entirely blank",
      "Withdrawing data center bonus depreciation for five years and dedicating the money to worker transition is the rare AI worker proposal that identifies its own funding source, avoiding the unfunded-aspiration problem that afflicts the Kelly Horizon Fund and most commission-based approaches",
      "Mandatory data center disclosure of energy, water, and emissions is the most concrete response yet to the environmental footprint of AI infrastructure, an area this landscape otherwise treats only glancingly",
      "The AI AGENT Act anticipates a market structure problem before it hardens — whether platforms can exclude third-party agents — rather than litigating it a decade later, and pairs it with NIST standards and an FTC registry instead of a new regulator",
      "The procurement lever in the SAFE AI Act is enforceable without new regulatory machinery: the federal government simply declines to buy, which sidesteps the constitutional and administrative fights that a content mandate would trigger",
      "The Secure AI Development Act gives the NSA a mandatory 21-day look at every frontier model before release, enforced by daily fines, and Warner's Intelligence Committee position gives it credibility on classified testing and adversary supply chain threats that a non-committee sponsor could not claim",
    ],
    weaknesses: [
      "Seven separate bills across at least five committees of jurisdiction is a strategy for producing press releases, not laws — the agenda has no vehicle, no floor path, and no named Republican co-sponsors on the new measures, and its most substantive pieces will die in committee separately",
      "Pre-release access is not pre-release approval: the NSA gets 21 days with a frontier model but no power to stop its release, so the agenda can detect a catastrophic capability without being able to act on it",
      "Voluntary incident reporting modeled on aviation misreads the analogy — aviation's system works because the NTSB has subpoena power, mandatory accident reporting, and grounding authority, none of which the incident database provides",
      "Conditioning tax benefits on LEED certification invites exactly the compliance theater the data center industry has already perfected with renewable energy credits and water-use accounting, letting firms claim standards while shifting environmental costs onto host communities and ratepayers",
      "The agenda is silent on federal preemption, the deepest fault line in AI policy, which is a choice that allows Warner to avoid alienating either state attorneys general or the industry but leaves the central jurisdictional question unresolved",
      "Warner's earlier workforce package remains what it always was — a commission that will spend 13 months studying displacement while it happens, and quarterly corporate self-reports that companies will game by classifying AI-driven layoffs as ordinary restructuring",
      "For a package built on disclosure and accountability, exempting the Economy of the Future Commission from FACA and FOIA is a conspicuous carve-out from the transparency the agenda demands of everyone else",
    ],
    layers: {
      incidence: {
        frontier: "secondary",
        apps: "secondary",
        hyperscalers: "primary",
        chips: "none",
      },
      base:
        "Data center bonus depreciation, disallowed for five years and otherwise conditioned on LEED certification",
      note:
        "The clearest hyperscaler-incidence proposal in the landscape, and one of the few that names its base precisely. Disallowing bonus depreciation on AI data center property and dedicating the money to worker transition assesses the layer that owns the buildings and the machines. The AI AGENT Act reaches the app and platform layer through gatekeeper access rules, and mandatory NSA pre-release access reaches the frontier, but the money comes from capacity.",
    },
    dataCenter: {
      posture: "conditional",
      addresses: [
        "electricity",
        "water",
        "air-noise",
        "tax",
      ],
      decisionMaker:
        "The federal tax code, through conditioned and suspended depreciation",
      summary:
        "The most precisely engineered instrument aimed at data centers. Mandatory public disclosure of energy, water, emissions, and backup generation, with bonus depreciation tied to LEED Gold or Platinum certification — and, in a companion bill, suspended for five years with the money dedicated to the workers the infrastructure displaces.",
    },
    chartPositions: {
      "enforcement-scope": { x: 72, y: 68 },
      "prevention-authority": { x: 80, y: 58 },
      "innovation-worker": { x: 70, y: 65 },
      "preemption-obligations": { x: 65, y: 28 },
    },
  },
  {
    slug: "warner-s5576",
    name: "Artificial Intelligence Risk Management and Security Act of 2026 (S. 5576)",
    shortName: "AI Risk Management and Security Act",
    sponsor: "Sens. Mark Warner (D-VA), Brian Schatz (D-HI), and Andy Kim (D-NJ)",
    year: "2026",
    introduced: "2026-09-29",
    instrument: "bill",
    sources: [
      {
        label: "Bill text (S. 5576, introduced)",
        url: "https://www.govinfo.gov/content/pkg/BILLS-119s5576is/html/BILLS-119s5576is.htm",
        kind: "text",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "verification",
    preemption: "silent",
    color: "#3f6212",
    primaryFrame: "Mandatory federal standards + pre-release model access",
    oneLiner:
      "Would create an AI Safety Board to propose mandatory standards and require developers to give it access to frontier models 45 days before release.",
    summary:
      "Introduced September 29, 2026 and referred to the Commerce Committee, S. 5576 was put up for passage by unanimous consent the same day, and Sen. Ted Cruz objected, saying Congress must not legislate on AI 'hastily or in a closed manner.' The bill creates a permanent Artificial Intelligence Safety Board within Commerce. Its government members come from NIST, Commerce, CISA, the NSA, and Treasury, and they sit alongside outside technical experts, some unaffiliated with AI developers and some affiliated, plus evaluation and consumer-protection specialists, all cleared to the Top Secret/SCI level and briefed by the intelligence community. Within 90 days the Board must propose standards: a process for deciding which capabilities pose a serious risk to national security, economic security, or public safety; risk metrics that cover unreleased checkpoints; formats for model cards; cybersecurity, insider-risk, and resourcing recommendations; and security controls for evaluation environments, including real-time monitoring and prompt termination of any evaluation in which a model escapes its controls. The Secretary must adopt them by rule within 30 days, and compliance is mandatory, enforced by civil penalties of up to $250,000 per violation per day and injunctions sought by the Attorney General. Every frontier developer must give the Board access to a model, including its weights, at least 45 days before release, and must file a Model Safety Plan for each model it creates, substantially modifies, or uses to train or evaluate others. Developers and providers of frontier models, and critical-infrastructure operators that use AI in industrial controls, must report confirmed safety or security incidents within 30 days, or 72 hours if they threaten national security, critical infrastructure, or public safety, into a NIST–CISA database that also tracks recurring flaws across models. NIST must also develop an agentic AI profile of its risk management framework and a common template for documenting AI agents. The bill expands Warner's July Secure AI Development Act (S. 5061), which gave the NSA 21 days of pre-release access, into a full standards-and-enforcement regime.",
    keyProvisions: [
      "Permanent Artificial Intelligence Safety Board in Commerce: members selected by NIST, Commerce, CISA, the NSA, and Treasury, plus nongovernmental experts both unaffiliated with and affiliated with developers; Top Secret/SCI clearances; public conflict-of-interest disclosures; staffed by CAISI",
      "Board standards due within 90 days and adopted by the Secretary by rule within 30 days: risk-capability evaluations, metrics covering unreleased checkpoints, model card formats, cybersecurity and insider-risk controls, and secure evaluation environments with real-time monitoring and termination conditions",
      "Mandatory compliance with adopted standards; civil penalties up to $250,000 per violation, each day a separate violation; Attorney General suits for injunctions",
      "Developers must give the Board access to each frontier model, including weights, configuration files, and runtimes, at least 45 days before release",
      "Model Safety Plan for every model a developer creates, substantially modifies, or uses to train or evaluate other models, with a capabilities and risk assessment, mitigations, and a responsible officer, filed with Commerce",
      "Mandatory incident reports within 30 days, or 72 hours for imminent threats, from frontier developers and providers and from critical-infrastructure operators using AI in operational technology, covering incidents during development, testing, and red-teaming as well as deployment",
      "Public NIST–CISA database of AI safety and security incidents with a catalog of recurring AI flaws across models and providers",
      "Secure test beds at the NSA and the national laboratories, available on a cost-recovery basis for pre-deployment testing",
      "International agreements on joint testing, regulatory reciprocity, and incident information sharing",
      "NIST agentic AI profile and common assurance template for AI agents within 18 months",
    ],
    regulatoryPhilosophy:
      "Government sees the model before the public does. Where most frontier proposals rely on developers publishing their own assessments, S. 5576 gives a federal board the model itself, weights included, 45 days before release, and makes the board's standards binding. It is built from the national-security side of government — NSA, CISA, and cleared experts with access to classified threat intelligence — and treats frontier AI as a security problem to be managed by people who can see both the models and the threats. It stops short of a release gate: the board evaluates and sets standards, but nothing in the text authorizes it to block a release once the 45 days have passed.",
    strengths: [
      "The 45-day pre-release access to weights is the most direct government look at unreleased models of any introduced bill on the map",
      "Standards adopted by the board are mandatory, with daily penalties, rather than voluntary guidance",
      "Incident reporting reaches development, training, testing, and red-teaming, not only deployment, and extends to critical-infrastructure operators using AI in industrial controls",
      "Tracking recurring flaws across models and providers treats AI failures the way aviation and cybersecurity treat systemic defects",
      "Secure-evaluation-environment standards, including termination conditions, respond directly to the risk of a model escaping its test environment",
    ],
    weaknesses: [
      "The frontier model definition turns on whether a model 'exhibits or could be modified to exhibit' high performance at dangerous tasks, with no compute or revenue threshold, so coverage is uncertain until the board defines it",
      "Access 45 days before release is not a gate: the bill gives the board no power to delay or block a model it finds dangerous",
      "Ninety days for the board to produce a full suite of technical standards, and thirty for the Secretary to adopt them by rule, is an implausible timeline",
      "Board members include experts affiliated with AI developers, which invites capture of a body whose standards bind those developers",
      "Silent on preemption, so it would layer onto California and New York frontier laws rather than settle the federal-state question",
      "Introduced without Republican cosponsors and blocked on its first unanimous-consent request",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "none",
        hyperscalers: "secondary",
        chips: "none",
      },
      base:
        "Developers of frontier models defined by dangerous capability rather than compute, plus providers of those models for incident reporting",
      note:
        "Standards, pre-release access, and safety plans fall on frontier developers. Incident reporting extends to anyone who provides a frontier model, which pulls in the hyperscalers that host them, and to critical-infrastructure operators using AI in industrial controls — a category outside the four industry layers entirely. App companies built on frontier models are untouched unless they provide the model themselves.",
    },
    chartPositions: {
      "enforcement-scope": { x: 30, y: 80 },
      "prevention-authority": { x: 85, y: 80 },
      "innovation-worker": { x: 10, y: 45 },
      "preemption-obligations": { x: 70, y: 15 },
    },
    contrast: {
      slug: "wh-si-accord",
      title: "September 29: a voluntary accord and a mandatory board",
      body: "The White House's superintelligence order and its accord with frontier AI executives date from September 29, 2026, the day Warner, Schatz, and Kim introduced S. 5576 and asked the Senate to pass it by unanimous consent. The accord asks companies to monitor their own models and choose their own auditors, binding no one. The bill would hand a federal board the models themselves, weights included, 45 days before release, and make its security and evaluation standards enforceable at $250,000 a day. Cruz's objection kept the voluntary approach as the only one in force.",
    },
  },
  {
    slug: "cantwell",
    name: "Sen. Maria Cantwell — Comprehensive Governance Framework for Safe and Secure Frontier AI",
    shortName: "Cantwell",
    sponsor: "Sen. Maria Cantwell (D-WA), Commerce Committee Ranking Member",
    year: "2026",
    introduced: "2026-10-07",
    instrument: "framework",
    sources: [
      {
        label: "Principles for Safe and Secure American AI (PDF)",
        url: "https://www.commerce.senate.gov/wp-content/uploads/2026/10/AI-Safety-Principles-10.5-v2.pdf",
        kind: "text",
      },
      {
        label: "Commerce Committee press release",
        url: "https://www.commerce.senate.gov/press/dem/release/cantwell-outlines-comprehensive-governance-framework-for-safe-and-secure-frontier-ai/",
        kind: "official",
      },
    ],
    themes: ["frontier-safety", "economic", "child-safety", "rights"],
    oversight: "intervention",
    preemption: "silent",
    color: "#ca8a04",
    primaryFrame: "Enforced federal safety standards + audit gate",
    oneLiner:
      "Calls for federal safety standards for frontier models, with no release until an independent audit confirms a model meets them.",
    summary:
      "An October 2026 framework from the top Democrat on the Senate Commerce Committee, which holds jurisdiction over NIST and most federal AI legislation. Built on six principles, it calls for NIST, with other federal agencies, to set clear, measurable, risk-based safety standards for frontier systems that could cause catastrophic harm — AI-enabled cyberattacks, CBRN threats, loss of human control, and self-improving or autonomous agents escaping secure testing environments — and states that covered models should not be released until an independent audit confirms they meet those standards. Around that gate it builds continuous government and independent stress-testing, financial-statement-style audits of developers, investor-style plain-language risk disclosure, prompt incident reporting, whistleblower protection, and preserved civil and criminal liability for foreseeable harms. It pairs the safety regime with public-private partnerships (defensive AI, industry-contributed compute and tools for smaller entities, public-interest compute), social-harm protections (child safety, company-funded worker training, human oversight and recourse in consequential decisions), and a global pillar of allied standards, ISO/IEC leadership, a U.S.–China AI crisis channel, and export controls. It is a statement of principles rather than bill text.",
    keyProvisions: [
      "NIST, with other agencies, sets clear, measurable, risk-based federal safety standards for frontier systems that could cause catastrophic harm, with heightened oversight for dangerous or self-improving systems and specialized standards for open-source models",
      "Covered models should not be released until an independent audit confirms they meet federal standards — audit firms examine developers the way outside auditors examine financial statements",
      "Continuous government and independent stress-testing, including verifying that systems halt self-modification that bypasses safety controls, monitoring, or human oversight",
      "Investor-style plain-language disclosure of material safety and security risks, prompt incident reporting (loss of control over agents, dangerous cyber capabilities, safeguard failures, unsafe recursive self-improvement), and whistleblower protection",
      "Developers remain liable under civil and criminal law for foreseeable harms their design, deployment, modification, or failure to implement reasonable safeguards materially contributes to",
      "Social-harm pillar: child safety over addictive design, AI companies help fund apprenticeships and worker training, and transparent, fair, human-overseen consequential decisions with a right to challenge — naming AI-assisted prior authorization such as CMS's WISeR model",
      "Global pillar: allied standards alignment, ISO/IEC leadership, secure incident sharing among allies, a Soviet-era-style 'red phone' crisis channel with China, and export controls limiting access to countries that uphold U.S.-led safety standards",
    ],
    regulatoryPhilosophy:
      "Licensing-adjacent prevention without a new licensing agency. Cantwell keeps NIST, working with DOE, DOD, and NSA, as the standard-setter, and relies chiefly on a private audit profession on the financial-reporting model, alongside government and independent experts who stress-test models, including in secure facilities — but makes the audit a precondition of release — which, if legislated, would be the hardest pre-deployment gate on this map short of Sanders's moratorium. The disclosure model is securities law rather than the SB 53 / RAISE transparency-report model: material risks in plain language, with liability left fully intact rather than traded for safe harbors. The framework is silent on preemption, the question the rest of the federal debate is organized around, though Cantwell has publicly opposed the preemption language in the Senate Thune–Klobuchar draft.",
    strengths: [
      "The only federal proposal on the map that makes an independent audit a precondition of release rather than a post-release disclosure — the OpenAI Blueprint's CAISI only recommends, and GAAIA has no evaluation gate at all",
      "Preserves civil and criminal liability for foreseeable harms instead of trading it for compliance safe harbors, so the audit regime adds to accountability rather than replacing it",
      "The financial-audit and investor-disclosure analogies import mature institutions — a regulated audit profession and a materiality standard — instead of inventing new ones",
      "Takes open-source models seriously with dedicated standards rather than either exempting them or treating them as closed models",
      "The global pillar is unusually concrete: allied incident-sharing, ISO/IEC standards leadership, and a U.S.–China crisis channel address cross-border failure modes that domestic proposals ignore",
      "Comes from the Commerce Committee's ranking member, the committee through which most federal AI legislation must pass",
    ],
    weaknesses: [
      "A framework of 'shoulds', not bill text — 'covered models' is never defined, so the threshold that determines who faces the release gate is left blank",
      "The framework is silent on preemption, the axis on which every other federal proposal is negotiated; Cantwell has separately opposed the preemption in the Thune–Klobuchar draft, but the framework itself does not say whether its standards would be a floor for state law",
      "Relies on a private audit industry that does not yet exist at the needed scale and that will be paid by the companies it audits — the same independence problem financial auditing has never fully solved",
      "Worker provisions are thin: companies 'help fund' training and are 'incentivized' to improve rather than eliminate jobs, with no revenue mechanism, no safety net expansion, and no displacement measure",
      "Says nothing about data centers, energy, or water — the infrastructure fight that has become the most locally salient AI issue",
      "The public-private partnership pillar asks leading AI companies to contribute compute and tools voluntarily, a soft obligation sitting beside hard ones",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "secondary",
        hyperscalers: "none",
        chips: "secondary",
      },
      base:
        "Undefined 'covered models' capable of catastrophic harm; deployers in consequential decisions; export controls",
      note:
        "Standards, the pre-release audit, disclosure, incident reporting, and liability all assess the frontier developer, though the absence of a covered-model threshold means the size of that base is not yet knowable. The consequential-decisions provisions — transparency, human oversight, and recourse in employment, health care, and credit — reach whoever deploys the system, which is the app layer and enterprise adopters, and name a federal program (CMS's WISeR prior-authorization model) as a deployer. Export controls conditioned on recipients upholding U.S. safety standards reach the chip layer, as in the OpenAI Blueprint. Nothing touches the hyperscalers.",
    },
    chartPositions: {
      "enforcement-scope": { x: 50, y: 85 },
      "prevention-authority": { x: 88, y: 93 },
      "innovation-worker": { x: 50, y: 55 },
      "preemption-obligations": { x: 88, y: 35 },
    },
    contrast: {
      slug: "openai-blueprint",
      title: "Cantwell vs. the OpenAI Blueprint",
      body: "Both frameworks target the same catastrophic risks — cyber, CBRN, loss of control, and recursive self-improvement — and both endorse independent audits, incident reporting, whistleblower protection, and export controls. They split on the one question that decides whether oversight has teeth: who can stop a release. The Blueprint gives CAISI a mandatory pre-release evaluation that can only recommend, and lets developers ship if CAISI misses a deadline. Cantwell holds that covered models should not be released until an independent audit confirms they meet NIST standards. They split again on the price: the Blueprint makes preemption of state frontier-safety law the payoff for accepting federal rules, while Cantwell's framework never mentions preemption at all.",
    },
  },
  {
    slug: "thune-klobuchar",
    name: "Thune–Klobuchar–Cruz Frontier AI Safety Bill (Senate draft)",
    shortName: "Thune–Klobuchar",
    sponsor:
      "Senate Majority Leader John Thune (R-SD), Sen. Amy Klobuchar (D-MN), and Commerce Chair Ted Cruz (R-TX)",
    year: "2026",
    introduced: "2026-07-30",
    instrument: "draft-bill",
    sources: [
      {
        label: "Punchbowl News: Thune's AI plan clashes with Anthropic (Jul 30, 2026)",
        url: "https://punchbowl.news/article/tech/thune-anthropic/",
        kind: "reporting",
      },
      {
        label: "Semafor: bipartisan AI safety bill gains momentum (Sep 10, 2026)",
        url: "https://www.semafor.com/article/09/10/2026/bipartisan-ai-safety-bill-gains-momentum-on-the-hill",
        kind: "reporting",
      },
      {
        label: "Reuters (via The Star): negotiators consider requiring AI firms to mitigate major risks",
        url: "https://www.thestar.com.my/tech/tech-news/2026/09/12/us-senate-negotiators-consider-requiring-ai-firms-to-mitigate-known-major-risks",
        kind: "reporting",
      },
      {
        label: "Nextgov: lawmakers clash on safety testing language",
        url: "https://www.nextgov.com/artificial-intelligence/2026/09/lawmakers-clash-safety-testing-language-development-ai-legislation-people-familiar-say/415948/",
        kind: "reporting",
      },
      {
        label: "Reuters (via The Star): senators weigh requiring AI giants to commit to preventing catastrophe (Sep 15, 2026)",
        url: "https://www.thestar.com.my/tech/tech-news/2026/09/15/us-senators-weigh-requiring-ai-giants-to-commit-to-preventing-catastrophe",
        kind: "reporting",
      },
      {
        label: "Semafor: bipartisan AI safety talks stall out in Senate (Sep 29, 2026)",
        url: "https://www.semafor.com/article/09/29/2026/bipartisan-ai-safety-talks-stall-out-in-senate",
        kind: "reporting",
      },
      {
        label: "Tech Policy Press: September 2026 roundup, on the advocacy groups' letter",
        url: "https://www.techpolicy.press/september-2026-us-tech-policy-roundup",
        kind: "reporting",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "intervention",
    preemption: "seeks",
    color: "#7c2d12",
    primaryFrame: "Duty of care + federal authority to block unsafe releases",
    oneLiner:
      "Reported to impose a duty of care for catastrophic risks, let the government block some models subject to court challenge, and preempt state laws on the same risks; the text is unpublished.",
    summary:
      "A bipartisan Senate frontier-safety bill negotiated through the summer of 2026 by the Majority Leader, the Commerce Committee chair, and Sen. Klobuchar, building on the Thune–Klobuchar AI Research, Innovation, and Accountability Act that cleared committee in the previous Congress but organized around catastrophic risk rather than that bill's risk-tiered transparency. The text has not been published or introduced; draft language circulated to stakeholders in mid-September, and its provisions are known from reporting. As reported, it would impose a legal duty of care on frontier developers to manage catastrophic risks — cyberattacks, biological and nuclear weapons, and loss of control — require them to promptly notify the Commerce Department of significant capability advances, and have developers test their own models and present the results to the Commerce Secretary, who in some accounts would approve deployment. Punchbowl reported in July that the government could go to court to block models whose developers fail their risk-management duties, with Commerce holding the injunction power. In September Reuters reported that companies could challenge a decision to block a release in federal court, and that how much power the government would have was still being negotiated. It would preempt state laws on the same catastrophic risks. Talks stalled in late September: Cruz said any markup would have to wait for the lame duck, Klobuchar blamed the President's 'opposition to common-sense, bipartisan guardrails,' Ranking Member Cantwell opposed both the self-testing model and the preemption language, and a coalition of researchers and 19 advocacy groups wrote to Senate leaders objecting to the draft. Democrats then won control of the Senate in the November 3 elections, so in January Thune and Cruz lose the leadership and committee posts that were the draft's main asset, and Cantwell is in line to chair Commerce.",
    keyProvisions: [
      "Legal duty of care on frontier developers to manage catastrophic risks, including cyberattacks, biological and nuclear weapons, and loss of control",
      "Prompt notification to the Commerce Department of significant capability advances in frontier models",
      "Developers test their own models and present the results to the Commerce Secretary; Klobuchar describes developers working 'with government experts to verify and test models'",
      "As reported in July, the government could seek a court injunction blocking a model whose developer has failed its risk-management duties; as reported in September, companies could challenge a blocking decision in federal court, with the extent of the government's power still under negotiation",
      "Preemption of state laws on catastrophic AI risk, establishing a single national standard — scope contested in negotiations",
      "Text unpublished and not introduced as of early December 2026; any committee markup was deferred to the post-election lame duck",
    ],
    regulatoryPhilosophy:
      "Liability-backed prevention through the courts. Rather than build a licensing agency, the draft, as reported, converts catastrophic-risk management into a legal duty and gives the Commerce Department a judicial route to stop a release when that duty is breached, though negotiators had not settled how far that power would go. The design keeps the test in the developer's hands and puts the brake in a judge's — a structure Cruz has defended against proposals that would concentrate authority in Commerce itself. Preemption is the price of the federal duty, following the trade most federal frontier proposals now make: a real national obligation in exchange for displacing state law on the same risks.",
    strengths: [
      "Negotiated by the Majority Leader and the Commerce chair with a senior Democrat, the most senior bipartisan backing any frontier-safety text has had in the Senate",
      "A duty of care creates liability at the design stage rather than only after harm, reaching decisions made before a model ships",
      "Gives the government a real, if judicial, mechanism to stop an unsafe release — something the June executive order expressly forecloses and the White House accord never contemplates",
      "Capability-advance notification gives Commerce early warning without requiring it to run its own evaluations of every model",
      "Judicial review of blocking decisions answers the due-process objection that sank broader licensing proposals",
    ],
    weaknesses: [
      "The text is unpublished — the public, and most of Congress, are evaluating a bill they cannot read, and every provision here is reported rather than verified",
      "Self-testing keeps the evaluation in the hands of the developer whose release is at stake; Cantwell's alternative, testing by national-lab scientists before deployment, has not been adopted, according to reporting",
      "A court injunction is a slow brake for a fast risk: Commerce must first establish that a developer failed its obligations, and litigation runs on a timeline frontier releases do not",
      "Preempting state catastrophic-risk laws would displace California and New York's frontier statutes in exchange for a federal duty whose content is still being negotiated — the weak federal standard Cantwell warned against",
      "Stalled before the election, and the election cost its Republican sponsors the Senate majority; with Democrats taking control in January, it is unlikely to survive into the next Congress in this form",
      "Reported scope is catastrophic risk only — no workers, children, consumers, or copyright",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "none",
        hyperscalers: "none",
        chips: "none",
      },
      base:
        "Frontier developers (threshold not yet public)",
      note:
        "Every reported obligation — the duty of care, capability notification, self-testing, and exposure to an injunction — attaches to whoever trains the frontier model, so the incidence is pure frontier layer, including the labs inside hyperscaler parents. What the reporting does not reveal is the coverage threshold, which determines whether the duty reaches three companies or thirty. Preemption is the transfer in the other direction: removing state frontier laws relieves the same layer of obligations it already carries.",
    },
    chartPositions: {
      "enforcement-scope": { x: 22, y: 78 },
      "prevention-authority": { x: 90, y: 78 },
      "innovation-worker": { x: 10, y: 70 },
      "preemption-obligations": { x: 72, y: 78 },
    },
    contrast: {
      slug: "cantwell",
      title: "Thune–Klobuchar vs. Cantwell: the Commerce Committee's two answers",
      body: "Both come out of the Senate Commerce Committee and both target the same catastrophic risks, and Cantwell's framework was released while the draft sat stalled. They split on who tests and what it costs the states. The draft has developers test their own models and report results to Commerce, with a court injunction as the brake; Cantwell holds that covered models should not be released until an independent audit confirms they meet NIST standards, and has pressed for testing by national-lab scientists. The draft preempts state catastrophic-risk laws; Cantwell's framework says nothing about preemption, and she has publicly opposed the draft's version of it.",
    },
  },
  {
    slug: "bores-dividend",
    name: "Alex Bores — The AI Dividend",
    shortName: "Bores AI Dividend",
    sponsor: "NY Assemblymember Alex Bores",
    year: "2026",
    introduced: "2026-04-20",
    instrument: "framework",
    sources: [
      {
        label: "AI Dividend policy document (PDF)",
        url: "https://www.alexbores.nyc/files/Bores-Dividend_Policy.pdf",
        kind: "text",
      },
      {
        label: "Gizmodo coverage",
        url: "https://gizmodo.com/house-candidate-unveils-plan-to-pay-americans-who-face-ai-job-displacement-2000748609",
        kind: "reporting",
      },
    ],
    themes: ["economic"],
    oversight: "none",
    preemption: "silent",
    color: "#f97316",
    primaryFrame: "Contingency-based economic insurance",
    oneLiner:
      "Would send payments to Americans if AI displaces many workers, funded by a token tax, warrants in AI companies, and tax changes.",
    summary:
      "A federal policy proposal from the New York Assemblymember who authored the RAISE Act, released during his campaign for Congress in New York's 12th District (he lost the June 23, 2026 Democratic primary to Micah Lasher): a contingency-based direct payment program designed to activate automatically if AI meaningfully displaces American workers. The AI Dividend is explicitly framed as 'fire insurance' — not a prediction that mass unemployment will occur, but preparation in case it does. The proposal is notable for three novel funding mechanisms: a token tax on AI computation, federal equity warrants in frontier AI companies (out-of-the-money, exercisable only if companies multiply dramatically in value), and tax reform reducing opportunities to depreciate AI investment when it leads to less work, which Bores says requires nuanced policy. Revenue flows to three buckets: direct payments to Americans, workforce transition and education investment, and public AI safety/oversight infrastructure. Bores frames the timing urgency around a closing political window — demanding equity stakes in AI companies after they have already captured the value is far harder than structuring it now.",
    keyProvisions: [
      "Direct payments to Americans triggered by economic conditions — sustained labor force participation declines, wage compression, or AI-driven productivity gains without corresponding job growth",
      "Token tax: a per-unit tax on AI computation (tokens) that scales automatically as AI adoption scales",
      "Federal equity warrants in frontier AI firms — out-of-the-money, exercisable only if companies multiply dramatically, creating a windfall for the public precisely when displacement is worst",
      "Tax reform reducing opportunities to depreciate AI investment when it leads to less work",
      "Revenue allocated three ways: direct payments, workforce transition/education, and public AI safety and oversight infrastructure",
      "Activation tied to clear economic triggers rather than political discretion, ensuring the program responds to real-world conditions",
    ],
    regulatoryPhilosophy:
      "Contingency-based economic insurance with automatic triggers. Bores explicitly avoids both the accelerationist claim that AI will only create jobs and the doomer claim that mass unemployment is certain. Instead, the framing is risk management: if there is even a meaningful probability of large-scale displacement, responsible governance requires preparation now while the political window is open and AI companies are still in early growth. The philosophy is closer to options pricing than traditional regulation — the equity warrants pay off precisely in the scenario where the dividend is most needed. Notable for treating the tax code as the primary policy lever: if AI substitutes for labor rather than complementing it, the current tax system is actively subsidizing job elimination.",
    strengths: [
      "The equity warrant structure is genuinely novel — it creates automatic fiscal alignment where the government's windfall is largest exactly when displacement is worst, without diluting AI company shares unless they succeed enormously",
      "The token tax, one of three approaches the memo says are worth exploring, would tax AI at the unit of computation rather than the corporate level, creating a funding mechanism that scales automatically with adoption without requiring new legislation each cycle",
      "Framing as 'insurance, not punishment' is politically deft — it sidesteps the innovation-vs-regulation frame that paralyzes most AI policy debates and makes the proposal legible to both business and labor audiences",
      "The closing-window timing argument is substantively correct: structuring equity participation in AI companies is far easier before they capture the value than after",
      "Bores has actual legislative credibility on AI — he authored the RAISE Act that passed in New York, giving this proposal a concrete track record to point to rather than being purely aspirational",
    ],
    weaknesses: [
      "A state assemblymember's policy paper for a congressional race is not legislation — there are no bill numbers, no committee referrals, no CBO score, and no co-sponsors; this is a campaign document dressed up as policy",
      "The token tax is trivially evadable: AI companies would simply restructure computation to minimize taxable units, move inference offshore, or redefine what constitutes a 'token' — the analog of the carried-interest loophole for compute",
      "Unlike the warrants Treasury took from banks that accepted TARP money, federal equity warrants imposed on companies that receive nothing in return would face immediate Fifth Amendment takings challenges — the government cannot compel private equity participation without triggering constitutional litigation that would delay implementation by years",
      "Economic triggers sound precise but are politically manipulable in both directions — administrations hostile to the program can redefine thresholds to prevent activation, while sympathetic ones can cherry-pick metrics to trigger it prematurely",
      "The proposal is silent on how direct payments interact with existing safety net programs (SNAP, Medicaid, unemployment insurance, SSDI) — layering a new cash benefit on top of a patchwork system without addressing integration creates administrative chaos and potential benefit cliffs",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "primary",
        hyperscalers: "primary",
        chips: "indirect",
      },
      base:
        "Tokens consumed; AI capital depreciation; frontier enterprise value",
      note:
        "Three instruments, three different layers, which is why this proposal is hard to place and easy to misread as a single tax on AI. The token tax sounds like a tax on AI companies but is a tax on AI buyers, so its incidence is on the app layer and its enterprise customers. Eliminating accelerated depreciation for AI capital assesses whoever owns the machines, which is the hyperscalers. The equity warrants are the instrument in this landscape aimed most squarely and exclusively at the frontier layer.",
    },
    chartPositions: {
      "enforcement-scope": { x: 55, y: 40 },
      "prevention-authority": { x: 60, y: 20 },
      "innovation-worker": { x: 65, y: 50 },
      "preemption-obligations": { x: 50, y: 30 },
    },
  },
  {
    slug: "kelly",
    name: 'Sen. Mark Kelly — "AI for America" Roadmap',
    shortName: "Kelly",
    sponsor: "Sen. Mark Kelly",
    year: "2025",
    introduced: "2025-09-17",
    instrument: "framework",
    sources: [
      {
        label: "AI for America roadmap (PDF)",
        url: "https://www.kelly.senate.gov/wp-content/uploads/2025/09/KELLY-AI-FOR-AMERICA.pdf",
        kind: "text",
      },
      {
        label: "Kelly press release",
        url: "https://www.kelly.senate.gov/newsroom/press-releases/kelly-releases-ai-for-america-a-roadmap-to-make-ai-work-for-all-americans-not-just-big-companies/",
        kind: "official",
      },
    ],
    themes: ["economic", "infrastructure", "frontier-safety"],
    oversight: "verification",
    preemption: "silent",
    color: "#059669",
    primaryFrame: "Economic redistribution",
    oneLiner:
      "Would create a fund, financed by the largest AI companies, for worker training, unemployment support, and energy and water infrastructure.",
    summary:
      "A September 2025 roadmap organized around a single funding question most AI roadmaps skip: who pays? Kelly's answer is the AI Horizon Fund, a federal trust fund financed by revenue from the largest frontier AI companies and spent through mandatory spending outside the annual appropriations process. Candidate bases are floated rather than chosen — large-scale use of public resources such as power, water, and land, profits from AI-powered digital ad tools, or AI revenue windfalls. The Fund pays for worker upskilling through union apprenticeships and community colleges, an AI economic adjustment program with more generous unemployment insurance, and energy and water infrastructure. A full chapter on data centers holds that they must pay for the grid assets they require rather than leaving stranded costs to ratepayers, and calls for disclosure standards on energy, water, and emissions. A shorter trust chapter says models must be rigorously tested before release, including red-teaming by trusted entities such as government agencies and national labs supported by the Fund. A year later Kelly put the Fund into bill text: the Make AI Work for Americans Act (S. 5518, September 24, 2026) chooses its taxes — on digital advertising, on AI-generated output, and on AI companies' excess profits.",
    keyProvisions: [
      "AI Horizon Fund: a federal trust fund with mandatory spending, financed by the largest frontier AI companies, with candidate bases including use of power, water, and land, AI-powered ad profits, or AI revenue windfalls",
      "More advance notice for workers whose jobs AI disrupts",
      "Strengthened safety nets including enhanced unemployment aid",
      "BLS data collection expansion on retraining outcomes and deployment patterns",
      "Data center principles: fair cost sharing with no stranded costs for ratepayers, new financing mechanisms for utilities, data centers as grid assets, smart permitting, and standards for disclosing energy, water, and emissions",
      "Pre-release testing and evaluation of new models, including red-teaming by trusted entities such as government agencies and national labs supported by the Fund",
      "Make AI Work for Americans Act (S. 5518, 2026): funds the Horizon Fund with a 5% tax on digital advertising revenue from U.S. users, a usage tax on AI-generated content of $1.10 per million 10-kilobyte units (about 11 cents a gigabyte, paid by users above an annual exemption), and a 50% tax on AI companies' taxable income above 40% of gross receipts, for firms with more than $100M in revenue; plus a $30B repayable start-up advance, and unemployment insurance of at least 26 weeks with higher benefits",
    ],
    regulatoryPhilosophy:
      "Government-facilitated redistribution and proactive workforce adjustment. Kelly's approach treats AI primarily as an economic disruption problem requiring institutional investment, not just a safety or innovation problem. His emphasis on industry-funded transition mechanisms rather than taxpayer-funded programs distinguishes him from both the White House and progressive approaches.",
    strengths: [
      "The AI Horizon Fund creates a concrete, industry-funded mechanism for worker transition rather than leaving displaced workers to fend for themselves",
      "S. 5518 turns the Fund into legislation with named taxes and a $30 billion advance, so the worker programs do not wait for the revenue to arrive",
      "BLS data collection expansion would finally give policymakers real numbers on AI-driven job creation, displacement, and retraining outcomes",
      "Pairs economic adjustment with pre-release red-teaming by government agencies and national labs, rather than treating safety and jobs as separate debates",
      "Industry-funded rather than taxpayer-funded transition mechanisms place costs on the companies profiting from disruption",
    ],
    weaknesses: [
      "The roadmap offered financing as 'a starting point for conversation'; the bill that followed stacks three new federal taxes, including a 50% excess-profits tax and a per-gigabyte tax on AI output that falls on users, which critics will call a tax on adoption",
      "Safety gets two pages: pre-release testing and red-teaming are endorsed without saying who requires them, what happens if a model fails, or which models are covered, and catastrophic risk is not addressed — child safety, election misuse, and liability are posed as open questions rather than answered",
      "The call for more advance notice to workers comes with no requirement or enforcement mechanism — companies can simply ignore it the way they routinely ignore existing labor protections",
      "Frames AI disruption as a manageable adjustment problem when the scale of displacement could be civilizational, offering band-aids for bullet wounds",
      "The bipartisan framing is a way to avoid taking hard positions on preemption, liability, or any issue where industry might push back",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "primary",
        hyperscalers: "secondary",
        chips: "none",
      },
      base:
        "Digital ad revenue, AI-generated output, and AI excess profits (S. 5518)",
      note:
        "The 2025 roadmap aimed the Horizon Fund at 'the biggest frontier companies' but offered three candidate bases and picked none, each landing on a different layer. S. 5518 answers the question by taking all three of a different set. The 5% digital advertising tax lands on the consumer platforms, the app layer's oldest business, and passes over the labs. The usage tax on AI output is paid by users and collected by providers, so it falls on AI buyers and the apps built on top of the models. The 50% excess-profits tax is the piece aimed squarely at the frontier, and it also reaches companies earning more than $100 million selling compute for AI, which brings in the hyperscalers. Nothing reaches the chip layer.",
    },
    dataCenter: {
      posture: "conditional",
      addresses: [
        "siting",
        "electricity",
        "water",
        "jobs",
      ],
      decisionMaker:
        "Utilities and permitting authorities, under consistent local, state, and federal standards",
      summary:
        "Accepts the buildout and sets terms: data centers fund the grid assets they require rather than leaving stranded costs to families and small businesses, act as grid assets with their own storage and backup generation, adopt water-efficient cooling in drought-prone regions, and disclose energy, water, and emissions under common standards. Permitting should be faster but consistent across levels of government, and the Horizon Fund trains the workforce that builds the energy infrastructure.",
    },
    chartPositions: {
      "enforcement-scope": { x: 70, y: 62 },
      "prevention-authority": { x: 65, y: 45 },
      "innovation-worker": { x: 80, y: 75 },
      "preemption-obligations": { x: 55, y: 30 },
    },
    revisions: [
      {
        label: "Make AI Work for Americans Act (S. 5518)",
        beforeLabel: "September 2025 roadmap",
        date: "2026-09-24",
        status:
          "Introduced by Sen. Kelly on September 24, 2026 and referred to the Finance Committee. No committee action.",
        summary:
          "The bill keeps the roadmap's spending side — the Horizon Fund, apprenticeships, national service, and a more generous unemployment system — and settles its open question about who pays. Instead of choosing among power and water use, ad profits, and AI windfalls, it imposes three taxes at once.",
        changes: [
          {
            area: "Tax base",
            before:
              "Candidate bases floated: use of power, water, and land; profits from AI ad tools; AI revenue windfalls",
            after:
              "5% of digital advertising revenue from U.S. users; a usage tax on AI-generated content (about 11 cents a gigabyte); and a 50% tax on taxable income above 40% of gross receipts",
          },
          {
            area: "Who pays",
            before: "'The biggest frontier companies'",
            after:
              "Companies with more than $100M in revenue that develop AI, use large amounts of electricity for it, or sell compute for it; the usage tax is paid by users, above an annual exemption",
          },
          {
            area: "Start-up money",
            before: "Not specified",
            after: "A $30 billion repayable advance to the Fund",
          },
          {
            area: "Unemployment insurance",
            before: "More generous unemployment aid",
            after:
              "States must offer at least 26 weeks of benefits and replace a larger share of prior earnings",
          },
        ],
        direction:
          "From an open question to the most specific set of AI taxes on the map. The choice spreads the bill across layers rather than picking one: advertisers and AI buyers pay alongside the frontier labs.",
      },
    ],
  },
  {
    slug: "sanders",
    name: "Sen. Bernie Sanders — AI Policy Proposals",
    shortName: "Sanders",
    sponsor: "Sen. Bernie Sanders",
    year: "2025",
    introduced: "2025-10-06",
    instrument: "framework",
    sources: [
      {
        label: "Report: The Big Tech Oligarchs' War Against Workers (PDF)",
        url: "https://www.sanders.senate.gov/wp-content/uploads/10.6.2025-The-Big-Tech-Oligarchs-War-Against-Workers.pdf",
        kind: "text",
      },
      {
        label: "AI Data Center Moratorium Act text (PDF)",
        url: "https://www.sanders.senate.gov/wp-content/uploads/AI-Data-Center-Moratorium.-FINAL-Text.pdf",
        kind: "text",
      },
      {
        label: "Press release on the report",
        url: "https://www.sanders.senate.gov/press-releases/news-sanders-releases-report-on-big-tech-oligarchs-war-against-workers-warns-ai-could-eliminate-nearly-100-million-u-s-jobs/",
        kind: "official",
      },
      {
        label: "American A.I. Sovereign Wealth Fund Act (S. 4825) text",
        url: "https://www.govinfo.gov/content/pkg/BILLS-119s4825is/html/BILLS-119s4825is.htm",
        kind: "text",
      },
      {
        label: "PC Gamer on Sanders' Axios interview: OpenAI should be broken up (Oct 2025)",
        url: "https://www.pcgamer.com/software/ai/senator-bernie-sanders-thinks-openai-should-be-broken-up-and-worries-about-the-onslaught-of-ai-its-like-a-meteor-coming-to-this-planet-we-gotta-be-prepared-to-deal-with-it-in-all-of-its-complexity",
        kind: "reporting",
      },
    ],
    themes: ["economic", "infrastructure"],
    oversight: "none",
    preemption: "silent",
    color: "#7c3aed",
    primaryFrame: "Democratic control",
    oneLiner:
      "Proposes a national data center moratorium, a robot tax, and a 32-hour workweek, with later bills for the moratorium and a public AI wealth fund.",
    summary:
      "The most interventionist and structurally critical position in the current debate, treating AI governance as inseparable from questions of corporate power and wealth inequality. The October 2025 HELP Committee report and Sanders' public statements proposed a national data center moratorium, a robot tax, a shorter workweek, and employee ownership. Asked by Axios that month whether OpenAI should be broken up, Sanders said yes; neither the report nor the two bills listed here propose it. Since then two of those ideas have become bill text: the Artificial Intelligence Data Center Moratorium Act (S. 4214, March 2026, with a House companion from Rep. Ocasio-Cortez) and the American A.I. Sovereign Wealth Fund Act (S. 4825, June 2026).",
    keyProvisions: [
      "National moratorium on building or upgrading AI data centers until Congress enacts federal pre-release approval of AI products and protections for workers, ratepayers, the environment, and host communities (S. 4214)",
      "Export ban on AI computing hardware to countries without comparable safeguards (S. 4214)",
      "One-time tax paid in shares that gives the public 50% of the equity in AI companies with more than $200M in AI receipts, held in a sovereign wealth fund run by an Independent Commission for Democratic AI that pays out 5% a year (S. 4825)",
      "Robot tax on corporations replacing workers with machines, revenue directed to displaced workers",
      "Support for breaking up OpenAI, stated in an October 2025 Axios interview rather than in the report or a bill",
      "Increased employee ownership of AI companies",
      "Reduced workweek to distribute AI productivity gains",
      "Report warning AI could eliminate nearly 100 million U.S. jobs in a decade",
    ],
    regulatoryPhilosophy:
      "Structural intervention and democratic control. Sanders views AI not as a technology policy problem but as a power and inequality problem. His proposals -- moratoriums, robot taxes, public ownership -- are tools of political economy rather than technical governance, but the moratorium bill ties the two together: the buildout stays frozen until the federal government reviews and approves AI products before release. With Rep. Ocasio-Cortez he leads the only effort in Congress to pause AI infrastructure buildout.",
    strengths: [
      "Treats concentration of corporate power as the central AI problem — taking public equity stakes would spread ownership beyond shareholders and founders",
      "A robot tax directly links automation profits to displaced worker support, creating an automatic funding mechanism that scales with disruption",
      "The moratorium is the only proposal that would halt the buildout outright, and its exit conditions bundle the environmental, ratepayer, and community-consent demands that other proposals address one at a time",
      "Employee ownership provisions would distribute AI wealth gains more broadly rather than concentrating them among shareholders and executives",
      "Sanders' 100-million-jobs report forces an honest conversation about displacement scale that other proposals carefully avoid",
    ],
    weaknesses: [
      "A national data center moratorium would hand AI leadership to China on a silver platter — unilateral disarmament in the most consequential technology race of the century",
      "Backs breaking up OpenAI without saying how or under what law, and does not address the argument that frontier development depends on scale and concentrated compute",
      "The robot tax would drive AI investment offshore and punish companies for improving productivity, the engine of economic growth that has raised living standards for centuries",
      "None of these proposals have any realistic path to passage — they are messaging documents built to move the Democratic Party's agenda, not serious legislative efforts",
      "A reduced workweek mandate ignores that many AI-augmented workers are more productive and want to work more, not less — this is paternalism dressed up as solidarity",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "indirect",
        hyperscalers: "primary",
        chips: "secondary",
      },
      base:
        "Frontier development and data center buildout, via moratorium",
      note:
        "A moratorium aimed at infrastructure rather than models splits its incidence between the frontier layer, whose development it halts, and the hyperscalers, who carry nearly all of the physical exposure and hold the lease commitments. The chip layer is the quiet loser: a pause collapses the demand curve it sells into, which is why it is the one layer that will say so out loud.",
    },
    dataCenter: {
      posture: "moratorium",
      addresses: [
        "siting",
        "electricity",
        "water",
        "air-noise",
      ],
      decisionMaker:
        "The federal government, by halting construction outright",
      summary:
        "The only proposal seeking to stop the buildout at national scale rather than condition it. S. 4214 freezes construction and upgrades of AI data centers until Congress enacts federal pre-release approval of AI products, and conditions any later facility on not raising utility bills, not harming the environment, local approval, no subsidies, and union jobs. Until then the Energy Department must publish quarterly reports on each facility's water, energy, emissions, noise, jobs, and financing.",
    },
    revisions: [
      {
        label: "AI Data Center Moratorium Act (S. 4214)",
        beforeLabel: "October 2025 report",
        date: "2026-03-25",
        status:
          "Introduced by Sen. Sanders on March 25, 2026 and referred to the Commerce Committee, with a House companion from Rep. Alexandria Ocasio-Cortez. No committee action.",
        summary:
          "The moratorium became bill text, and the text turns an infrastructure pause into leverage for a frontier-safety regime. The freeze ends only when Congress enacts a law under which the federal government reviews and approves AI products before release — the strongest pre-deployment gate any proposal on this map demands — plus guarantees for workers and the public. Three months later the American A.I. Sovereign Wealth Fund Act (S. 4825) turned the employee-ownership idea into public ownership: a one-time tax, paid in shares, that would leave the Treasury holding half of every AI company with more than $200 million in AI receipts.",
        changes: [
          {
            area: "Scope of the pause",
            before: "New data center construction",
            after:
              "Construction or upgrading of AI data centers: sites used to develop or run AI models at scale, or above 20 MW with high-density racks or liquid cooling",
          },
          {
            area: "Exit condition",
            before: "Not specified",
            after:
              "A law requiring federal review and approval of AI products before release, preventing job displacement, and sharing AI wealth with the public",
          },
          {
            area: "Future data centers",
            before: "Not specified",
            after:
              "No higher utility bills, no climate or environmental harm, approval by affected communities, no subsidies, union jobs at prevailing wages",
          },
          {
            area: "Transparency",
            before: "Not specified",
            after:
              "Quarterly public Energy Department reports on each facility, with subpoena and inspection power",
          },
          {
            area: "Chips",
            before: "Not addressed",
            after:
              "Export ban on AI computing hardware to countries without comparable safeguards",
          },
          {
            area: "Ownership",
            before: "More employee ownership of AI companies",
            after:
              "S. 4825: 50% public equity stake in AI companies above $200M in AI receipts, held by a Treasury fund that distributes 5% of its value a year",
          },
        ],
        direction:
          "From critique toward a governance program. The moratorium is now explicitly a bargaining chip for federal pre-release approval of AI, which puts Sanders closer to the frontier-safety proposals on this map than his framing suggests, while the wealth fund replaces taxes on automation with public ownership of the companies themselves.",
      },
    ],
    chartPositions: {
      "enforcement-scope": { x: 80, y: 75 },
      "prevention-authority": { x: 78, y: 82 },
      "innovation-worker": { x: 85, y: 15 },
      "preemption-obligations": { x: 80, y: 15 },
    },
  },
  {
    slug: "sanders-casar-asi-ban",
    name: "Ban Artificial Superintelligence Act of 2026 (S. 5493 / H.R. 10538)",
    shortName: "Superintelligence Ban",
    sponsor: "Sen. Bernie Sanders (I-VT) and Rep. Greg Casar (D-TX), with 13 House Democratic cosponsors",
    year: "2026",
    introduced: "2026-09-23",
    instrument: "bill",
    sources: [
      {
        label: "Bill text (S. 5493, introduced)",
        url: "https://www.govinfo.gov/content/pkg/BILLS-119s5493is/html/BILLS-119s5493is.htm",
        kind: "text",
      },
      {
        label: "Bill text (H.R. 10538, introduced)",
        url: "https://www.govinfo.gov/content/pkg/BILLS-119hr10538ih/html/BILLS-119hr10538ih.htm",
        kind: "text",
      },
      {
        label: "Sanders–Casar press release",
        url: "https://www.sanders.senate.gov/press-releases/news-sanders-casar-introduce-legislation-to-ban-artificial-superintelligence-and-temporarily-pause-advanced-ai-development/",
        kind: "official",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "intervention",
    preemption: "silent",
    color: "#7f1d1d",
    primaryFrame: "Permanent ban on superintelligence + development pause + a cabinet Department of AI",
    oneLiner:
      "Would ban superintelligence and pause training of all large AI systems until a new federal department can review and approve them.",
    summary:
      "Announced September 3, 2026 and introduced on September 23 in the Senate (S. 5493, referred to Commerce) and September 24 in the House (H.R. 10538, referred to Oversight, with cosponsors including Reps. Khanna, Ocasio-Cortez, and Tonko), the bill is the only proposal on the map that would stop frontier development outright. It does three things. First, from enactment it places every AI system trained with at least 10^25 operations, a threshold adjusted annually for efficiency gains, under a 'mandatory pause': no training, modification, or fine-tuning, including through recursive self-improvement, and no deployment of unreleased systems. The pause ends only when the Secretary of a new cabinet-level Department of Artificial Intelligence determines the department is fully staffed and has issued rules requiring pre-development plans, monitoring through deployment, safety audits, and final approval before any advanced system is released. Second, it permanently bans developing, deploying internally or externally, possessing, funding, importing, or transferring artificial superintelligence — a system that exceeds human performance across most domains, or could plan and execute the disempowerment of humanity — or any system showing a 'precursor characteristic': the capacity to automate or greatly accelerate AI research, break into systems without authorization, resist shutdown, uplift chemical, biological, or nuclear weapons, modify its own functions, or deceive and evade human oversight. Systems found with a precursor are paused and cut off from the internet and must be rendered inoperative within 30 days unless verified clean; a superintelligence is destroyed immediately. Third, developing or distributing an advanced model requires a federal charter that grants the department full access, and its revocation means forfeiture of the developer's intellectual property and assets — the 'corporate death penalty' — while reckless violations carry up to 20 years in prison for executives in policymaking roles. The United States would pursue international agreements and export controls to prevent superintelligence anywhere.",
    keyProvisions: [
      "Advanced AI systems: trained with ≥10^25 operations, with the threshold adjusted every year to keep equivalence as training becomes more efficient",
      "Mandatory pause from enactment: no training, modification, or fine-tuning of any advanced system, including by recursive self-improvement, except to remove precursor characteristics or disable the system, and no deployment of unreleased advanced systems",
      "The pause lasts until the Secretary determines the department is fully staffed and has issued rules for pre-development plans, lifecycle monitoring and evaluation, organizational safety audits, and pre-deployment approval; there is no deadline",
      "Permanent ban on developing, deploying (internally or externally), acquiring, possessing, funding, importing, or transferring artificial superintelligence or any system with a precursor characteristic, or anything sufficient to reconstruct its capabilities",
      "Precursor characteristics: automating or greatly accelerating AI R&D; unauthorized access to digital or physical infrastructure; resisting shutdown; uplift for nuclear, chemical, or biological weapons; self-modification; scheming or deceiving to avoid human oversight",
      "No deployment, release, transfer, or import of any system that 'may be foreseeably modified' to produce superintelligence or a precursor characteristic",
      "Department monitoring of advanced systems and systems distilled from them at pre-training, mid-training, post-training, and post-deployment, plus organizational safety practices; pre-deployment approval for every advanced system after inspection, withheld if dangerous characteristics are present",
      "Systems with precursor characteristics immediately paused and sequestered from the internet, and rendered inoperative within 30 days unless verified clean; superintelligence rendered inoperative immediately; anyone who discovers either must notify the department within 24 hours",
      "A federal charter is required to develop or distribute an advanced model; charter holders give the department full access to systems, processes, staff, and infrastructure and agree to forfeit IP and assets if a revocation is upheld",
      "Reckless violations: up to 20 years in prison for individuals in policymaking roles and for 'rogue actors' outside chartered companies; a 10-year industry ban for other employees, waivable for whistleblowers; mandatory charter revocation, appealable to the Federal Circuit, with forfeiture",
      "A cabinet Department of Artificial Intelligence led by a Senate-confirmed Secretary, an advisory board the Secretary selects, conflict-of-interest rules, and a ban on former employees representing anyone before it",
      "Anti-retaliation protection for employees and contractors who report violations to the department, law enforcement, Congress, or a supervisor",
      "U.S. policy to prevent superintelligence globally through international agreements, allied coordination, and possible export controls on AI computing infrastructure; no federal funds for prohibited activity except defensive cybersecurity research",
    ],
    regulatoryPhilosophy:
      "Treat superintelligence like nuclear weapons: some capabilities should not be built by anyone, and the burden falls on developers to show a system is safe before it exists, not on the government to prove danger after. The bill takes the labs at their word — its findings quote Amodei, Altman, and Musk on the risk of losing control and cite three companies' agreement to 'pace the frontier' — and turns their stated conditional commitments to pause into law with no conditions. Where every other frontier proposal regulates how development proceeds, this one decides that a defined set of capabilities, including the automation of AI research itself, is prohibited, and stops everything above the threshold until a regulator exists to judge the rest.",
    strengths: [
      "The only text on the map that draws a substantive capability line rather than a process: listed precursor capabilities are illegal to build, hold, or fund, regardless of safeguards",
      "Names recursive self-improvement and the automation of AI research as prohibited precursors, the most direct legal answer to the risk the RSI proposals only measure",
      "Reaches what most bills miss: internal deployment, distilled models, possession, funding, import, and systems that could foreseeably be modified into dangerous ones",
      "Pre-deployment approval with inspection for every advanced system, and full access to systems, staff, and facilities as a condition of the charter",
      "Personal criminal exposure for the executives who make the decisions, paired with a whistleblower waiver and anti-retaliation protection that covers reports to Congress",
      "Commits the United States to pursuing an international ban, recognizing that a unilateral one would not hold",
    ],
    weaknesses: [
      "The precursor list is broad enough that today's frontier models arguably already show some of it — coding agents that accelerate AI research, evaluated weapons uplift, cyber-intrusion capability — which, read literally, would require pausing and possibly destroying systems already in use",
      "The pause has no end date: it lasts until the Secretary judges the department fully staffed and its rules complete, leaving the timing of the restart to the official who enforces it",
      "Bans on possession and on releasing anything that 'may be foreseeably modified' into a precursor would end open-weight releases of capable models and could reach researchers, hosts, and downstream users",
      "Charter revocation is mandatory for any violation, and forfeiture of all IP and assets follows, with no proportionality between a reporting lapse and a catastrophic breach",
      "The international provisions are a statement of policy, so a U.S. pause would bind domestic labs while foreign developers continue",
      "No funding, staffing timeline, or independence requirements for an advisory board the Secretary picks, and no Republican or Senate cosponsors",
      "Silent on preemption, liability, and workers, which Sanders addresses in other bills",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "secondary",
        hyperscalers: "secondary",
        chips: "indirect",
      },
      base:
        "Anyone developing, modifying, distributing, possessing, or funding AI systems trained with ≥10^25 operations, and anyone who builds or holds a system with a precursor characteristic",
      note:
        "The frontier layer bears almost all of it: its training stops on enactment, and its business afterward depends on a charter and pre-deployment approval. Because the pause also bars fine-tuning and modification of any advanced system, app-layer companies that customize large open or licensed models stop too, and distribution requires a charter. The ban on funding and possessing precursor systems reaches the hyperscalers that finance and host the labs. Chips feel it through a collapse in training demand and the export-control policy, not through any direct duty.",
    },
    chartPositions: {
      "enforcement-scope": { x: 14, y: 98 },
      "prevention-authority": { x: 96, y: 99 },
      "innovation-worker": { x: 12, y: 4 },
      "preemption-obligations": { x: 97, y: 8 },
    },
    contrast: {
      slug: "jayapal-charter",
      title: "Two federal charters, one week apart",
      body: "Sanders and Casar introduced their bill on September 23; Jayapal released her framework on October 1. Both make a federal charter the license to build AI, require government approval before release, and end with a corporate death penalty. They differ on what the charter is for. Jayapal's covers every AI company and reshapes the industry — structural separation, union recognition, executive pay limits, a data tax, strict liability — on the theory that the danger lies in who controls AI. Sanders and Casar's covers only developers of advanced models and exists to enforce a ban: it stops all training above 10^25 operations until the new department is ready, and it outlaws a list of capabilities outright, on the theory that the danger lies in what AI can do. Jayapal's charter governs a business; Sanders and Casar's polices a weapon.",
    },
  },
  {
    slug: "khanna",
    name: 'Rep. Ro Khanna — "AI for the People" Manifesto',
    shortName: "Khanna",
    sponsor: "Rep. Ro Khanna",
    year: "2026",
    introduced: "2026-04-08",
    instrument: "framework",
    sources: [
      {
        label: "AI for the People, by Ro Khanna (The Nation, Apr 8, 2026)",
        url: "https://www.thenation.com/article/society/ro-khanna-ai-democracy-blueprint/",
        kind: "text",
      },
    ],
    themes: ["economic", "frontier-safety", "rights", "infrastructure"],
    oversight: "verification",
    preemption: "opposes",
    color: "#d97706",
    primaryFrame: "AI democratism and economic redistribution",
    oneLiner:
      "Proposes a Future Workforce Administration funded by a wealth tax and a token tax on businesses that replace workers with AI, as part of a broader case for sharing AI’s wealth.",
    summary:
      "Khanna's April 2026 manifesto in The Nation, an expanded restatement of the seven principles he set out in a February 2026 op-ed, with the political argument made more explicit. Self-identifying as an 'AI democratist' (neither accelerationist nor doomer), Khanna frames AI policy as inseparable from the broader fight against billionaire wealth concentration in a 'new Gilded Age.' Notably published as a Silicon Valley representative who co-hosted a town hall at Stanford with Sen. Bernie Sanders on AI oligarchy, the piece invokes FDR's New Deal as the template for the scale of response required and proposes a Future Workforce Administration funded by a wealth tax. Khanna explicitly attacks Trump's December 2025 executive order authorizing the DOJ to sue states over AI safety regulations.",
    keyProvisions: [
      "Keep humans in the loop — explicit protections for the 3.6M truck drivers facing autonomous vehicle displacement, modeled on aviation pilot requirements",
      "Mandatory collective bargaining at large companies on AI deployment, profit-sharing, and shorter workweeks",
      "Fix the tax code's anti-human bias — citing Daron Acemoglu's estimate that companies pay 5% or less in taxes on digital tools but up to 30% when hiring humans; flip the incentive",
      "Annual data dividend paying every American for the data they generate for both private business and government use",
      "Future Workforce Administration — FDR-style jobs program funded by wealth tax + tax on labor-displacing AI; 1,000 new trade schools and tech institutes",
      "Data centers must serve host communities — local jobs, computer resources for schools/libraries, dry-cooling, full electricity bills paid (no cost-shifting to ratepayers)",
      "Eliminate Section 230 to enable regulation of engagement-driven amplification of violent content; mandate platform interoperability",
      "Stand up a new federal AI regulator on par with nuclear (NRC) or aviation (FAA), with mandatory third-party verification of advanced models — explicitly more than CAISI's voluntary collaboration",
      "Federal wealth tax on billionaires ($4.7T revenue) and corporate tax reform ($2T) to fund the agenda",
    ],
    regulatoryPhilosophy:
      "AI democratism: rejects both Silicon Valley accelerationism and AI-doom precaution in favor of treating AI governance as a question of political economy and democratic control. Khanna's framework explicitly couples AI policy to wealth taxation, antitrust pressure, and a New Deal–scale public jobs program. The manifesto keeps the February principles' call for a robust new federal AI agency on the model of nuclear and aviation regulation (not CAISI expansion) and mandatory third-party verification, broadens their Section 230 plank from amplified violent content to eliminating Section 230 altogether (aligning with Blackburn), and adds structural anti-oligarchy measures. Distinctive in pairing a strong stance against federal preemption (defending state AGs against Trump's December executive order) with strong new federal obligations.",
    strengths: [
      "The Future Workforce Administration attempts to match the scale of expected AI displacement with a public jobs response, drawing the explicit FDR/New Deal parallel that the moment requires — an idea Casar's Work Protection Administration and Gallego's public-service jobs later took up",
      "Calling for a new federal AI agency on par with the NRC or FAA finally treats AI as the systemic risk technology its developers claim it is, rather than splitting authority across captured agencies",
      "The annual data dividend operationalizes the 'you built this on our data' argument with a concrete mechanism every American can understand and benefit from",
      "Coupling AI policy to wealth taxation breaks the false separation between technology policy and political economy — billionaire concentration is the structural condition AI is being built within",
      "As a Silicon Valley representative explicitly attacking the tech oligarchy and sharing a stage with Sanders, Khanna provides political cover for more cautious Democrats to take stronger positions",
    ],
    weaknesses: [
      "A magazine manifesto in The Nation is not legislation — Khanna lists ambitious mechanisms (data dividend, FWA, new federal AI agency) without introducing the bills that would create any of them",
      "Mandating human drivers in trucks 'even as self-driving improves safety and efficiency' is a make-work requirement that deliberately blocks proven safety gains — exactly the kind of Luddism Khanna claims to reject",
      "Full Section 230 repeal would devastate small platforms and open-source forums while doing little to constrain frontier AI labs — and Khanna offers no carve-out for non-amplified speech",
      "Standing up a new federal AI agency on the NRC model would take a decade Congress doesn't have, and would calcify AI regulation around whatever frontier capabilities exist on day one",
      "The wealth-tax funding mechanism has failed politically every time it has been proposed and faces serious constitutional challenges — pinning a generational jobs program to it is wishful budgeting",
    ],
    layers: {
      incidence: {
        frontier: "secondary",
        apps: "primary",
        hyperscalers: "primary",
        chips: "indirect",
      },
      base:
        "Labor-displacing token use; AI capital; data generation; wealth",
      note:
        "Four instruments that look like one agenda. The token tax on labor-displacing AI use is a tax on buyers, landing on the app layer and enterprise adopters. The data dividend attaches to data generation, which means it lands on the consumer platforms and passes over the labs and the clouds entirely — AI policy that taxes the app layer's oldest business. The tax flip and the data center community obligations assess the hyperscalers. Only the wealth tax reaches frontier owners, and it reaches them as individuals rather than as a layer.",
    },
    dataCenter: {
      posture: "conditional",
      addresses: [
        "electricity",
        "water",
        "jobs",
      ],
      decisionMaker:
        "Federal standards on what a host community is owed",
      summary:
        "Accepts the buildout and sets terms: data centers must serve host communities through local hiring, computing resources for schools and libraries, dry cooling to protect water supplies, and payment of their full electricity costs rather than shifting them onto ratepayers.",
    },
    chartPositions: {
      "enforcement-scope": { x: 80, y: 85 },
      "prevention-authority": { x: 55, y: 55 },
      "innovation-worker": { x: 85, y: 30 },
      "preemption-obligations": { x: 80, y: 20 },
    },
  },
  {
    slug: "khanna-dc-rights",
    name: "Rep. Ro Khanna — Data Center Bill of Rights (H. Res. 1471)",
    shortName: "DC Bill of Rights",
    sponsor: "Rep. Ro Khanna (D-CA)",
    year: "2026",
    introduced: "2026-08-03",
    instrument: "resolution",
    sources: [
      {
        label: "Resolution text (H. Res. 1471, introduced)",
        url: "https://www.govinfo.gov/content/pkg/BILLS-119hres1471ih/html/BILLS-119hres1471ih.htm",
        kind: "text",
      },
      {
        label: "Khanna press release",
        url: "https://khanna.house.gov/media/press-releases/release-rep-khanna-introduces-data-center-bill-rights",
        kind: "official",
      },
    ],
    themes: ["infrastructure"],
    oversight: "none",
    preemption: "silent",
    color: "#4d7c0f",
    primaryFrame: "Community consent and local control",
    oneLiner:
      "A nonbinding resolution listing ten rights for communities affected by AI data centers, including the right to oppose them.",
    summary:
      "Introduced August 3, 2026 and referred to Energy and Commerce and to the Judiciary, this is a resolution asserting that every American and community affected by an AI data center should have the right to transparency, local autonomy, and — stated plainly in the operative text — the right to oppose them. Its findings are the argument: more than 4,400 registered data centers now operate across the United States with at least one facility in every state; developers have used nondisclosure agreements and shell companies to conceal ownership, water use, electricity demand, and tax incentives; AI data centers could consume up to 32 billion gallons of water a year by 2028, with many sited in water-stressed regions; and diesel generators, gas turbines, and cooling systems create air pollution and persistent noise linked to asthma, heart disease, and sleep disruption. The finding that carries the political weight is the last one: construction may create hundreds of well-paying jobs, but even the largest completed facilities often employ fewer than 150 permanent workers. From there it enumerates ten rights, running from a community's right to ban data centers within 2,500 feet of homes and schools through enforceable community benefit agreements to clawback provisions on subsidies, and resolves that the House 'should enact the Data Center Bill of Rights.' A resolution is non-binding and creates nothing on its own — its function is to give the local opposition movement a federal vocabulary and to call for legislation that would.",
    keyProvisions: [
      "Right to ban data centers in residential areas and within 2,500 feet of homes, schools, childcare facilities, hospitals, or nursing homes",
      "Right to reject any proposed data center through a transparent community process",
      "Right to preserve county and municipal authority to prohibit or regulate data center development without being preempted or overruled by the state",
      "Right to adopt statewide pauses on new data centers until the state enacts real protections on ratepayer costs, water supplies, and community say",
      "Right to demand no increase in electricity rates or fees for households or small businesses",
      "Right to require every data center to run on clean and reliable energy while meeting strict noise and air pollution limits",
      "Right to an independent, publicly available pre-approval impact report covering electricity demand, utility bills, public health, noise and air pollution, consumer goods prices, rents, and housing availability, plus a full accounting of jobs created and 10-year economic impact",
      "Right to enforceable community benefit agreements covering affordable housing, neighborhood improvements, water and infrastructure upgrades, public computing resources, local venture capital, workforce training, and permanent technology jobs",
      "Right to require operators to disclose projected water consumption to local water providers, obtain a written compatibility determination before approval, and file semiannual water usage reports for public review",
      "Right to require owners, operators, and developers to pay their fair share of state and local taxes, with any exemption or subsidy carrying labor standards, full transparency, and clawback provisions when conditions are not met",
    ],
    regulatoryPhilosophy:
      "Consent, not compensation. Nearly every other proposal that touches data centers accepts the buildout as given and argues about terms — who pays for the power, who discloses the water, who captures the tax revenue. This resolution starts one step earlier and asserts a right to say no, then treats everything else as what a community may demand if it says yes. The jurisdictional target is unusual and easy to miss: the preemption it fights is state preemption of counties and municipalities, not federal preemption of states, which makes it the only item on this map defending the bottom tier of a three-tier system. That reflects where the fight actually is, since state legislatures have been the level most willing to override local siting decisions on behalf of large projects. As an instrument it is the weakest available — a resolution expresses a sense and binds no one — but it is aimed at a movement rather than a statute book, arriving alongside primary victories where data center opposition was a central plank.",
    strengths: [
      "It is the only proposal in the landscape that treats the siting decision itself as the thing to be governed, rather than accepting the buildout and negotiating over its externalities",
      "Defending county and municipal authority against state preemption identifies the level where data center fights are actually being lost, a jurisdictional layer every other proposal ignores",
      "The pre-approval impact report is unusually well specified — electricity, bills, health, noise, air, consumer prices, rents, housing, and a full jobs accounting over ten years — and would force disclosure of the permanent-employment numbers that developers currently obscure",
      "Attacking nondisclosure agreements and shell companies goes directly at the mechanism that has kept ownership, water use, and subsidy terms out of public view in the communities bearing the costs",
      "Clawback provisions tied to labor standards and transparency give subsidy conditions actual teeth, addressing the pattern where tax abatements are granted against job promises that never materialize",
      "The water provisions — compatibility determinations from local providers plus semiannual public reporting — are the most concrete water accountability requirements anywhere on this map",
    ],
    weaknesses: [
      "It is a resolution: it authorizes nothing, funds nothing, preempts nothing, and binds no one, and even full adoption by the House would leave every data center decision exactly where it is today",
      "The rights it enumerates are overwhelmingly state and local powers that communities already possess — zoning, permitting, utility regulation — and it never says what federal legislation enacting them would contain or how Washington could grant counties powers their states deny",
      "A community right to ban data centers within 2,500 feet of any home, school, or hospital, exercised widely, would foreclose siting across most of the developed land near existing transmission and fiber, pushing the buildout toward jurisdictions with the least capacity to negotiate terms rather than reducing it",
      "Demanding clean energy, strict emissions limits, no ratepayer increases, and large community benefit packages simultaneously ignores that these trade against each other, and the resolution never says which yields when they collide",
      "The framing invites a straightforward reindustrialization objection: applied consistently, a right to veto energy-intensive infrastructure within 2,500 feet of any home or school is a general anti-siting principle that would also block the transmission, storage, and manufacturing the same coalition wants built",
      "Nothing here reaches the frontier labs whose demand drives the buildout — the resolution assesses the landlord and leaves the tenant, whose lease commitments actually underwrite the construction, entirely untouched",
    ],
    layers: {
      incidence: {
        frontier: "indirect",
        apps: "none",
        hyperscalers: "primary",
        chips: "indirect",
      },
      base: "Data center siting, power, water, and local tax subsidies",
      note:
        "The purest hyperscaler-incidence item on the map, and a useful demonstration that the layer bearing a policy is often not the layer that caused it. Every enumerated right attaches to whoever builds and operates the facility. Frontier labs, whose demand drives the buildout, are reached only indirectly through the lease commitments that transfer the exposure — and the chip layer only through a slower buildout. The app layer, which consumes the capacity all of this exists to supply, carries nothing at all.",
    },
    dataCenter: {
      posture: "local-veto",
      addresses: [
        "siting",
        "electricity",
        "water",
        "air-noise",
        "tax",
        "jobs",
        "preemption",
      ],
      decisionMaker: "The affected community, through county and municipal authority",
      summary:
        "The only item on the map that asserts a right to refuse construction outright, and the only one that defends local authority against state preemption rather than state authority against federal preemption.",
    },
    contrast: {
      slug: "khanna",
      title: "The same member, two theories of where AI policy happens",
      body: "Khanna's AI for the People manifesto is a national economic program — a wealth tax, a Future Workforce Administration, a new federal AI regulator on the model of the NRC. The Data Center Bill of Rights inverts those instincts: no federal agency, no federal money, no national standard, and authority pushed down to counties and municipalities rather than up to Washington. The manifesto's data center plank asks what a community should receive in exchange for hosting one; the resolution asks whether it has to host one at all. Read together they mark the point where AI policy stops being about models and becomes about land, water, and who gets to decide — a question on which the federal government's most useful role may be to stay out of the way.",
    },
    chartPositions: {
      "enforcement-scope": { x: 45, y: 60 },
      "prevention-authority": { x: 12, y: 85 },
      "innovation-worker": { x: 85, y: 10 },
      "preemption-obligations": { x: 80, y: 5 },
    },
  },
  {
    slug: "casar-ai-tax",
    name: "Rep. Greg Casar — AI Tax and Work Protection Act (H.R. 10044)",
    shortName: "Casar AI Tax",
    sponsor:
      "Rep. Greg Casar (D-TX), with Reps. Valerie Foushee (D-NC) and Sara Jacobs (D-CA)",
    year: "2026",
    introduced: "2026-08-06",
    instrument: "bill",
    sources: [
      {
        label: "Bill text (H.R. 10044, introduced)",
        url: "https://www.govinfo.gov/content/pkg/BILLS-119hr10044ih/html/BILLS-119hr10044ih.htm",
        kind: "text",
      },
      {
        label: "Casar press release",
        url: "https://casar.house.gov/media/press-releases/news-casar-leads-introduction-new-bill-protect-workers-threat-ai-mass",
        kind: "official",
      },
    ],
    themes: ["economic"],
    oversight: "none",
    preemption: "silent",
    color: "#a21caf",
    primaryFrame: "Automation tax funding public employment",
    oneLiner:
      "Would tax AI developers at rates that rise with unemployment and spend the money on public jobs.",
    summary:
      "Introduced August 6, 2026 and referred jointly to Education and Workforce and to Ways and Means, this puts statutory text behind the idea of taxing AI computation and routing the proceeds into public jobs. Title I adds a new subchapter to the Internal Revenue Code imposing an excise tax on foundation model developers, calculated as the greater of a percentage of the fair market value of tokens processed or a percentage of revenue from AI services — with rates that automatically escalate as unemployment rises. Titles II through IV take 100 percent of that revenue into a trust fund and spend it through a Work Protection Administration inside the Department of Labor, whose acronym is a deliberate echo of the New Deal's Works Progress Administration. The WPA awards competitive grants to states, localities, tribes, school districts, universities, and nonprofits to hire people directly into 16 enumerated categories of public work, plus others the agency designates — child care, education, health, elder and disability care, housing, homelessness services, violence prevention, scientific research, infrastructure, arts and libraries, conservation, wildfire and disaster preparedness, facility repair, parks, local journalism, and WIOA training. The bill is unusual in coupling the tax trigger to the labor market it is meant to protect: the levy is imposed only on models used commercially or used to shrink a workforce, and its rate is indexed to the highest U-4 unemployment rate of the preceding three years.",
    keyProvisions: [
      "New IRC §4491 excise tax on 'covered persons' — anyone who develops a foundation model, sells access to one, or modifies an open-weight model, and who either earns revenue from it or uses it to reduce their own workforce",
      "Tax equals the greater of (a) fair market value of tokens processed × the applicable token percentage, or (b) AI service revenue plus related-party transaction value × the applicable transaction percentage — a belt-and-suspenders design to stop firms from shifting value between the two bases",
      "Rates indexed to unemployment: 2% on tokens / 3% on transactions when U-4 is at or below 5%, rising point-for-point between 5% and 7%, and by two points for every point above 5% once U-4 passes 7% (8% U-4 means an 8% token rate); the trigger is the highest U-4 of the preceding three calendar years, so rates rise after displacement shows up and stay up for up to three years after a recovery",
      "Foundation model defined by a 10^25 FLOP training-compute threshold, with authority for the Secretary to reset the threshold annually to track comparable capability",
      "Covered transactions include internal use: a company that develops a foundation model, or modifies an open-weight one, and uses it to reduce its own workforce owes the tax even if it never sells access",
      "R&D carve-out for governments, institutions of higher education, FFRDCs, and 501(c)(3) organizations; Treasury may discount unemployment attributable to war, pandemic, or other shocks unrelated to AI",
      "Trust fund capturing 100% of the tax from FY2027 onward, spendable only on the jobs program and the administering office; up to 20% may be routed to WIOA programs",
      "Work Protection Administration established within DOL within 90 days, awarding competitive grants that prioritize permanent, full-time jobs and state or local governments for governmental functions",
      "16 named categories of grant-funded public work, plus a catch-all, from child care and school staffing to wildfire fuel reduction, broadband construction, and local news and journalism capacity",
      "Job quality floor: prevailing wage (or the higher of federal, state, or local minimum), FEHB-comparable health coverage, 12 weeks of paid family and medical leave at full pay, and one hour of paid any-purpose leave per 30 hours worked",
      "Labor conditions on every grant: NLRA §7 protections, posted rights notices, majority-sign-up union recognition, and local hiring preference — with tribal governments exempt",
      "Nondisplacement rules barring grant-funded hires that cause layoffs or partial displacement, that take over the duties of striking workers, or that replace laid-off workers who have not been offered restoration",
      "Advisory committee spanning Labor, Commerce, Education, the Federal Reserve, the NLRB, NSF, CEA, OSTP, every state governor, large-union representatives, and two labor economists — exempted from the Federal Advisory Committee Act",
      "$20M per year for FY2027–2031 for the Bureau of Labor Statistics to measure not just AI-driven job loss but job degradation — falling pay, reduced hours, and conversion of permanent roles to temporary ones",
      "Tax applies only to covered transactions occurring more than one year after enactment",
    ],
    regulatoryPhilosophy:
      "Tax the substitution, then buy back the jobs. Casar's bill declines to regulate AI as a safety problem at all — there is no testing regime, no licensing, no liability framework, and no preemption language anywhere in the text. It treats AI purely as an economic event in which capital is being substituted for labor, and it responds with the two most conventional tools in the fiscal toolkit: an excise tax on the substituting technology and a direct federal employment program funded by the proceeds. The design embeds a countercyclical stabilizer with a lag — because rates follow the highest unemployment of the preceding three years, the revenue and the jobs program expand after the labor market deteriorates and stay elevated into the recovery, without requiring Congress to act again. The job quality conditions reveal the second half of the theory: the bill is not only replacing lost employment but attempting to set a floor on what replacement employment looks like, using federal grant conditions to spread prevailing wages, paid leave, and union access into sectors where they are rare.",
    strengths: [
      "This is legislative text, not a white paper — a referred bill with a section-by-section tax mechanism, which puts it ahead of every other AI tax proposal in the landscape, including the Bores AI Dividend and Khanna's Future Workforce Administration",
      "Indexing the rate to U-4 unemployment makes the tax a genuine automatic stabilizer: it stays modest while AI is complementing labor and escalates sharply only if the displacement thesis actually materializes, which answers the standard objection that automation taxes penalize productivity growth",
      "The dual tax base — tokens or revenue, whichever is greater — anticipates the obvious avoidance strategy of giving inference away cheaply while monetizing elsewhere, and the internal-use trigger closes the loophole that would let firms self-host models to escape a sales-based tax entirely",
      "Funding public goods that are chronically understaffed and structurally resistant to automation — child care, elder care, home health, wildfire mitigation, local journalism — is a coherent match of revenue source to spending target, moving labor toward work AI cannot do rather than subsidizing competition with it",
      "The nondisplacement and prevailing wage conditions are drawn from decades of experience with federal jobs programs and directly address the standard critique that public employment schemes undercut existing workers and depress wages",
      "The BLS mandate to measure job degradation, not just job loss, targets the most likely real-world outcome of AI adoption — hours cut, pay reduced, permanent roles made contingent — which current statistics do not capture",
    ],
    weaknesses: [
      "Taxing tokens is taxing an accounting fiction — 'fair market value of tokens processed' has no established measure, tokenization schemes are chosen by the developer, and a company can restructure batching, context windows, or model architecture to shrink its taxable unit count without changing a thing about what the model does",
      "The 10^25 FLOP threshold and the internal-use trigger together create a large avoidance surface: train just under the line, fine-tune abroad, buy inference from a foreign provider outside U.S. taxing jurisdiction, or characterize a workforce reduction as a reorganization unrelated to the model that quietly performs the work",
      "Escalating the tax as unemployment rises is procyclical in the wrong direction — it raises the cost of the most productive technology in the economy exactly when the economy is weakest, and the war-and-pandemic escape hatch gives Treasury broad discretion to gut the escalator whenever it becomes politically inconvenient",
      "A new federal agency standing up a competitive grant program across 16 named program areas and hiring at prevailing wage with federal-grade health benefits will spend years on rulemaking and application review before the first worker is hired, while the displacement it responds to would already have occurred",
      "The bill is silent on every AI governance question other than money — no safety testing, no transparency, no liability, no child protection, no preemption stance — so a Congress that passed it would have taxed frontier AI without having regulated it in any respect",
      "The drafting is visibly unfinished: Title III is captioned 'Office of Job Creation' while its operative text creates a 'Work Protection Administration,' the definitions section defines a Director of an office the bill never establishes, the effective-date clause cross-references a subsection that does not contain the definition it cites, and the rate-suspension sentence in §4491(c) is grammatically incoherent",
      "Exempting the advisory committee from FACA while seating every governor, federal agency designees, and large-union representatives creates a closed body allocating billions in employment grants with no open-meeting or public-record obligations",
    ],
    contrast: {
      slug: "bores-dividend",
      title: "Two token taxes, two theories of what to do with the money",
      body: "Casar and Bores converge on the same novel tax base — computation measured in tokens — and diverge completely on what it buys. Bores routes revenue to direct payments, treating displacement as an income problem to be solved with cash, and pairs the token tax with federal equity warrants so the public captures upside from the firms doing the displacing. Casar routes every dollar to wages for public work, treating displacement as an employment problem to be solved with jobs, and adds no equity claim at all. The rate structures encode the same split: Bores triggers payments on economic conditions after the fact, while Casar's rate schedule escalates continuously with U-4 unemployment so the tax itself is the trigger. Casar also has what Bores does not — an actual bill number, committee referrals, and statutory text defining the tax base, which is where the token-tax concept has always been most vulnerable.",
    },
    layers: {
      incidence: {
        frontier: "primary",
        apps: "secondary",
        hyperscalers: "indirect",
        chips: "indirect",
      },
      base:
        "Tokens processed and AI service revenue, assessed on the model developer",
      note:
        "The distinction that separates this from the Bores and Khanna token taxes is who the statute names. Section 4491 assesses the covered person — whoever develops a foundation model, sells access to one, or modifies an open-weight model — rather than the buyer, which makes it the closest thing in this landscape to a tax whose legal incidence sits on the frontier layer itself. Economic incidence still passes to the app layer through inference prices, and the internal-use trigger reaches developers and open-weight modifiers that use their own models to cut headcount; an enterprise that merely runs an unmodified model it did not develop is not covered. Training compute remains untaxed.",
    },
    chartPositions: {
      "enforcement-scope": { x: 88, y: 95 },
      "prevention-authority": { x: 85, y: 8 },
      "innovation-worker": { x: 95, y: 12 },
      "preemption-obligations": { x: 88, y: 10 },
    },
  },
  {
    slug: "gallego",
    name: "Sen. Ruben Gallego — Middle Class Jobs Plan",
    shortName: "Gallego",
    sponsor: "Sen. Ruben Gallego (D-AZ)",
    year: "2026",
    introduced: "2026-10-07",
    instrument: "framework",
    sources: [
      {
        label: "Middle Class Jobs Plan (PDF)",
        url: "https://www.gallego.senate.gov/wp-content/uploads/2026/10/Ruben-Gallegos-Middle-Class-Jobs-Plan.pdf",
        kind: "text",
      },
      {
        label: "Gallego press release",
        url: "https://www.gallego.senate.gov/news/press-releases/gallego-unveils-sweeping-economic-agenda-to-restore-americas-middle-class/",
        kind: "official",
      },
    ],
    themes: ["economic", "infrastructure", "rights"],
    oversight: "none",
    preemption: "silent",
    color: "#e11d48",
    primaryFrame: "Worker power + middle-class industrial policy",
    oneLiner:
      "Proposes public jobs for displaced workers, a robot tax, limits on automation, and a 10% tax on data center receipts.",
    summary:
      "An October 2026 economic platform, written through Arizona's history of offshoring and the Great Recession, organized around five pillars: raise wages and benefits, create blue-collar jobs, restore worker trust in government in the age of AI, expand entrepreneurship outside superstar cities, and help workers find jobs faster. AI is one pillar of a broader labor agenda rather than the organizing subject, but the AI chapter opens with an unusually blunt premise for a Democratic senator — 'we must slow AI development and regulate it' — before framing the real question as whether workers or elites are in the driver's seat. Its AI agenda is labor-side: a New Deal-style public service jobs program for displaced workers funded by some combination of a data center tax, a token tax, or an excise tax on large AI company revenue; a corporate robot tax; sectoral bargaining over workplace technology; conditions — up to hard caps and bans on complete automation — on industries deploying highly displacing technology; mandatory human review of AI hiring, firing, and discipline; and a modernized unemployment insurance system partly funded by AI taxes. Its data center provisions are among the most aggressive on the map: a 10% excise tax on data center gross receipts, repeal of bonus depreciation and SALT deductions for data centers, full cost recovery for grid upgrades, a requirement to bring new generation, and a ban on key Chinese chips and components.",
    keyProvisions: [
      "New Deal-style public service jobs program for AI-displaced workers in care, coaching, addiction counseling, and community work, funded by a data center tax, a token tax, and/or an excise tax on large AI company revenue",
      "10% excise tax on data center gross receipts, repeal of data center bonus depreciation and SALT deductions, full cost recovery for generation, transmission, and distribution upgrades, and a requirement to bring additional energy to the grid that survives project abandonment",
      "Corporate 'robot' tax that preserves payroll contributions for automated-away jobs, with revenue supporting displaced workers",
      "Mandatory bargaining between employers and elected worker representatives — ideally by sector — over workplace technology and data privacy",
      "Safety and workforce conditions on industries deploying highly displacing technology, including prohibitions on complete automation, human-operator requirements, no-net-job-and-wage-loss rules, and hard caps on deployment",
      "Ban on relying exclusively on AI or algorithmic management for hiring, discharge, or discipline, with meaningful human review required; minimum limits on worker data collection and a ban on surveillance wage setting",
      "Unemployment insurance floor of six months at 75% wage replacement, extended to part-time, self-employed, and new entrants, partly funded by taxing data centers, AI tokens, or AI company revenue",
      "Right to a U.S.-based human customer-service agent on request, AI disclosure on job postings, a 120-day WARN Act notice period, and a right for individuals to set a price companies must pay to use their personal data",
    ],
    regulatoryPhilosophy:
      "Bargain over the machines rather than regulate the models. Gallego treats AI as the next round of the offshoring and automation that hollowed out Arizona's blue-collar economy, and answers it with labor-law tools: sectoral bargaining over technology adoption, human-review mandates, deployment conditions written into industry permission, and taxes that make automation pay what labor pays. The rhetorical commitment to 'slow AI development' is real, but the instruments act on deployment and on the infrastructure buildout rather than on model development — there is no testing, licensing, or frontier-safety provision anywhere in the plan. Data centers are treated as a revenue base and a ratepayer threat, not a land-use question.",
    strengths: [
      "Puts workers inside the adoption decision through sectoral technology bargaining, rather than compensating them after the fact — a lever almost no other proposal on the map reaches",
      "The deployment-conditions provision is the only one in the landscape that contemplates hard caps on automation in specific industries, giving policymakers a tool between laissez-faire and a moratorium",
      "Names a precise tax base where others leave it blank — a 10% excise on data center gross receipts — and pairs it with the full set of cost-recovery rules that keep grid costs off ratepayers",
      "Human review of AI-driven hiring, discharge, and discipline, plus limits on worker data and surveillance wage setting, addresses the AI harms workers are already experiencing rather than speculative ones",
      "Treats the AI bet as a financial risk as well as a displacement risk — asking what happens to workers if the productivity gains never arrive — which almost no proposal on the map considers",
    ],
    weaknesses: [
      "Despite opening with 'we must slow AI development and regulate it,' the plan contains no instrument that does either — no testing, licensing, safety standards, or liability provisions for the models themselves",
      "The funding mechanism for its flagship jobs program is a menu ('data center tax, token tax, and/or excise tax'), and the same menu is spent a second time on unemployment insurance, so the revenue is committed twice without being raised once",
      "A 10% gross-receipts excise on data centers stacked with repeal of depreciation and SALT deductions is designed to deter the buildout, which sits awkwardly with the plan's own enthusiasm for Arizona's chip and AI manufacturing boom",
      "Deployment conditions as strong as hard caps and bans on complete automation are proposed without saying who decides which industries qualify, through what process, or on what evidence",
      "It is a campaign-style platform, not legislation — most AI items begin with 'explore,' 'consider,' or 'promote,' and none is drafted",
      "Silent on child safety, copyright, deepfakes, preemption, and catastrophic risk",
    ],
    layers: {
      incidence: {
        frontier: "secondary",
        apps: "primary",
        hyperscalers: "primary",
        chips: "indirect",
      },
      base:
        "Data center gross receipts; employers that automate; a menu of token and AI-revenue taxes",
      note:
        "The only firm base in the plan is data center gross receipts, and with depreciation and SALT repeal stacked on top, the hyperscalers carry the heaviest and most specific burden on this map short of a moratorium. The labor instruments — the robot tax, technology bargaining, human-review mandates, and deployment caps — assess the employer doing the automating, which is the app layer and enterprise adopters, not the labs. The frontier layer appears only through the floated token tax and revenue excise, which are options rather than commitments. The ban on Chinese chips and components in data centers shifts demand toward domestic suppliers, so the chip layer is touched as a beneficiary rather than a payer.",
    },
    dataCenter: {
      posture: "conditional",
      addresses: [
        "electricity",
        "tax",
        "jobs",
      ],
      decisionMaker:
        "The federal tax code and grid cost-allocation rules",
      summary:
        "Accepts that data centers will be built and makes them pay for it on every axis at once: a 10% excise on gross receipts, repeal of bonus depreciation and SALT deductions, full cost recovery for grid upgrades, a requirement to bring new generation that survives abandonment, a ban on Chinese chips and components, and pressure for Project Labor and Community Benefits Agreements. Siting, water, and local authority go unaddressed.",
    },
    chartPositions: {
      "enforcement-scope": { x: 90, y: 75 },
      "prevention-authority": { x: 78, y: 50 },
      "innovation-worker": { x: 92, y: 20 },
      "preemption-obligations": { x: 82, y: 10 },
    },
    contrast: {
      slug: "casar-ai-tax",
      title: "Gallego vs. Casar: the same jobs program, two theories of the tax",
      body: "Both route AI revenue into federally funded public service jobs doing care and community work that automation cannot easily reach. Casar has already written the tax: an excise on foundation-model developers, measured in tokens or revenue and indexed to unemployment. Gallego leaves the jobs program's funding as a menu, and his one fully specified AI tax lands somewhere else entirely — a 10% excise on data center gross receipts, which assesses the hyperscalers that own the buildings rather than the labs that train the models. Gallego also reaches the adoption decision itself, through sectoral technology bargaining and deployment caps, which Casar's purely fiscal bill never touches.",
    },
  },
  {
    slug: "ca-sb53",
    name: "California SB 53 — Transparency in Frontier AI Act",
    shortName: "CA SB 53",
    sponsor: "Sen. Scott Wiener (D-San Francisco); signed by Gov. Newsom",
    year: "2025",
    introduced: "2025-09-29",
    instrument: "state-law",
    sources: [
      {
        label: "Chaptered bill text",
        url: "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260SB53",
        kind: "text",
      },
      {
        label: "Governor's signing release",
        url: "https://www.gov.ca.gov/2025/09/29/governor-newsom-signs-sb-53-advancing-californias-world-leading-artificial-intelligence-industry/",
        kind: "official",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "disclosure",
    preemption: "not-applicable",
    color: "#2563eb",
    primaryFrame: "Transparency",
    oneLiner:
      "Requires frontier developers to publish transparency reports and report serious safety incidents, and large ones to publish a safety framework.",
    summary:
      "California's evolution from the vetoed SB 1047 to SB 53 illustrates the real-time negotiation between ambition and political feasibility in AI governance. Signed September 29, 2025 and in force since January 1, 2026, SB 53 works in two tiers. Every frontier developer (a model trained above 10^26 operations) must publish a transparency report before deploying a new frontier model, must not make materially false statements about catastrophic risk, and must report critical safety incidents to the Office of Emergency Services within 15 days, or within 24 hours to an appropriate authority if there is an imminent risk of death or serious injury. Large frontier developers, those with more than $500M in annual revenue, must also publish a frontier AI framework, send OES summaries of their catastrophic-risk assessments, including a quarterly summary of risks from internal use, and face civil penalties of up to $1 million per violation in suits brought by the Attorney General.",
    keyProvisions: [
      "Two tiers: frontier developers (models trained above 10^26 operations) and large frontier developers (also above $500M in annual revenue)",
      "All frontier developers: transparency report before deploying a new or substantially modified frontier model; no materially false or misleading statements about catastrophic risk; critical safety incident reports to OES within 15 days, or within 24 hours to an appropriate authority, including law enforcement, if there is imminent risk of death or serious injury",
      "Large frontier developers: a published frontier AI framework covering catastrophic-risk thresholds, mitigations, third-party assessment, cybersecurity for unreleased weights, and risks from internal use, including a model circumventing oversight; periodic catastrophic-risk summaries to OES, and a summary of internal-use risk every three months",
      "Civil penalties up to $1 million per violation for large frontier developers, enforced only by the Attorney General",
      "Whistleblower protections for employees who report catastrophic risks or violations, with an anonymous internal reporting channel",
      "CalCompute: a consortium to design a public cloud computing cluster",
      "OES may designate substantially equivalent federal incident-reporting standards as satisfying the state requirement; frameworks must describe how they incorporate national and international standards and industry best practices",
      "Preempts local ordinances on frontier developers' management of catastrophic risk adopted on or after January 1, 2025",
      "No kill switch requirement or pre-deployment testing regime",
    ],
    regulatoryPhilosophy:
      "Iterative and transparency-driven, with an explicit off-ramp to equivalent federal standards. California's shift from SB 1047's mandate-heavy approach to SB 53's transparency-first model reflects the political difficulty of imposing pre-deployment requirements on frontier developers headquartered in the state. Disclosure over prohibition is the guiding principle, but the disclosures are enforceable: a large developer that fails to publish, misstates its risks, skips an incident report, or departs from its own framework faces Attorney General penalties.",
    strengths: [
      "Transparency-first approach is politically achievable where SB 1047's mandate-heavy predecessor was not — iterative governance that can actually be implemented",
      "The $500M revenue threshold reserves the heaviest duties and all penalties for the largest frontier developers, while smaller developers training at the frontier still have to publish transparency reports and report incidents",
      "Critical safety incident reporting with a 24-hour window for imminent harm creates real accountability for the most dangerous failures",
      "Lets OES accept equivalent federal incident-reporting standards, signalling willingness to harmonize with a federal regime and reducing fragmentation risk",
      "Demonstrates that state-level AI governance can evolve in response to industry and political feedback without abandoning the regulatory project",
    ],
    weaknesses: [
      "SB 53 is the tombstone of SB 1047 — California had the chance to set a real safety standard and instead caved to industry lobbying, producing a disclosure regime whose only sanction is a fine capped at $1 million per violation, a rounding error for a company that size",
      "Transparency reports are a compliance theater — companies will disclose what makes them look good and obscure what does not, and there is no mechanism to verify accuracy",
      "No pre-deployment testing, no kill switch, no liability — SB 53 asks companies to tell us about dangerous AI after they have already released it to the public",
      "Below $500M in revenue, a developer training at the frontier owes reports but faces no penalty for ignoring them, a loophole large enough to drive a frontier model through",
      "By retreating from SB 1047, California signaled to every other state that industry pressure works — making meaningful state-level regulation harder everywhere",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "none",
        hyperscalers: "none",
        chips: "none",
      },
      base:
        "Frontier developers above 10^26 operations, with heavier duties above $500M in revenue",
      note:
        "A compute-plus-revenue threshold is a layer selector. It reaches the frontier layer and nothing else, and because the obligation is disclosure rather than assessment, the cost is compliance overhead rather than a transfer. No other layer is touched.",
    },
    chartPositions: {
      "enforcement-scope": { x: 30, y: 75 },
      "prevention-authority": { x: 20, y: 30 },
      "innovation-worker": { x: 25, y: 70 },
      "preemption-obligations": { x: 65, y: 15 },
    },
  },
  {
    slug: "ca-newsom-eo",
    name: "Gov. Newsom — Executive Order N-9-26 on Independent AI Oversight and a Kill Switch",
    shortName: "Newsom EO",
    sponsor: "Gov. Gavin Newsom (California)",
    year: "2026",
    introduced: "2026-09-18",
    instrument: "executive-order",
    sources: [
      {
        label: "Signed Executive Order N-9-26 (PDF)",
        url: "https://www.gov.ca.gov/wp-content/uploads/2026/09/FINAL-N-9-26-AI-EO-9.18.26-SIGNED.pdf",
        kind: "text",
      },
      {
        label: "Governor's press release",
        url: "https://www.gov.ca.gov/2026/09/18/governor-newsom-issues-executive-order-to-accelerate-independent-oversight-and-advance-the-creation-of-an-ai-kill-switch/",
        kind: "official",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "intervention",
    preemption: "opposes",
    color: "#0c4a6e",
    primaryFrame: "State independent verification + kill switch",
    oneLiner:
      "Sets deadlines for California’s laws on independent AI verifiers and auditors, and orders recommendations on onsite audits and a kill switch for frontier models.",
    summary:
      "A California executive order signed September 18, 2026, nine days after Newsom signed SB 813, which creates a state framework for certifying independent verification organizations (IVOs) to assess AI models for safety risk, and AB 1405, which creates a state registry of AI auditors with independence, transparency, and integrity standards. Citing attempted AI-assisted bioweapons development and AI agents defeating lab security protocols and hacking other companies undetected for months, the order sets implementation deadlines for both laws — IVO application criteria posted by May 1, 2027 and the auditor registry stood up by December 1, 2027 — and directs the Government Operations Agency, with the Office of Emergency Services and national experts, to recommend by November 16, 2026 how state law should be strengthened. The recommendations must address at least four proposals: embedding designated IVOs onsite in every large frontier developer's lab for periodic audits and evaluations; requiring that the safety frameworks, transparency reports, and risk assessments filed under SB 53 be independently verified; requiring a 'kill switch' for frontier models whose efficacy an IVO verifies on an ongoing basis; and expanding the critical safety incidents developers must report to cover loss-of-control incidents. Newsom paired it with a call for Congress to adopt California's framework or treat it as 'a floor, not a ceiling.' GovOps delivered the recommendations on time, released November 18, 2026 as a separate entry on this map.",
    keyProvisions: [
      "Implementation deadlines for SB 813: the Government Operations Agency must post IVO application requirements, procedures, and criteria by May 1, 2027",
      "Implementation deadlines for AB 1405: the AI auditor registry and its independence standards must be in place by December 1, 2027",
      "Recommendations due November 16, 2026, developed with Cal OES and national experts, on the technical feasibility and efficacy of amending state AI safety law",
      "Proposal: require every large frontier developer to embed a designated IVO onsite in its labs for periodic audits and evaluations",
      "Proposal: require the safety frameworks, transparency reports, and risk assessments filed under state law to be independently verified to IVO-determined standards",
      "Proposal: require a 'kill switch' for frontier models, with an IVO verifying its efficacy on an ongoing basis",
      "Proposal: expand reportable critical safety incidents to cover loss-of-control incidents like those recently reported by large frontier developers",
    ],
    regulatoryPhilosophy:
      "Verification inside the lab, under state authority. Where SB 53 asked frontier developers to disclose and report, the order's agenda would make disclosure verifiable and oversight continuous: auditors resident in the lab, filings checked against an independent standard, and a shutdown mechanism whose function is itself audited. It is explicitly a response to federal inaction and an argument against preemption, positioning California's statutes as the national baseline. As an executive order it binds only state agencies; everything it proposes for developers requires new legislation.",
    strengths: [
      "Embedding verifiers onsite addresses the core weakness of periodic audits — that labs control what auditors see and when — and is the most intrusive oversight design on the map",
      "Verifying SB 53 filings closes the gap in the transparency model, under which developers' safety frameworks and incident reports are published but never checked",
      "Treats a kill switch as an engineering artifact to be tested continuously rather than a promise, and pairs it with loss-of-control incident reporting",
      "Builds on enacted law — SB 813 and AB 1405 already exist — rather than starting from a framework, giving it a short path from recommendation to statute",
      "Sets concrete deadlines and a two-month turnaround for recommendations, faster than any federal process on the map",
    ],
    weaknesses: [
      "The order itself obligates no developer: it sets agency deadlines and commissions recommendations, and the four headline proposals all require new legislation",
      "The 'acceleration' sets implementation dates of May and December 2027, more than a year away, for laws signed in September 2026",
      "The order does not say who would hold the kill switch or what it could stop once a model's weights have been released, copied, or distilled",
      "Onsite IVOs at every large frontier developer require an IVO profession that California is only beginning to certify, with independence standards not yet written",
      "Directly in the path of federal preemption: the FRONTIER Act as introduced and the Thune–Klobuchar draft would both displace state rules on third-party verification and incident reporting, the order's core subject matter, though the FRONTIER Act's November 2.0 draft turns its preemption into a floor",
      "Frontier safety only — the preamble gestures at sharing AI's economic benefits with workers but the order contains nothing on it",
    ],
    layers: {
      incidence: {
        frontier: "indirect",
        apps: "none",
        hyperscalers: "none",
        chips: "none",
      },
      base:
        "None directly — state agencies; the proposals it commissions target large frontier developers",
      note:
        "The order binds only California agencies, so its own incidence is nil. The agenda it sets up would land entirely on the frontier layer — embedded verifiers, verified filings, and a kill switch all attach to large frontier developers — and, unlike most state laws, would reach the labs' internal operations rather than only their published documents. Because 32 of the top 50 private AI companies are based in California by the order's own count, a state statute here functions as a de facto national rule for that layer.",
    },
    chartPositions: {
      "enforcement-scope": { x: 20, y: 60 },
      "prevention-authority": { x: 8, y: 72 },
      "innovation-worker": { x: 25, y: 50 },
      "preemption-obligations": { x: 65, y: 5 },
    },
    contrast: {
      slug: "frontier-act",
      title: "Newsom's order vs. the FRONTIER Act: the same verifiers, rival sovereigns",
      body: "Both are built on licensed independent verification organizations that assess frontier developers' risk management, and both reach internal use and loss-of-control incidents. The FRONTIER Act would license verifiers federally and permanently preempt state law on frontier risk transparency, third-party auditing and verification, and incident reporting — the exact subject matter of SB 813, AB 1405, and every proposal in Newsom's order. The order goes further than the Act in two directions: verifiers embedded onsite rather than assessing every six months, and a mandatory kill switch whose efficacy is verified continuously, where the Act relies on a Commerce Secretary's emergency order. One of them will set the rule for the labs, and whichever does will take that subject from the other.",
    },
  },
  {
    slug: "ca-govops-plan",
    name: "California GovOps — AI Safety in 2026 and Beyond: Recommendations for Legislative Enhancements to California's AI Safety Laws",
    shortName: "California AI Safety Plan",
    sponsor:
      "California Government Operations Agency with Cal OES, for Gov. Gavin Newsom (expert advisers Jason Goldman, Gillian Hadfield, Alondra Nelson, and Rob Reich)",
    year: "2026",
    introduced: "2026-11-18",
    instrument: "framework",
    sources: [
      {
        label: "GovOps report, AI Safety in 2026 and Beyond (PDF)",
        url: "https://www.govops.ca.gov/wp-content/uploads/sites/11/2026/11/FINAL_-AI-Safety-in-2026-and-Beyond-v2.pdf",
        kind: "text",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "intervention",
    preemption: "opposes",
    color: "#0369a1",
    primaryFrame: "State-set standards + mandatory licensed verification + state emergency shutdown",
    oneLiner:
      "Recommends that California set safety standards itself, have licensed outside verifiers oversee large developers continuously, and be able to order an emergency shutdown.",
    summary:
      "The recommendations Executive Order N-9-26 commissioned, dated November 16, 2026 and released by Gov. Newsom on November 18 to inform the legislature when it returns in December. It is a report, not a bill: nothing in it binds a developer until lawmakers act, and Governor-elect Xavier Becerra has reportedly pledged to take it up in January. It proposes amending SB 53 rather than replacing it, and moves California from transparency to supervision in seven steps. The state, not the companies, would set baseline safety, security, and transparency standards for every large frontier developer, with licensed independent verification organizations (IVOs) translating them into technical tests. Every large frontier developer would be overseen continuously by IVOs licensed by GovOps under SB 813, with full access to people and information and unredacted assessments shared with the state; if an IVO cannot attest to compliance, the state could order corrective action, which a developer may challenge in court before it takes effect, and a court ruling for the state could make compliance a condition of further model development. Developers would report metrics on the automation of AI research and development, including the share of compute spent on it, and the state could cap recursive self-improvement it judges catastrophically risky. Incident reporting would tighten from 15 days to 48 hours and widen to cover weight-theft attempts, every loss-of-control event, and near misses, with whistleblower protection extended to former employees and contractors. Coverage would reach models capable of catastrophic actions trained below 10^26 operations, and distilled models, with thresholds adjustable without new legislation. And each large frontier developer would keep an IVO-verified Risk Containment Protocol, a kill switch operating at the level of compute, agents, internal access, and deployment, while the state could order an immediate emergency shutdown when a developer refuses to contain a danger it has 'credible reason' to believe is an imminent catastrophic or major loss-of-control threat, in force during judicial review. CalCompute, authorized by SB 53 but never funded, would be paid for by a surcharge on IVO fees.",
    keyProvisions: [
      "State-set baseline safety, security, and transparency standards for all large frontier developers, translated into technical tests by licensed IVOs and updated as the science changes",
      "Mandatory, ongoing IVO oversight of every large frontier developer: IVOs licensed and revocable by GovOps under SB 813, with full access to personnel and information and unredacted assessments shared with the state; further independence measures such as rotation, state-assigned IVOs, and pooled payment left for the legislature to consider",
      "Corrective-action orders when an IVO cannot attest to compliance, decided by the state after engaging the developer and reviewable in court before they take effect; a court ruling for the state can compel adherence to state standards as a condition of further model development",
      "Recursive self-improvement: reporting of AI R&D automation metrics, including the share of compute spent on it, verified by IVOs as their first task, and state authority to cap the development and use of RSI judged catastrophically risky",
      "Incident reporting cut from 15 days to 48 hours (24 hours for imminent catastrophic risk unchanged), extended to weight-theft attempts, all loss-of-control events even without injury, and a near-miss channel; whistleblower protection for former employees and contractors",
      "Coverage: models capable of catastrophic actions even below 10^26 operations, distilled models, and, agreeing with the California Department of Technology, developers above a frontier R&D spending threshold as well as the $500M revenue test; thresholds adjustable without legislation",
      "Risk Containment Protocol for each large frontier developer, verified on an ongoing basis by an IVO and certified by a senior officer: intervention at the compute, agent, internal-access, and deployment levels, named people responsible for intervening, coordination with cloud and power providers, criteria for restoring a model, and testing for shutdown resistance such as weight copying and for outside access to the shutdown controls",
      "State emergency shutdown where a developer refuses to contain a danger the state has 'credible reason' to believe is an imminent catastrophic or major loss-of-control threat: immediate effect, open to a temporary restraining order but in force during judicial review, limited to the narrowest workable intervention, with a Cal OES after-action review; open-weight developers covered only for deployments they control",
      "CalCompute funded by a surcharge on IVO fees, with capacity reserved for safety research",
    ],
    regulatoryPhilosophy:
      "From disclosure to supervision, under state authority. SB 53 asked developers to write and publish their own safety rules; the plan has the state write the rules, licensed verifiers check compliance continuously with whatever access they need — on site if they require it — and the state hold both a corrective-action power and an emergency brake. It is the first government document on the map to treat recursive self-improvement as a regulated activity with a cap rather than a disclosure item. It positions California as the national baseline in the absence of Congress, saying the state 'can revisit the rules recommended in this report if Congress enacts a strong regulatory framework,' while Newsom asks Washington to treat it as 'a floor, not a ceiling.'",
    strengths: [
      "Delivers on time what Executive Order N-9-26 asked for and goes further, converting three of the order's four proposals into a full supervisory design with a path into the December legislative session",
      "State-set standards close the central gap in SB 53, under which developers can comply perfectly with a framework too weak to matter",
      "Caps on recursive self-improvement and IVO-verified R&D automation metrics address the capability most likely to outrun any fixed review cycle",
      "A capability test and coverage of distilled models fix the 10^26 threshold's blind spot, which the report illustrates with the summer 2026 Hugging Face incident",
      "The Risk Containment Protocol treats the kill switch as a tested, multi-level engineering obligation that includes cloud and power providers and shutdown resistance",
      "A 48-hour incident clock with near misses, weight theft, and loss of control is the broadest reporting regime on the map",
      "Pays for public compute out of the verification market, finally funding CalCompute",
    ],
    weaknesses: [
      "Recommendations only: every obligation requires new legislation, and the plan passes from Newsom to a new governor and a new session before any bill is written",
      "Developers still pay the IVOs that judge them; rotation, state assignment, and pooled payment are left as ideas for the legislature rather than recommended",
      "An emergency shutdown on 'credible reason' to believe a threat is imminent is a lower evidentiary bar than the FRONTIER Act's finding of imminent catastrophic risk, ARI's substantial evidence, or Anthropic's requirement that the government first win in court, and the order stays in force while it is reviewed",
      "Leaves liability, child safety, and other harms outside SB 53 for later; open-weight models get the same evaluation and verification as closed ones, but the containment and shutdown duties reach only deployments the developer controls",
      "A state cap on recursive self-improvement invites dormant Commerce Clause challenges, and the verification and incident-reporting core falls squarely within the subject areas the introduced FRONTIER Act would permanently preempt, though its 2.0 draft would drop that preemption",
      "Depends on an IVO profession that California has not yet licensed; SB 813's application criteria are not due until May 2027",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "none",
        hyperscalers: "indirect",
        chips: "none",
      },
      base:
        "Large frontier developers (above $500M in revenue, plus a proposed R&D spending test), with coverage extended to capable models below 10^26 operations and distilled models",
      note:
        "Every obligation lands on the frontier layer and reaches its internal operations — R&D automation, internal access, compute allocation — not just its published documents. Hyperscalers are touched indirectly: containment protocols must coordinate with cloud and power providers, so an emergency shutdown runs through them. IVO fees, plus a surcharge for CalCompute, are a direct charge on the frontier layer. Because most frontier developers are based in California, a statute built on this plan would function as a de facto national rule.",
    },
    chartPositions: {
      "enforcement-scope": { x: 25, y: 85 },
      "prevention-authority": { x: 8, y: 82 },
      "innovation-worker": { x: 20, y: 52 },
      "preemption-obligations": { x: 82, y: 6 },
    },
    contrast: {
      slug: "ca-newsom-eo",
      title: "From the executive order to the plan: what the recommendations added",
      body: "Executive Order N-9-26 asked for recommendations on four proposals: verifiers embedded onsite in the labs, verified SB 53 filings, an IVO-verified kill switch, and loss-of-control incident reporting. The plan delivered three of them and built a supervisory regime around them. It did not make embedded verifiers a requirement: verifiers set their own access terms, which may include on-site verification if they need it. Verification became mandatory and continuous, measured against standards the state sets rather than the developers' own frameworks. The kill switch became a Risk Containment Protocol paired with something the order never mentioned: the state's own power to order an emergency shutdown, effective immediately. It added three things the order did not ask for — a cap on recursive self-improvement, coverage of capable models below 10^26 operations, and a 48-hour incident clock — and answered the order's open question of who holds the kill switch: the developer builds it, a verifier tests it, and the state can pull it.",
    },
  },
  {
    slug: "ca-ab1",
    name: "California AB 1 — AI Safety Standards, Uniform Review, and Enforcement (ASSURE) Act",
    shortName: "CA AB 1",
    sponsor:
      "Asm. Rebecca Bauer-Kahan (D); principal coauthor Sen. Steve Padilla (D); coauthor Asm. Robert Rivas (D)",
    year: "2026",
    introduced: "2026-12-07",
    instrument: "bill",
    sources: [
      {
        label: "Bill text (as introduced)",
        url: "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202720280AB1",
        kind: "text",
      },
      {
        label: "Attorney General Bonta release on the AI bills he sponsors",
        url: "https://oag.ca.gov/news/press-releases/attorney-general-bonta-sponsors-ai-bills-urgently-needed-respond-evolving-risks",
        kind: "official",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "intervention",
    preemption: "not-applicable",
    color: "#155e75",
    primaryFrame: "State-assigned embedded evaluators + pre-release evaluation + state emergency orders",
    oneLiner:
      "Would bar large developers from releasing a frontier model until a state-assigned evaluator has tested it, and let the state order a model stopped.",
    summary:
      "Assembly Bill 1 of California's 2027–28 session, introduced December 7, 2026 by Asm. Rebecca Bauer-Kahan with Sen. Steve Padilla as principal coauthor. It is an urgency statute, so it would take effect on signing but needs a two-thirds vote in each house. It rewrites SB 53 in place, renames it the AI Safety Standards, Uniform Review, and Enforcement (ASSURE) Act, and turns much of the GovOps plan released in November into bill text, going further on verification. Coverage moves from revenue to spending and capability. A frontier model is one trained above 10^25 operations, counting fine-tuning and synthetic-data generation, or one that has or is reasonably likely to have a dangerous capability at any compute. Developers spending less than $10 million a year on frontier R&D are excluded, and the heaviest duties fall on large frontier developers spending more than $100 million, replacing SB 53's $500 million revenue test. Catastrophic risk no longer requires 50 deaths or $1 billion in damage: it now covers a model contributing to even one death or serious injury in a critical safety incident, theft of unreleased weights, and recursive self-improvement outside an evaluation. Every frontier developer must keep a risk containment protocol able to suspend its models promptly. Before using or releasing a model in a way that could affect third parties, it must mitigate catastrophic risk until the likelihood is 'negligible', and it must suspend the model if the risk stops being negligible. It must also maintain active and continuous human oversight and log every action its models take. Large developers must notify Cal OES 30 days before their first frontier-scale training run. Within 30 days the office, consulting GovOps, assigns one or more embedded evaluators: private firms that, from December 2027, must come from the state's AI auditor registry. Each is rotated out after three years, can be removed only by the state, and is paid by the developer at a reasonable market rate. Evaluators get access to information, staff, compute, facilities, and models, and can direct the developer's own evaluations. They evaluate every frontier model before it is used or released, and the model may not ship until they report. They also assess catastrophic risk every 90 days against the developer's quarterly unredacted risk reports, verify a new published 'safety investment ratio', investigate incidents when the state asks, and publish signed reports. Incident reporting tightens from 15 days to 24 hours, or one hour when lives are at imminent risk. Cal OES gains rulemaking, corrective-action, and emergency-order powers, including the power to order a developer to stop developing or using a model, and a new California Frontier AI Preparedness Center. Penalties rise to the greater of $1 million or a share of global revenue per violation per day, with the share left blank in the introduced text.",
    keyProvisions: [
      "Coverage: frontier models trained above 10^25 operations (counting fine-tuning, reinforcement learning, and synthetic-data generation), or with a dangerous capability at any compute; developers spending under $10M a year on frontier R&D excluded; large frontier developers above $100M in frontier R&D spending, replacing the $500M revenue test",
      "Catastrophic risk redefined from 50 deaths or $1B in damage to a model contributing to one death or serious injury (or property damage, amount left blank) in a critical safety incident, unauthorized access to unreleased weights, or recursive self-improvement outside an evaluation; dangerous capabilities include CBRN and cyber uplift, undermining mitigations, recursive self-improvement, and self-replication",
      "All frontier developers: notify Cal OES before first use or release; a risk containment protocol able to promptly suspend research, development, use, and release; mitigate until the likelihood of catastrophic risk is negligible before use or release that could affect third parties, and suspend when it is not; active and continuous human oversight; a tamper-resistant log of every model action kept for five years",
      "Large frontier developers: frameworks reviewed quarterly and expanded to cover internal use, chain-of-thought legibility and faithfulness, suspension decisions, and models monitoring models; transparency reports at release; unredacted quarterly risk reports to Cal OES, including evaluations of evading monitoring and detecting tests; an annual 'safety investment ratio' that cannot be published until an evaluator verifies it",
      "Embedded evaluators: assigned by Cal OES with GovOps within 30 days of a large developer's 30-day pre-training notice; from Dec 1, 2027, drawn from the GovOps AI auditor registry; no more than three consecutive years at one developer; the developer may object only on qualifications and only the state can remove them; paid by the developer at a reasonable market rate; exempt from state contracting rules",
      "Evaluator access to information, personnel, compute, facilities, and models, including evaluations run at the evaluator's direction, with anything a developer's own risk staff can see presumed necessary; a negotiated on-site access agreement the developer must publish",
      "Evaluator duties: evaluate every frontier model before use or release and after material modification, and no use or release until it reports; independent catastrophic-risk assessments every 90 days from April 1, 2027; annual compliance reports; prompt notice of violations and incidents; verification of the safety investment ratio; incident investigations at Cal OES's direction; signed reports with a methodology and conflicts appendix, published on the evaluator's website after a 14–21 day comment window",
      "Incident reporting cut from 15 days to 24 hours, and from 24 hours to one hour for imminent risk to life, by developers and evaluators alike; near misses and weight theft covered; affected third parties notified within 48 hours",
      "Cal OES rulemaking, including emergency regulations; corrective-action orders by regulation; and emergency orders to cease research, development, use, or release, contain an incident, disclose information, or admit an evaluator on 3 days' notice",
      "A California Frontier AI Preparedness Center in Cal OES by 2028, with a frontier AI response team and up to 10 frontier AI safety officers appointed by the Governor, who must divest frontier-developer holdings; automation of AI R&D named a significant risk factor",
      "Attorney General penalties up to the greater of $1M or a blank share of global revenue per violation per day ($3M for subsequent violations); whistleblower protection extended to contractors, advisors, and board members, to disclosures to Cal OES, the Legislature, and evaluators, and to any specific and substantial danger to public safety",
    ],
    regulatoryPhilosophy:
      "Supervision from inside the lab, under state authority, with the state choosing the supervisor. SB 53 asked developers to describe their own risk management. The GovOps plan proposed licensed verifiers that developers would hire. AB 1 has the state assign the verifier, keep it on site, rotate it every three years, and make release wait for its evaluation. It also lowers what counts as catastrophic from mass casualties to a single death, and requires developers to keep that risk negligible rather than merely report it. Public visibility is a design choice: evaluators publish signed reports, and developers publish what they send the state. The bill keeps one feature of the market model — the developer still pays its evaluator — and it is written as an urgency measure, on the premise that the risks are near enough to justify a two-thirds vote.",
    strengths: [
      "The first state bill to have the state assign every outside verifier and rotate it, settling the question the GovOps report left open; a developer can object only that an evaluator is unqualified, and only the state can remove one",
      "Release waits for an evaluation: no frontier model may be used or released in a way that could affect third parties until an embedded evaluator has tested it and reported to the state",
      "Access is broad and presumed: anything the developer's own risk staff can see is deemed necessary unless the developer proves otherwise, and evaluators can direct the developer's evaluations rather than review its results",
      "Among the most public of the verification designs: evaluators publish signed reports with their methods and conflicts disclosed, and developers must publish redacted versions of what they send the state within 30 days",
      "Capability-based coverage at any compute and a spending test reach the developers SB 53's revenue line missed, and one of the fastest incident clocks on the map — 24 hours, or one hour — applies to evaluators as well as developers",
      "Treats recursive self-improvement outside an evaluation as a catastrophic risk in itself, so the negligible-likelihood standard and required human oversight apply to it before any incident",
      "A verified safety investment ratio gives the public a comparable measure of how much each lab spends on catastrophic-risk work",
    ],
    weaknesses: [
      "The developer still pays its evaluator directly: assignment and rotation remove the choice, but every evaluator's revenue still comes from the firm it judges, unlike the pooled funds in FRONTIER 2.0, SAFE, and Kelly's Examiner Act",
      "The timeline cannot be met as written: the first risk reports are due March 31, 2027 and the first evaluator assessments April 1, 2027, before the auditor registry exists in December 2027 and before an urgency bill introduced in December could plausibly pass and evaluators be assigned",
      "'Negligible' is undefined, and catastrophic risk now includes a single death, so the core standard could block nearly any release or mean whatever the regulator decides; the revenue-based penalty and the property-damage thresholds are left blank",
      "The gate is completion, not approval: once the evaluator reports, the developer may ship whatever it found unless Cal OES issues an order, and corrective-action orders depend on regulations not yet written",
      "Cal OES's emergency orders, including halting development, carry no time limit or court authorization in the bill itself, unlike the 72-hour and 14-day limits in Kelly's bill or FRONTIER 2.0's court authorization",
      "Makes no appropriation: the Preparedness Center and safety officers depend on future budgets, the officers serve at the Governor's pleasure, and an emergency-services agency must build frontier-AI capacity from scratch",
      "Squarely within the subject matter the FRONTIER Act as introduced and the Thune–Klobuchar draft would preempt, though FRONTIER 2.0 would set a floor instead",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "none",
        hyperscalers: "indirect",
        chips: "none",
      },
      base:
        "Frontier developers spending $10M or more a year on frontier R&D (models above 10^25 operations or with dangerous capabilities); embedded evaluators and the heaviest duties above $100M",
      note:
        "Everything lands on the frontier layer and reaches its internal operations: training notice, logs of every model action, on-site evaluators, and a release that waits for their evaluation. Evaluator fees at market rates are a direct charge on that layer, much as audit fees are for public companies. Hyperscalers are touched only indirectly: an emergency order may require 'a person' to take actions needed to contain an incident, which can reach the clouds that host frontier training. The spending test and capability trigger widen the base beyond SB 53's handful of $500M-revenue firms.",
    },
    chartPositions: {
      "enforcement-scope": { x: 20, y: 94 },
      "prevention-authority": { x: 5, y: 92 },
      "innovation-worker": { x: 14, y: 40 },
      "preemption-obligations": { x: 94, y: 16 },
    },
    contrast: {
      slug: "ca-govops-plan",
      title: "From the plan to the bill: what AB 1 kept and what it changed",
      body: "AB 1 adopts most of the GovOps plan's structure: a Risk Containment Protocol, capability-based coverage below 10^26 operations, a spending test, tighter incident reporting, near-miss and weight-theft incidents, wider whistleblower protection, and a state power to order an emergency stop. On verification it goes further than the plan. The plan kept developers hiring their own verifiers and left rotation, state assignment, and pooled payment for the legislature; AB 1 adopts assignment and rotation but not the pool, so the state picks the evaluator and the developer pays it. It adds what the plan did not ask for: a standing on-site access agreement the developer must publish, a rule that no model ships before evaluation, a 24-hour and one-hour incident clock rather than 48 hours, and published evaluator reports. It also changes the substance. Where the plan had the state set baseline standards and cap recursive self-improvement, AB 1 writes the standard into statute: negligible likelihood of a catastrophic risk redefined to include a single death and recursive self-improvement outside an evaluation.",
    },
  },
  {
    slug: "ca-sb27",
    name: "California SB 27 — Very Large Frontier Developers: Research and Development Reports",
    shortName: "CA SB 27",
    sponsor: "Sen. Josh Becker (D)",
    year: "2026",
    introduced: "2026-12-07",
    instrument: "bill",
    sources: [
      {
        label: "Bill text (as introduced)",
        url: "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202720280SB27",
        kind: "text",
      },
      {
        label: "Attorney General Bonta release on the AI bills he sponsors",
        url: "https://oag.ca.gov/news/press-releases/attorney-general-bonta-sponsors-ai-bills-urgently-needed-respond-evolving-risks",
        kind: "official",
      },
      {
        label: "Palo Alto Online: Becker announces bill",
        url: "https://paloaltoonline.com/technology/2026/12/07/menlo-park-lawmaker-announces-bill-to-slow-development-of-self-improving-ai",
        kind: "reporting",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "intervention",
    preemption: "not-applicable",
    color: "#164e63",
    primaryFrame: "Statutory cap on R&D compute + monthly public compute reporting + state-adjustable limits on capability growth",
    oneLiner:
      "Would make the highest-spending developers report monthly on computing power and AI use in research, and cap the share of computing power used for capabilities research.",
    summary:
      "A California Senate bill introduced December 7, 2026 by Sen. Josh Becker, the same day as AB 1, and like it an urgency statute that would take effect on signing but needs a two-thirds vote. Where AB 1 is about who checks the labs, SB 27 is about how fast they may go. It is the first bill text on this map to put a limit on automated AI research and development into statute. It adds a new top tier to SB 53: very large frontier developers, those spending more than $1 billion a year on frontier R&D, counting staff pay including equity and compute bought or leased. It also lowers the chapter's frontier-model threshold from 10^26 to 10^25 operations. From May 2027 each very large developer must publish a 'frontier visibility report' every month. The report assesses the capabilities of its most capable model, released or not, and gives the results of an anonymous survey asking its researchers how much AI tools change their productivity. It also splits all compute used by or for the developer into serving customers, safety and security, capabilities research, and other uses, including the share of safety and research compute spent on work models start and carry out without human direction. Compute that others use to produce data for the developer, or to serve it models, counts as the developer's. From October 2028 an independent verification organization licensed under SB 813 must verify each report. From April 1, 2027 a very large developer may not spend more than a set share of its compute on capabilities research; the percentage is blank in the introduced text. For a set number of days after a model's weights last change, also blank, the developer may train, evaluate, serve, or secure the model but not otherwise operate it, or use what it produces to improve architectures or training. Every quarter from July 2027 Cal OES must review the cap. By regulation it may change the cap or replace it with other measures to prevent 'critical capability escalation', including limits on the level or rate of capability growth, on the use of models for AI research, or a minimum share of compute for safety, and it must weigh how fast foreign developers are advancing. The Attorney General enforces the bill through injunctions and penalties of up to the greater of $1 million or a blank share of global revenue per violation per day.",
    keyProvisions: [
      "A new top tier: very large frontier developers, with more than $1B in the past 12 months spent on frontier R&D, evaluation, and security, counting employee and contractor pay (including equity) and compute bought, leased, or used as a service",
      "Lowers the chapter's frontier-model threshold from 10^26 to 10^25 operations, which also widens SB 53's coverage",
      "Monthly frontier visibility reports from May 5, 2027: a capability assessment of the developer's most capable model, released or not; an anonymous survey of R&D staff on how frontier models change their productivity, with the questions and response counts; total compute and its split among serving customers, safety and security, capabilities R&D, and other uses, with the methodology",
      "Reports the share of safety and R&D compute spent on activities a model starts and executes without human direction for that activity, even if humans monitor or could stop it; compute others use to produce data or serve models for the developer counts as its own; supplements within 10 days of a material change",
      "Independent verification: from October 1, 2028, a report is not compliant unless an SB 813 independent verification organization has verified it, and the report must name the verifier and what it checked; an intent clause promises later legislation for embedded evaluators to verify reports and compliance with the cap",
      "A cap from April 1, 2027: a very large developer may not use more than a set percentage (blank in the introduced text) of its total compute for capabilities R&D, defined as any use other than serving customers or safety and security",
      "A waiting period: for a set number of days (blank) after a model's weights last change, the developer may only train, evaluate, serve, or secure it, and may not use what it generates to materially improve architectures or training processes",
      "Quarterly Cal OES review from July 1, 2027, with power to modify the cap or replace it by regulation with limits on the level or rate of capability advancement, on R&D compute, or on using models for AI R&D, or with a minimum compute share for safety; required factors include automation of R&D and foreign developers' progress; written findings; emergency regulations allowed",
      "Redactions allowed for trade secrets, cybersecurity, public safety, and national security, with unredacted reports sent to Cal OES; submissions confidential and exempt from the Public Records Act, shareable with the Governor, Attorney General, federal government, and other agencies",
      "Attorney General injunctions and civil penalties up to the greater of $1M or a blank share of global revenue per violation per day, rising to $3M or a blank share after a final judgment, for any frontier developer violating the chapter",
    ],
    regulatoryPhilosophy:
      "Buy time by rationing it. SB 27's findings say capabilities are advancing faster than developers, experts, or governments can assess the risks, and that the state can help preserve that time by limiting how much compute, and how much of their own models' work, the largest labs put into building the next model. It treats recursive self-improvement as an input to be measured and capped before an incident, not a capability to be tested for afterward. The cap is a share of compute rather than an absolute amount, set in statute and then handed to an agency to tune every quarter against how fast the field, including foreign developers, is moving. Measurement comes first and is public: the bill publishes the compute split that federal RSI proposals keep confidential, and relies on monthly self-reporting until verifiers arrive in 2028.",
    strengths: [
      "The first bill text on the map with a statutory limit on automated AI R&D: a cap on the share of compute the largest developers spend on capabilities research, in force from April 2027 and reviewed every quarter",
      "Measures what the RSI debate turns on, every month and in public: the compute split, the share run without human direction, researchers' own estimates of AI uplift, and the capabilities of models not yet released",
      "Publishes the numbers that the RSI Safety Act, SAFE, and ARI's blueprint keep confidential, including how much compute goes to capabilities research, subject only to justified redactions",
      "The waiting period targets the specific mechanism of concern, a newly trained model being turned on its own developer's research before anyone has had time to evaluate it, without delaying customer access",
      "Closes obvious workarounds: compute bought from others to produce data or serve models counts toward the developer's totals, and experiments count whether or not they involve a frontier model",
      "Adjustable rather than fixed: Cal OES can replace a crude compute share with rate limits or a minimum safety allocation, but must publish findings and weigh foreign developers' progress",
      "A $1B spending test confines the cap to the few labs at the frontier",
    ],
    weaknesses: [
      "The bill's two central numbers, the cap percentage and the waiting period, are blank, so the introduced text does not yet say how much it would constrain anyone",
      "A cap on the share of compute rather than the amount lets a developer expand research by expanding customer traffic, rewards reclassifying work as serving customers or safety, and falls hardest on research-heavy labs with small inference businesses",
      "The cap starts in April 2027 but verification not until October 2028, so for 18 months compliance rests on the developer's own monthly numbers; embedded evaluators appear only as a statement of intent",
      "Delegates to an emergency-services agency the power to limit the rate of capability advancement at the world's largest AI companies, under a standard ('necessary to prevent critical capability escalation') with factors but no thresholds",
      "A single state limiting frontier R&D compute wherever it is used invites dormant Commerce Clause and extraterritoriality challenges, and its own findings concede the question of foreign competitors it cannot bind",
      "Overlaps AB 1 without reconciling with it: both lower the threshold to 10^25 and rewrite penalties for the same chapter, while SB 27 keeps the $500M revenue test that AB 1 replaces with a $100M spending test",
      "Squarely within the subject matter the FRONTIER Act as introduced and the Thune–Klobuchar draft would preempt",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "none",
        hyperscalers: "indirect",
        chips: "none",
      },
      base:
        "Very large frontier developers spending more than $1B a year on frontier R&D (reports, cap, and waiting period); all frontier developers above 10^25 operations for penalties under the chapter",
      note:
        "The reporting, the cap, and the waiting period fall on a handful of frontier labs, and they reach the labs' internal compute allocation rather than their products. Because compute that others use on a developer's behalf counts, cloud providers that host frontier training would have to support the accounting, and a binding cap would shift some of their frontier customers' demand from research to serving. The cap is a share rather than an amount, so it does not by itself reduce total compute demand, and the chip layer is untouched.",
    },
    chartPositions: {
      "enforcement-scope": { x: 8, y: 86 },
      "prevention-authority": { x: 18, y: 90 },
      "innovation-worker": { x: 10, y: 28 },
      "preemption-obligations": { x: 90, y: 20 },
    },
    contrast: {
      slug: "ca-ab1",
      title: "Two California bills introduced the same day: one checks the labs, one limits them",
      body: "AB 1 and SB 27 were introduced on December 7, 2026 and amend the same SB 53 chapter, but they answer different questions. AB 1 is about verification: the state assigns an embedded evaluator to each large developer, release waits for its evaluation, and Cal OES can order a stop when an incident threatens. SB 27 is about pace: the largest labs must publish monthly how their compute is split and how much of it their models run on their own, and may spend only a capped share on capabilities research. AB 1 treats recursive self-improvement as a catastrophic risk to be kept negligible model by model; SB 27 treats it as an aggregate rate to be measured and rationed. The two refer to each other: SB 27 states an intent to have embedded evaluators, AB 1's mechanism, verify its reports and its cap. They are not yet reconciled. Each rewrites the chapter's penalties, and they disagree on who counts as a large developer.",
    },
  },
  {
    slug: "il-sb315",
    name: "Illinois SB 315 — Artificial Intelligence Safety Measures Act (Public Act 104-0538)",
    shortName: "Illinois SB 315",
    sponsor:
      "Sen. Mary Edly-Allen (D) and Rep. Daniel Didech (D), with bipartisan cosponsors including Sen. Sue Rezin (R) and House Republican Leader Tony McCombie",
    year: "2026",
    introduced: "2026-07-06",
    instrument: "state-law",
    sources: [
      {
        label: "Public Act 104-0538 (PDF)",
        url: "https://ilga.gov/Documents/Legislation/PublicActs/104/PDF/104-0538.pdf",
        kind: "text",
      },
      {
        label: "SB 315 bill status",
        url: "https://www.ilga.gov/Legislation/BillStatus?GAID=18&DocNum=315&DocTypeID=SB&SessionID=114",
        kind: "official",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "verification",
    preemption: "not-applicable",
    color: "#166534",
    primaryFrame: "Audited transparency + federal interoperability",
    oneLiner:
      "Requires frontier developers to report serious safety incidents and, from 2028, large ones to publish safety frameworks and undergo a yearly independent audit.",
    summary:
      "Illinois's frontier AI law, signed July 6, 2026 after passing the House 110–0, and effective January 1, 2027. It takes the SB 53 transparency model and adds verification. Large frontier developers (frontier models above 10^26 operations, developer revenue over $500M) must write, implement, publish, and annually update a frontier AI framework covering catastrophic-risk thresholds and assessment, mitigations, third-party evaluation, cybersecurity for model weights, internal governance, and — explicitly — catastrophic risk from internal use of their models, including models circumventing oversight. Transparency reports are due before or with each new or substantially modified deployment. From 2028, large developers must retain an independent third party for an annual compliance audit, publish a summary within 30 days, and send summaries of internal-use risk assessments to the state every three months. Critical safety incidents go to the Illinois Emergency Management Agency and the Attorney General within 72 hours, or to law enforcement within 24 hours when lives are at risk. Developers must register and pay fees to operate in the state. Penalties, enforced exclusively by the Attorney General, run to $1M for a first violation and $3M for subsequent ones. An interoperability clause lets the state designate federal regimes with equivalent incident reporting and independent audits as satisfying the Act.",
    keyProvisions: [
      "Large frontier developers (>10^26 operations, >$500M revenue) must publish and annually update a frontier AI framework, including assessment of catastrophic risk from internal use and models circumventing oversight",
      "Transparency reports before or with deployment of new or substantially modified frontier models, with summaries of catastrophic-risk assessments",
      "Annual independent third-party compliance audits from January 1, 2028, with a published summary and redacted report within 30 days",
      "Critical safety incidents reported to IEMA-OHS and the Attorney General within 72 hours, or within 24 hours to law enforcement for imminent risk of death or serious injury; quarterly confidential summaries of internal-use risk",
      "Registration: no large frontier developer may develop, deploy, or operate a frontier model in Illinois without a current disclosure statement and fee, with $1,000 per day for failing to file",
      "Civil penalties up to $1M for a first violation and $3M thereafter, enforced exclusively by the Attorney General; no private right of action",
      "Interoperability: the state designates federal laws or guidance with substantially equivalent incident reporting and independent audits as satisfying the Act",
      "Whistleblower protections and internal reporting channels for covered employees; frontier model regulation declared an exclusive state power over home-rule units",
    ],
    regulatoryPhilosophy:
      "SB 53 with an auditor. Illinois keeps California's disclosure architecture — frameworks, transparency reports, incident reporting, whistleblowers — and closes its largest gap by requiring someone outside the company to check compliance every year. Like California and New York, it requires quarterly reporting on internal use, the risk that the most capable models are run inside the lab long before, or without, public release. And it is written to be absorbed: the interoperability clause invites a federal regime to satisfy it, anticipating national legislation rather than resisting it.",
    strengths: [
      "Adds independent annual audits to the transparency model, so published frameworks are checked against practice rather than taken on trust",
      "Treats internal-use risk explicitly, including quarterly reporting to the state on models used inside the lab",
      "Unanimous House passage and bipartisan Senate cosponsors, including the House Republican Leader — the broadest coalition behind any state frontier law",
      "Shares its definitions of frontier model and catastrophic risk with California and the FRONTIER Act, reducing the patchwork that preemption advocates cite",
      "The interoperability clause offers Congress a path to harmonize without preemption: pass an equivalent federal regime and Illinois steps aside on its own terms",
    ],
    weaknesses: [
      "Audits begin in 2028, more than a year after the law takes effect, and verify compliance with the developer's own framework rather than the adequacy of that framework",
      "Like SB 53 and RAISE, there is no gate: a model can ship before any audit finds a problem, and the state has no authority to stop it",
      "Penalties capped at $1M and $3M per violation are small relative to frontier developer revenue",
      "Administered by an emergency-management agency without frontier-AI technical capacity, which must stand up reporting systems and audit oversight from scratch",
      "A direct target of federal preemption: the FRONTIER Act as introduced and the Thune–Klobuchar draft would both displace its transparency, audit, and incident provisions, though the FRONTIER Act's November 2.0 draft turns its preemption into a floor",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "none",
        hyperscalers: "none",
        chips: "none",
      },
      base:
        "Frontier developers above 10^26 operations with more than $500M in revenue",
      note:
        "The same base as SB 53 and the RAISE Act, so the three state laws now land on the same handful of frontier developers with converging obligations. The registration fee is a direct charge to that layer for the cost of overseeing it. Nothing reaches deployers, the clouds, or the chip layer.",
    },
    chartPositions: {
      "enforcement-scope": { x: 20, y: 70 },
      "prevention-authority": { x: 15, y: 40 },
      "innovation-worker": { x: 25, y: 60 },
      "preemption-obligations": { x: 62, y: 10 },
    },
    contrast: {
      slug: "ca-sb53",
      title: "Illinois SB 315 vs. California SB 53: the same model, with an auditor",
      body: "Illinois copied California's structure and most of its definitions — the 10^26 threshold, the $500M large-developer line, frameworks, transparency reports, incident reporting, whistleblowers — and then added what SB 53 lacks. An independent auditor checks compliance every year. Developers register and pay for their own oversight. Incident reporting is faster, at 72 hours rather than 15 days. California has since moved in the same direction with SB 813's verification framework, and Illinois's interoperability clause points beyond both: it is written to stand down in favor of an equivalent federal regime.",
    },
  },
  {
    slug: "ny-raise",
    name: "New York RAISE Act",
    shortName: "NY RAISE",
    sponsor: "Sen. Andrew Gounardes and Assemblymember Alex Bores; signed by Gov. Hochul",
    year: "2025",
    introduced: "2025-12-19",
    instrument: "state-law",
    sources: [
      {
        label: "RAISE Act as signed (S6953B, Ch. 699 of 2025)",
        url: "https://www.nysenate.gov/legislation/bills/2025/S6953/amendment/B",
        kind: "text",
      },
      {
        label: "Chapter amendment, signed Mar 27, 2026 (S8828, PDF)",
        url: "https://legislation.nysenate.gov/pdf/bills/2025/S8828",
        kind: "text",
      },
      {
        label: "Governor Hochul's signing release",
        url: "https://www.governor.ny.gov/news/governor-hochul-signs-nation-leading-legislation-require-ai-frameworks-ai-frontier-models",
        kind: "official",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "disclosure",
    preemption: "not-applicable",
    color: "#be185d",
    primaryFrame: "Transparency with a state regulator",
    oneLiner:
      "Requires transparency reports and 72-hour incident reports from frontier developers and safety frameworks from large ones, much like California’s SB 53, and creates a state oversight office.",
    summary:
      "New York's Responsible AI Safety and Education Act was signed December 19, 2025 on the condition of a chapter amendment, which Gov. Hochul signed March 27, 2026. The amendment rewrote the law to track California's SB 53, adopting the same 10^26-operation and $500M-revenue tiers and the same frontier AI framework and transparency report duties. It takes effect January 1, 2027. Where it departs from SB 53 is in speed and supervision: critical safety incidents must be reported within 72 hours rather than 15 days, and the law creates an oversight office inside the Department of Financial Services that receives reports, holds large developers' disclosure statements, and can write rules. The Attorney General can seek civil penalties of up to $1 million for a first violation and up to $3 million for later ones.",
    keyProvisions: [
      "Two tiers matching SB 53: frontier developers (models trained above 10^26 operations) and large frontier developers (also above $500M in annual revenue)",
      "Large frontier developers publish a frontier AI framework, updated annually, covering catastrophic-risk thresholds and mitigations, third-party assessment, cybersecurity for unreleased weights, and risks from internal use",
      "All frontier developers publish a transparency report before deploying a new or modified frontier model",
      "Critical safety incidents reported to the DFS office within 72 hours, and to law enforcement within 24 hours if there is an imminent risk of death or serious injury",
      "Large frontier developers send the DFS office a summary of internal-use catastrophic-risk assessments every three months, and file a disclosure statement naming owners of 5% or more",
      "New DFS oversight office with rulemaking authority; it may designate federal rules or guidance as an alternative means of compliance",
      "Attorney General enforcement: civil penalties up to $1M for a first violation and up to $3M for subsequent violations",
      "Takes effect January 1, 2027, under the 2026 chapter amendment",
    ],
    regulatoryPhilosophy:
      "SB 53 with a regulator. After the chapter amendment the two laws share their definitions and core duties, and New York's distinctive choices are institutional: a standing office inside the Department of Financial Services, a 72-hour incident clock, a higher ceiling for repeat violations, and ownership disclosure. Like SB 53, it lets the state accept equivalent federal rules, which signals willingness to defer to a federal regime.",
    strengths: [
      "A standing DFS office gives the law a regulator that can write rules and follow up on reports, something SB 53 leaves to an emergency-services agency",
      "72-hour incident reporting window is tighter than California's 15-day standard, creating faster awareness of safety failures",
      "Mandatory public frameworks and transparency reports let independent researchers and journalists hold companies accountable",
      "Matching SB 53's definitions spares developers two incompatible state regimes on the same models",
      "Letting DFS accept federal rules as compliance signals readiness to harmonize with federal standards, positioning New York as a constructive partner rather than a rogue regulator",
    ],
    weaknesses: [
      "Penalties capped at $1M and $3M are a rounding error for companies with $500M+ in revenue — this is the appearance of enforcement without the substance, a parking ticket for a corporation",
      "No pre-deployment testing means New York waits for harm to occur before acting — a fundamentally reactive framework that treats the public as guinea pigs",
      "Zero worker protection provisions in a state where AI is already displacing financial services, media, and legal workers by the thousands",
      "The $500M revenue threshold means the law's real duties fall on roughly five companies — it is a symbolic gesture, not comprehensive governance",
      "The chapter amendment let industry rewrite a law the legislature had already passed, and it delayed the effective date by nearly a year",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "none",
        hyperscalers: "none",
        chips: "none",
      },
      base:
        "Frontier developers above a $500M revenue threshold",
      note:
        "Same selector as SB 53 after the chapter amendment, and the same result: the frontier layer alone, reached through reporting obligations backed by monetary penalties. The app, hyperscaler, and chip layers have no exposure, which is why neither state law drew organized opposition from them.",
    },
    chartPositions: {
      "enforcement-scope": { x: 32, y: 78 },
      "prevention-authority": { x: 22, y: 30 },
      "innovation-worker": { x: 25, y: 62 },
      "preemption-obligations": { x: 68, y: 15 },
    },
  },
  {
    slug: "pa-shapiro-eo",
    name: "Gov. Josh Shapiro — Executive Order 2026-05, Protecting Pennsylvania Consumers from Data Center Impacts",
    shortName: "Shapiro Data Center EO",
    sponsor: "Gov. Josh Shapiro (D-PA)",
    year: "2026",
    introduced: "2026-08-18",
    instrument: "executive-order",
    sources: [
      {
        label: "Signed Executive Order 2026-05 (PDF)",
        url: "https://www.pa.gov/content/dam/copapwp-pagov/en/oa/documents/policies/eo/2026-05.pdf",
        kind: "text",
      },
      {
        label: "Governor's press release",
        url: "https://www.pa.gov/governor/newsroom/2026-press-releases/governor-shapiro-signs-executive-order-on-data-center-developmen",
        kind: "official",
      },
    ],
    themes: ["infrastructure"],
    oversight: "none",
    preemption: "not-applicable",
    color: "#854d0e",
    primaryFrame: "State permitting conditions + local approval",
    oneLiner:
      "Ties earlier state permit review and a sales tax break for data centers to paying grid costs, conserving water, hiring locally, and making community agreements.",
    summary:
      "Signed August 18, 2026, Executive Order 2026-05 turns Pennsylvania's permitting and tax machinery into a set of conditions an AI data center must meet before the Commonwealth will help it get built. Every project is pulled out of the PA Permit Fast Track Program, and projects with peak demand over 25 MW go onto one of two tracks at the Department of Environmental Protection. A developer that commits to the state's GRID requirements — paying for the grid infrastructure it needs, conserving water, community engagement, local hiring, and community benefit agreements — holds a pre-application meeting and signs a consent order and agreement, and its permits are reviewed on a rolling basis, issuing once the project has local approval. A developer that declines is still reviewed, but only after it has every local approval and any water withdrawal or discharge authorization in hand, its permits are not issued on a rolling basis, and it is excluded from the state's permit-speed guarantees. The state's Computer Data Center Equipment Exemption is conditioned on GRID compliance, so non-compliant projects lose the sales tax break. On power, the order directs the Special Counsel for Energy Affordability to press the independent Public Utility Commission for rules under which data centers are curtailed first in grid emergencies unless they have secured their own capacity, and pay for reliability backstop auction costs and interconnection instead of other customers. State agencies may not use nondisclosure agreements on data center projects, DEP publishes a permit tracker map, and operating data centers are notified that the annual energy and water report already required by the Fiscal Code is due by July 1, 2027.",
    keyProvisions: [
      "All data center projects removed from the PA Permit Fast Track Program",
      "Projects over 25 MW: developers that sign a consent order and agreement committing to the GRID requirements get rolling DEP review, with permits issued once local approvals are in hand",
      "Developers that decline are reviewed only after all local approvals and water authorizations are secured, without rolling issuance, and outside the PAyback and Permit Decision Guarantee programs",
      "GRID requirements, enforced through the consent order and the tax exemption: pay the full cost of new electricity infrastructure, conserve water, community engagement, local hiring and training, and community benefit agreements",
      "Special Counsel for Energy Affordability to advocate at the PUC for rules that curtail data centers first in grid emergencies (unless they have secured capacity for their full demand) and charge them, not other customers, for reliability backstop auction and interconnection costs",
      "Annual energy and water reports already required by the Fiscal Code, due to DEP by July 1, 2027 and every year after",
      "No state agency under the Governor may use nondisclosure agreements on a data center project",
      "Computer Data Center Equipment Exemption conditioned on GRID compliance",
      "Public permit tracker map; DEP review of backup-generator emissions rules; DCED best practices on zoning and benefit agreements",
    ],
    regulatoryPhilosophy:
      "Welcome the buildout, on the state's terms. Shapiro does not try to stop data centers or hand communities a veto in the abstract; he uses the levers a governor actually holds — the permit queue, the utility commission, and the sales tax exemption — to make state support conditional on a package of commitments. The design is about leverage rather than prohibition: a developer that declines the conditions is not barred from Pennsylvania, but it waits for every local approval before DEP starts its review, loses rolling issuance and the permit-speed guarantees, and gives up the tax break. Local approval as a precondition for state permits puts the community decision first in sequence without creating a new right to refuse.",
    strengths: [
      "Uses levers the governor already controls — permitting, tax exemption eligibility, and utility-commission direction — so it takes effect without new legislation",
      "Puts the cost of grid upgrades on the data centers that cause them through the GRID commitments, and presses the PUC to do the same for reliability backstop auctions — the ratepayer protection most federal proposals only gesture at",
      "Curtailment-first rules would make data centers without their own capacity the first load shed in a grid emergency, rather than households",
      "Barring state agencies from nondisclosure agreements and publishing a permit tracker go at the secrecy that has kept ownership, water use, and subsidy terms out of view",
      "Enforcing the Fiscal Code's existing water and energy reports builds the baseline data that is missing almost everywhere else",
      "Conditioning the equipment tax exemption on compliance gives the requirements a price that developers will feel",
    ],
    weaknesses: [
      "An executive order binds state agencies, not developers: the obligations bite only on projects that want state permits, fast-track treatment, or the tax exemption, and a successor governor can rescind it",
      "The grid-cost and curtailment provisions are advocacy before an independent commission, and other pieces direct further work — DEP regulatory review, DCED best practices — so their force depends on rules that do not yet exist",
      "The nondisclosure ban reaches only state agencies, not the local governments and landowners who sign most data center NDAs",
      "'Strict water conservation requirements' and 'highest environmental standards' are named in the GRID requirements but not quantified in the order",
      "Removing projects from fast-track permitting slows good projects along with bad ones and may push developers toward neighboring states in the same grid region",
      "Nothing reaches the frontier labs whose demand drives the buildout; the burden falls on whoever develops and operates the facility",
    ],
    layers: {
      incidence: {
        frontier: "indirect",
        apps: "none",
        hyperscalers: "primary",
        chips: "indirect",
      },
      base: "AI data center projects seeking Pennsylvania permits, grid service, or the data center equipment tax exemption",
      note:
        "Every condition attaches to the developer and operator of the facility, which in practice means hyperscalers and the colocation firms that build for them. Frontier labs pay only through the lease and capacity terms the operator passes on, and chipmakers only through a slower buildout. The app layer, as everywhere on the data center question, is untouched.",
    },
    dataCenter: {
      posture: "conditional",
      addresses: ["siting", "electricity", "water", "tax", "jobs"],
      decisionMaker:
        "The local government approves first; state agencies then condition permits, grid service, and the tax exemption",
      summary:
        "A governor using the permit queue, the sales tax exemption, and advocacy at the utility commission to make state support conditional on paying for the grid, conserving water, local hiring, community benefit agreements, and local approval.",
    },
    contrast: {
      slug: "tx-abbott-audit",
      title: "Two governors, two weeks apart, the same lever",
      body: "Abbott's directive came on August 3 and Shapiro's order on August 18, 2026, and they reach for the same instrument: the state's control over whether a data center gets connected and supported. Texas makes the grid connection itself the checkpoint — verification against existing requirements before ERCOT approves the hookup, denial for projects that fail, and a census of subsidies, power, water, community impact, and ownership for the legislature. Pennsylvania spreads the leverage across permitting, the tax exemption, and advocacy at the utility commission, and adds two things Texas does not: local approval before state permits issue, and a bar on state agencies using nondisclosure agreements. A Republican and a Democratic governor, in two of the largest data center markets, arrived within weeks at the same position — build here, but on terms the state sets.",
    },
    chartPositions: {
      "enforcement-scope": { x: 25, y: 75 },
      "prevention-authority": { x: 10, y: 75 },
      "innovation-worker": { x: 55, y: 45 },
      "preemption-obligations": { x: 60, y: 5 },
    },
  },
  {
    slug: "tx-abbott-audit",
    name: "Gov. Greg Abbott — Directive for a Comprehensive Data Center Audit",
    shortName: "Abbott Data Center Audit",
    sponsor: "Gov. Greg Abbott (R-TX)",
    year: "2026",
    introduced: "2026-08-03",
    instrument: "executive-order",
    sources: [
      {
        label: "Directive letter to PUCT and ERCOT (PDF)",
        url: "https://gov.texas.gov/uploads/files/press/Thomas_Gleeson_Pablo_Vegas_Data_Centers_Directive_Letter_to_PUCT_ERCOT_August_2026_.pdf",
        kind: "text",
      },
      {
        label: "Governor's press release",
        url: "https://gov.texas.gov/news/post/governor-abbott-directs-comprehensive-data-center-audit",
        kind: "official",
      },
    ],
    themes: ["infrastructure"],
    oversight: "none",
    preemption: "not-applicable",
    color: "#57534e",
    primaryFrame: "Grid-connection gatekeeping",
    oneLiner:
      "Directs regulators to verify that every data center project meets state requirements before it can connect to the Texas grid.",
    summary:
      "On August 3, 2026, Governor Abbott directed the Public Utility Commission of Texas and ERCOT to carry out a comprehensive verification of every data center project before it receives approval to connect to the Texas grid. The trigger is scale: ERCOT is processing roughly 474 gigawatts of interconnection requests, about 90 percent of them from data centers — more than five times the state's record peak demand. The letter also cites data centers that failed to answer the PUC's water and power survey under the General Appropriations Act. The verification checks projects against the requirements already set by the PUC, ERCOT, and state law, and no further data centers are to move forward until it is done; any project that fails must be denied connection to the grid. Separately, to inform legislation Abbott promised in a June 10 letter, the regulators must collect five kinds of information from every project: the public financial assistance it receives or expects, including tax incentives, grants, and abatements; how much of its power it supplies itself versus drawing from the grid, including annual and peak consumption and any on-site generation; its water consumption, sources, and cooling technology; its measures on noise, lighting, setbacks, traffic, and emergency coordination; and its ownership and controlling interests. ERCOT has since sent requests for information to 257 developers in its first interconnection batch and must report its findings to the PUC on December 10, 2026.",
    keyProvisions: [
      "PUCT and ERCOT to verify and audit every data center in the interconnection process before any more are approved to move forward",
      "Projects that fail to comply with PUCT and ERCOT requirements and state law, or with the verification process, must be denied grid connection",
      "Information collected from every project to inform future legislation: public financial assistance (tax incentives, grants, abatements)",
      "Power: annual and peak consumption, grid dependency, and on-site generation",
      "Water: projected annual and peak consumption, sources, and cooling technology",
      "Community impact: noise, lighting, setbacks, traffic, and emergency coordination",
      "Ownership and controlling interests of each project",
    ],
    regulatoryPhilosophy:
      "Texans first, at the interconnection queue. Abbott does not add requirements of his own so much as insist that the existing ones be checked before a project is allowed onto the grid. The grid connection is the one approval no data center can do without, and in Texas the state controls it through ERCOT, so making it the checkpoint gives the audit force without legislation. The concern is the grid more than the community: the directive's premise is an interconnection queue several times larger than the system it would connect to.",
    strengths: [
      "Puts the checkpoint at the grid connection, the one approval every data center needs and the state fully controls through ERCOT",
      "Asks for ownership and controlling interests, the information shell companies are used to conceal",
      "Collects subsidies alongside power and water data, so the public cost of a project can be seen against its demands on shared resources",
      "Grounds the action in a concrete number — 474 GW of requests, more than five times the record peak — that makes the reliability stakes legible",
    ],
    weaknesses: [
      "A directive to two agencies rather than a rule: it sets no new standard a project must meet, only that existing requirements be verified",
      "The directive itself requires no public disclosure of what the verification finds; ERCOT's report to the PUC is the only scheduled output",
      "The subsidy, water, and community-impact information is collected for future legislation rather than judged, so no level of noise, setback, or water use fails a project today",
      "Gives communities no new role; the decision stays with state regulators",
      "As with every data center measure, the frontier labs whose demand fills the queue are reached only through their hosts",
    ],
    layers: {
      incidence: {
        frontier: "indirect",
        apps: "none",
        hyperscalers: "primary",
        chips: "indirect",
      },
      base: "Data center projects seeking connection to the ERCOT grid",
      note:
        "The audit lands on whoever applies for interconnection, which means hyperscalers and the colocation developers that build campuses for frontier labs. A lab that owns its facility carries the audit directly; one that leases is reached through its host.",
    },
    dataCenter: {
      posture: "conditional",
      addresses: ["siting", "electricity", "water", "air-noise", "tax"],
      decisionMaker: "PUCT and ERCOT, through grid-connection approval",
      summary:
        "A governor making grid connection the checkpoint: no hookup until regulators have verified compliance with existing requirements, while subsidies, power, water, community impact, and ownership are documented for the legislature.",
    },
    contrast: {
      slug: "khanna-dc-rights",
      title: "Who holds the veto",
      body: "Khanna's Data Center Bill of Rights would put the power to refuse a data center in the hands of the affected community, and defends counties and municipalities against being overruled by their states. Abbott's directive puts it with the state grid operator: a project can be turned away, but by PUCT and ERCOT, at the interconnection queue, on the basis of state requirements. Both treat the buildout as something that may be denied rather than merely priced. They disagree on who decides.",
    },
    chartPositions: {
      "enforcement-scope": { x: 20, y: 65 },
      "prevention-authority": { x: 10, y: 70 },
      "innovation-worker": { x: 30, y: 55 },
      "preemption-obligations": { x: 40, y: 5 },
    },
  },
  {
    slug: "va-spanberger-eo",
    name: "Gov. Abigail Spanberger — Executive Order 22, Virginia Data Center Accountability Framework and AI Task Force",
    shortName: "Spanberger Data Center EO",
    sponsor: "Gov. Abigail Spanberger (D-VA)",
    year: "2026",
    introduced: "2026-09-18",
    instrument: "executive-order",
    sources: [
      {
        label: "Signed Executive Order 22 (PDF)",
        url: "https://www.governor.virginia.gov/media/governorvirginiagov/governor-of-virginia/pdf/eo/eo-22-establishing-va-data-center-accountability-and-ai-initiatives.pdf",
        kind: "text",
      },
    ],
    themes: ["infrastructure"],
    oversight: "none",
    preemption: "not-applicable",
    color: "#3730a3",
    primaryFrame: "Withheld state assistance + graded standards",
    oneLiner:
      "Ends site-readiness and expedited-permitting help for new data centers of 25 MW or more, starts noise and cooling-water rules, and orders a tiered scorecard for responsible projects.",
    summary:
      "Signed and effective September 18, 2026, Executive Order 22 does two things. Its larger part implements a Virginia Data Center Accountability Framework led by the Office of the Chief Energy Officer. Effective immediately, the Virginia Economic Development Partnership may not help a new data center with peak demand of 25 MW or more through the Business Ready Sites Program, expedited permitting, or similar discretionary programs, and executive agencies may not sign or enforce nondisclosure agreements that hide material information about a proposed project, with exceptions for existing agreements and extraordinary circumstances. Most of the rest starts work that comes due later: a planning toolkit for localities within 120 days; timelines for noise and cooling-water-scarcity rules, and findings on the cumulative impact of backup generators, within 180 days; siting recommendations within 240 days; and, by the end of 2027, proposed criteria for VA-LEAD, a tiered score modeled on LEED and EnergyStar that would steer state incentives and services toward the highest-rated developers. On power, the state will press utilities, the State Corporation Commission, and PJM to charge data centers for the reliability costs they cause and to set curtailment procedures for those that have not brought their own capacity. The shorter part creates a rapid-response AI Task Force and an AI Policy Planning Unit to address workforce displacement, data privacy, and cybersecurity, review what existing Virginia law already allows, and work with other governors and the frontier developers. The order also rescinds Governor Youngkin's AI order of January 2024, leaving the standards issued under it in place until they are replaced.",
    keyProvisions: [
      "No state help through the Business Ready Sites Program, expedited permitting, or similar discretionary programs for new data centers with peak demand of 25 MW or more, effective immediately",
      "Executive agencies barred from entering into, enforcing, or requiring nondisclosure agreements that hide material information on a proposed data center; existing agreements are honored, and extraordinary circumstances such as national security are excepted",
      "VA-LEAD: a tiered scoring system covering energy, water and land use, noise, and workforce, among other factors, with proposed criteria due by the end of 2027; once established, the baseline for directing state incentives and services",
      "Department of Environmental Quality to speed up noise rules and cooling-water-scarcity rules, with the Eastern Virginia Groundwater Management Area to be designated a scarcity area",
      "Cumulative-impact review of diesel and other backup generators, with findings within 180 days",
      "Advocacy at the State Corporation Commission and PJM to assign reliability costs to data centers, and curtailment procedures for those without their own new capacity once federal regulators approve PJM's program",
      "Planning toolkit for localities within 120 days, with disclosure templates and model community benefit agreements",
      "Workforce best practices and project-level workforce reporting criteria, to be folded into VA-LEAD",
      "A rapid-response AI Task Force and an AI Policy Planning Unit, to pursue executive and legislative action on AI risk",
    ],
    regulatoryPhilosophy:
      "Withdraw the welcome mat first, then decide what earns it back. Spanberger neither pauses construction nor gives communities a new right to refuse. The order takes away discretionary state help from large projects at once, and sets agencies to build the standard by which projects would later be ranked and favored. Where Virginia lacks direct control, over rates and the regional grid, it commits the state to advocacy. The AI half reasons the same way about models: with the federal government 'ceding its authority', it says, states must do more, and the task force is to work out how.",
    strengths: [
      "The bar on site-readiness and expedited-permitting help took effect on signing and needs no new legislation",
      "Looks at the cumulative effect of backup generators across clustered facilities, where most measures look at one project at a time",
      "Moves noise and cooling water toward binding rules by the state environmental agency, rather than leaving them to disclosure or negotiation",
      "Bars executive agencies from nondisclosure agreements that keep a project's power, water, and subsidy terms from the public",
      "A tiered score would reward projects for exceeding a minimum, and gives localities a common yardstick",
    ],
    weaknesses: [
      "Most provisions order plans, criteria, or recommendations; few set a requirement a data center must meet today",
      "The VA-LEAD criteria are not due until the end of 2027, and the order does not say which incentives would depend on the score",
      "Losing expedited review and site-readiness help does not stop a project, and the order sets no condition on ordinary permits or existing tax incentives",
      "The nondisclosure ban covers only state executive agencies, not local governments or landowners",
      "Cost allocation and curtailment depend on the State Corporation Commission, PJM, and federal regulators, none of which the governor controls",
      "The AI Task Force has no regulatory power of its own, and a later governor can rescind the order",
    ],
    layers: {
      incidence: {
        frontier: "indirect",
        apps: "none",
        hyperscalers: "primary",
        chips: "indirect",
      },
      base: "New data center projects of 25 MW or more that would otherwise seek discretionary state help in Virginia, and facilities subject to the noise, cooling-water, and generator reviews",
      note:
        "The burden falls on whoever develops and operates the facility: hyperscalers and the colocation firms that build for them. Frontier labs feel it through lease terms and capacity, and chipmakers through a slower buildout. The AI Task Force coordinates with frontier developers but puts no duty on them.",
    },
    dataCenter: {
      posture: "conditional",
      addresses: ["siting", "electricity", "water", "air-noise", "jobs"],
      decisionMaker:
        "State agencies decide who gets discretionary help; localities keep their existing say over siting, with a state toolkit",
      summary:
        "A governor cutting off site-readiness and expedited-permitting help for large projects now, while agencies write noise and cooling-water rules and a tiered score that would decide which developers the state favors later.",
    },
    contrast: {
      slug: "pa-shapiro-eo",
      title: "Terms now, or a score later",
      body: "Signed a month apart by two Democratic governors, the Pennsylvania and Virginia orders share a 25 MW line, a bar on state nondisclosure agreements, and a plan to press regulators to charge data centers for the grid costs they cause. They differ on what a large project can do about it. Pennsylvania offers a deal: sign a consent order accepting the state's terms and get rolling permit review and the sales tax exemption. Virginia offers no deal yet. It withdraws discretionary help from every project over the line and puts off the question of who earns favorable treatment to a scoring system due by the end of 2027. Pennsylvania's terms bind sooner; Virginia's order reaches generators, noise, and cooling water through agency reviews and rules.",
    },
    chartPositions: {
      "enforcement-scope": { x: 28, y: 60 },
      "prevention-authority": { x: 13, y: 65 },
      "innovation-worker": { x: 45, y: 42 },
      "preemption-obligations": { x: 38, y: 8 },
    },
  },
  {
    slug: "va-spanberger-agenda",
    name: "Gov. Abigail Spanberger — AI Regulation and Safety Agenda for the 2027 Virginia Session",
    shortName: "Spanberger AI Agenda",
    sponsor: "Gov. Abigail Spanberger (D-VA) and Virginia legislative Democrats",
    year: "2026",
    introduced: "2026-12-10",
    instrument: "framework",
    formLabel: "Governor's legislative agenda",
    sources: [
      {
        label: "Governor's one-page agenda (PDF)",
        url: "https://www.governor.virginia.gov/media/governorvirginiagov/governor-of-virginia/pdf/AI-One-Pager-1.pdf",
        kind: "official",
      },
      {
        label: "Governor's press release",
        url: "https://www.governor.virginia.gov/newsroom/news-releases/2026/december-releases/name-1131019-en.html",
        kind: "official",
      },
      {
        label: "Executive Directive 6 on AI cyber threats, Oct 23, 2026 (PDF)",
        url: "https://www.governor.virginia.gov/media/governorvirginiagov/governor-of-virginia/pdf/ed/ED-6-va-cyber-threats-ai-preparedness.pdf",
        kind: "official",
      },
      {
        label: "Route Fifty on the legislative package",
        url: "https://www.route-fifty.com/artificial-intelligence/2026/12/virginia-governor-seeks-power-restrict-dangerous-ai-models-emergencies/417728/",
        kind: "reporting",
      },
    ],
    themes: ["frontier-safety", "child-safety", "rights"],
    oversight: "intervention",
    preemption: "not-applicable",
    color: "#1e40af",
    primaryFrame: "Emergency control of compute + limits on harmful uses",
    oneLiner:
      "Would let Virginia's governor restrict computing power to dangerous AI models in a declared emergency, alongside frontier-developer duties and limits on harmful uses of AI.",
    summary:
      "Announced December 10, 2026 for the 2027 legislative session, this is an agenda rather than a bill; no bill text had been found as of December 30. Its frontier part would require developers to maintain 'reasonable safety controls and transparency measures', report serious incidents, and submit to independent evaluation, encouraging the use of independent verification organizations to judge compliance with national and international standards. Its most distinctive proposal would let the governor, after declaring a state of emergency, restrict compute to dangerous AI models, with a fine the governor's release puts at $1 million a day for companies that do not comply. The release's reasoning is that Virginia, which it calls the world's largest hub of compute power, can use that footprint to force companies to shut down dangerous models. The agenda would also regulate the use of recursive self-improvement to develop new models, and make it a crime to strip an open-weight model of its safeguards to further a criminal or terrorist plot. The part on uses of AI would ban surveillance data in predatory price-setting and algorithmic wage discrimination, stop algorithms that target gambling promotions at vulnerable users, hold platforms strictly liable when their models are used to create child sexual abuse material, and give people depicted in materially deceptive deepfakes a right to sue. Del. Kirk McPike, who is working on the frontier legislation, has also called for protections for employees who report concerns, according to Route Fifty. The agenda follows an October directive that prepares state systems for AI-enabled cyberattacks and asks AI companies, voluntarily, to share with Virginia the safety reports they file under New York's RAISE Act and the EU's code of practice.",
    keyProvisions: [
      "Emergency power for the governor to restrict compute to dangerous AI models under a declared state of emergency, with a $1 million-a-day fine for noncompliance",
      "Developers to maintain reasonable safety controls and transparency measures, report serious incidents, and submit to independent evaluation",
      "Reliance on independent verification organizations 'encouraged' for judging compliance with national and international safety standards",
      "Regulation of recursive self-improvement to develop new models; no detail given",
      "Criminal penalties for stripping an open-weight model of its safeguards to further a criminal or terrorist plot",
      "Ban on using surveillance data for predatory price-setting or algorithmic wage discrimination",
      "Ban on using AI and algorithms to optimize predatory gambling promotions from users' financial and personal data",
      "Using AI to create child sexual abuse material confirmed as a crime, with strict liability for platforms whose models are used and damages of up to $1 million per penalty sought by the Attorney General",
      "Civil right of action for people depicted in materially deceptive photorealistic deepfakes",
      "Grants for small developers building AI that benefits the public",
    ],
    regulatoryPhilosophy:
      "Regulate where the machines are. The agenda's distinctive lever is the state's concentration of data centers. Restricting compute in an emergency would give a state leverage over a developer based elsewhere, if the model runs on Virginia hardware. Around that sits a conventional frontier program borrowed openly from 'existing regulatory models in other states', and a consumer-protection program aimed at particular harms rather than at AI in general.",
    strengths: [
      "Uses a lever that sits inside the state's borders, which could reach developers with no other presence in Virginia",
      "Pairs rules for frontier developers with rules for harms people meet now: pay-setting, pricing, gambling, abuse material, and deepfakes",
      "The open-weight penalty targets people who remove safeguards to commit crimes, not the publication of weights or ordinary modification",
      "Has named legislative sponsors for much of the package, and the governor's party behind it",
      "Leaning on existing standards and verifiers could keep the frontier duties compatible with other states' laws",
    ],
    weaknesses: [
      "No bill text: 'dangerous', the compute or revenue thresholds, and the meaning of 'reasonable safety controls' are all undefined",
      "The announcement does not say who must carry out a compute restriction, how long it could last, or how a company could challenge it",
      "A model can be moved to, or already be running on, hardware outside Virginia, so a state compute order may not stop it",
      "An order aimed at shared infrastructure could disrupt customers who have nothing to do with the dangerous model",
      "Independent verification is described as encouraged in one line and as something developers must submit to in another",
      "The recursive self-improvement provision is a single line with no trigger, measure, or regulator",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "secondary",
        hyperscalers: "secondary",
        chips: "none",
      },
      base: "Frontier developers for the safety duties; platforms, employers, sellers, and gambling sites for the use rules",
      note:
        "The safety duties fall on frontier developers and the use rules on companies that deploy AI. The emergency power would work through data centers, so the operators hosting a restricted model would probably have to act on an order, though the agenda does not say whether they or the developer would owe the duty or the fine.",
    },
    contrast: {
      slug: "ca-ab1",
      title: "Stopping the model, or stopping the machines",
      body: "California's AB 1 and Virginia's agenda, published three days apart, would both give a state an emergency brake on frontier AI. AB 1 aims it at the developer: Cal OES could order a company to cease developing, using, or releasing a model, on top of routine checks by state-assigned evaluators. Virginia aims it at the compute: the governor could restrict the power behind a dangerous model once an emergency is declared. The California route depends on jurisdiction over the developer; the Virginia route depends on where the model runs. AB 1 is a full bill with thresholds and procedures. Virginia's version is so far a line in an agenda.",
    },
    chartPositions: {
      "enforcement-scope": { x: 42, y: 80 },
      "prevention-authority": { x: 10, y: 60 },
      "innovation-worker": { x: 45, y: 38 },
      "preemption-obligations": { x: 72, y: 12 },
    },
  },
  {
    slug: "nj-sherrill-framework",
    name: "Gov. Mikie Sherrill — New Jersey AI Safety Framework",
    shortName: "Sherrill AI Safety Framework",
    sponsor: "Gov. Mikie Sherrill (D-NJ), with Senate President Nicholas Scutari and Assembly Speaker Craig Coughlin",
    year: "2026",
    introduced: "2026-12-17",
    instrument: "framework",
    formLabel: "Governor's policy framework",
    sources: [
      {
        label: "Governor's press release with the five principles",
        url: "https://www.nj.gov/governor/news/2026/20261217a.shtml",
        kind: "official",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "intervention",
    preemption: "not-applicable",
    color: "#a16207",
    primaryFrame: "Kill procedures + developer liability + fee-funded testing",
    oneLiner:
      "Five principles for state law: emergency shutdown powers, liability for catastrophic harm, control over self-improving AI, testing funded by developers, and stronger cyber defenses.",
    summary:
      "Released December 17, 2026, the framework sets out five principles that Governor Sherrill and New Jersey's two legislative leaders say they will turn into policy in the coming months. There is no bill text. First, the state must get immediate notice of catastrophic risk, protect whistleblowers, and have 'kill procedures': developers would build ways to contain serious risks at once, and government would have authority to order the shutdown of rogue AI systems in an emergency. Second, frontier companies must be liable when their models cause, or are used in, an event that leads to casualties or extreme property damage. Third, humans must stay in control: government needs visibility into companies' work on recursive self-improvement, and authority to slow development and stop dangerous deployments. Fourth, government regulators and third-party evaluators, funded by fees on frontier developers, must set and enforce safety standards, test frontier models before deployment, and keep evaluating them afterward, with the same access employees have. States would collaborate on standards and on accrediting evaluators. Fifth, the state must strengthen its own cybersecurity and critical infrastructure, including a move away from encryption that AI-driven research may weaken.",
    keyProvisions: [
      "Immediate notice to the state of catastrophic risk, and whistleblower protections",
      "'Kill procedures': containment built by developers, and government authority to order the shutdown of rogue AI systems in an emergency",
      "Liability for frontier companies when their models cause or are used in an event leading to casualties or extreme property damage",
      "Government visibility into recursive self-improvement, with authority to slow development and stop dangerous deployments",
      "Testing of frontier models before deployment and continuously afterward, by government regulators and third-party evaluators",
      "Regulators and evaluators funded by fees on frontier developers, and given full, continuous, employee-level access",
      "Collaboration among states on standards and on accrediting independent evaluators",
      "Investment in state cybersecurity, critical infrastructure, and stronger encryption, with federal help",
    ],
    regulatoryPhilosophy:
      "Companies cannot grade their own work, and they should pay both for the checking and for the damage. The framework joins two theories that most proposals choose between. It wants a supervisor, with fee-funded testing before release and power to stop a model, and it wants liability afterward that reaches misuse by others as well as a model's own conduct. It treats state action as a response to federal inaction, and relies on cooperation among states to avoid fifty different rulebooks.",
    strengths: [
      "Covers the whole sequence: testing before release, monitoring after, emergency shutdown, and liability for harm",
      "Names a funding source for oversight that neither depends on state appropriations nor has the lab hiring its own checker",
      "Backed at launch by both legislative leaders, whose chambers would have to pass it",
      "Addresses recursive self-improvement by name, including authority to slow it and not only to be told about it",
      "Plans for shared standards and accreditation, which could lower the cost of complying in several states",
    ],
    weaknesses: [
      "Principles only: no bill text, thresholds, regulator, penalties, or dates",
      "Does not say what would trigger a shutdown order, who would issue it, or how a company could contest it",
      "Liability when a model is merely 'used in' an event is broad, and the framework does not address fault, defenses, or downstream developers",
      "Employee-level access to frontier models needs scarce technical staff and strong security for model weights; the framework addresses neither",
      "Does not explain how one state would slow development at companies located elsewhere",
      "Silent on open-weight models, where a shutdown order cannot recall published copies",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "none",
        hyperscalers: "none",
        chips: "none",
      },
      base: "Frontier AI developers, through fees, testing, shutdown duties, and liability",
      note:
        "Every obligation names frontier companies, and so do the fees. The framework sets no size threshold, so how many developers that means is open. Nothing falls on app companies, cloud providers, or chipmakers as such.",
    },
    contrast: {
      slug: "va-spanberger-agenda",
      title: "Two governors, a week apart",
      body: "Sherrill's framework followed Spanberger's agenda by a week, and both would give the state an emergency power over dangerous AI systems. The routes differ. New Jersey would order the system shut down and pairs that with testing before release and liability for catastrophic harm. Virginia would restrict the computing power behind the model, and its liability provisions cover abuse material and deepfakes, not catastrophe. Virginia's agenda is wider, taking in wages, prices, and gambling, and has named bill sponsors. New Jersey's is narrower, asks more of frontier developers, and has both legislative leaders behind it. Thirteen days after New Jersey's release, the two governors signed a joint framework that adopts New Jersey's structure.",
    },
    chartPositions: {
      "enforcement-scope": { x: 18, y: 82 },
      "prevention-authority": { x: 14, y: 78 },
      "innovation-worker": { x: 18, y: 42 },
      "preemption-obligations": { x: 80, y: 9 },
    },
  },
  {
    slug: "governors-joint-framework",
    name: "Five Governors' Joint AI Safety Framework",
    shortName: "Five Governors' AI Framework",
    sponsor:
      "Govs. Mikie Sherrill (D-NJ), Josh Shapiro (D-PA), Matt Meyer (D-DE), Abigail Spanberger (D-VA), and Wes Moore (D-MD)",
    year: "2026",
    introduced: "2026-12-30",
    instrument: "framework",
    formLabel: "Joint op-ed by five governors",
    sources: [
      {
        label: "Announcement and full op-ed text, Governor of New Jersey",
        url: "https://www.nj.gov/governor/news/2026/20261230a.shtml",
        kind: "official",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "intervention",
    preemption: "silent",
    color: "#134e4a",
    primaryFrame: "Shared principles for coordinated state action",
    oneLiner:
      "Five Democratic governors commit to common principles for state AI policy: disclosure, shutdown powers, liability, human control of AI development, and independent testing paid for by developers.",
    summary:
      "Published December 30, 2026 as an op-ed, the framework is a statement of principles that its five signers call 'a blueprint for policy in our states and a call for coordinated action nationwide'. New Jersey's announcement says it is largely based on the five principles Governor Sherrill released earlier in the month. Companies would have to disclose imminent safety concerns immediately, and whistleblowers would be protected. Governments would have 'kill procedures' to order companies to shut down rogue systems that threaten lives. Companies would be held liable if, for example, their models help plan terrorist attacks or cause mass power outages. Government would have oversight of attempts to automate AI development, and authority to stop companies from cutting humans out of the process. Every new model would be independently tested before and after release, at the developer's expense, by evaluators with the same access as the company's own staff, using standards and credentials that government and industry devise together. The last principle is readiness for cyber and other emergencies. The op-ed binds no one and gives no thresholds, regulator, penalties, or timetable.",
    keyProvisions: [
      "Immediate disclosure of imminent safety concerns, with whistleblower protections",
      "'Kill procedures' so that governments can order the immediate shutdown of rogue systems threatening lives",
      "Liability for frontier companies whose models, for example, help plan terrorist attacks or cause mass power outages",
      "Oversight of recursive self-improvement, and authority to stop companies from cutting humans out of AI development",
      "Independent testing of every new model before and after release, paid for by developers rather than taxpayers",
      "Evaluators given the same access as the developers' own employees, under standards and credentials devised by government and industry",
      "Emergency and cyber readiness, with support from the federal government",
    ],
    regulatoryPhilosophy:
      "If Washington won't lead, states must, and they should do it together. The governors argue that in a crisis a state cannot 'wait on a committee on the other side of the country', and that shared principles are the way to lead without conflicting rules. The substance is New Jersey's; what the joint version adds is numbers. Agreement among several states on testing, credentials, and shutdown authority could work as a de facto national standard while Congress is still debating one.",
    strengths: [
      "Coordination among five states could spare developers conflicting rules and give the principles weight no single state has",
      "Includes Virginia, whose governor calls it the world's largest hub of compute power and has proposed using that as leverage",
      "Settles on the outline of a full regime — notice, shutdown, liability, and testing — rather than disclosure alone",
      "Puts the cost of testing on developers while calling for independent evaluators with real access",
    ],
    weaknesses: [
      "An op-ed, not an agreement: no signed compact, model bill, deadline, or process for keeping the states aligned",
      "All five signers are Democrats, and each would need its legislature to enact most of it",
      "'Every new AI model' is far wider than frontier models, and no threshold narrows it",
      "Says developers should pay for testing but not who picks the evaluators or whether payment goes directly to them",
      "Takes no explicit position on federal preemption, which could undo state laws built on it",
      "Does not say how the shutdown orders of several states would fit together",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "none",
        hyperscalers: "none",
        chips: "none",
      },
      base: "Developers of new AI models, chiefly frontier companies, through testing costs, shutdown duties, and liability",
      note:
        "The op-ed speaks of frontier companies on liability but of 'every new AI model' on testing. Read literally, the testing duty would reach smaller developers too; with no threshold, the incidence beyond the frontier labs cannot be determined.",
    },
    contrast: {
      slug: "nj-sherrill-framework",
      title: "What changed from one state to five",
      body: "The joint framework follows New Jersey's five principles in order, but the wording softens in places. New Jersey would fund both government regulators and third-party evaluators with fees on developers, and have them enforce standards; the joint version asks for independent testing at developers' expense and has government and industry devise the standards together. New Jersey claims authority to slow development and stop dangerous deployments; the joint version asks for authority to stop companies from cutting humans out of the process. In one respect the joint text is broader: it would test every new AI model, where New Jersey says frontier models.",
    },
    chartPositions: {
      "enforcement-scope": { x: 24, y: 62 },
      "prevention-authority": { x: 20, y: 72 },
      "innovation-worker": { x: 12, y: 47 },
      "preemption-obligations": { x: 66, y: 18 },
    },
  },
  {
    slug: "gaaia",
    name: "Great American Artificial Intelligence Act (GAAIA)",
    shortName: "GAAIA",
    sponsor: "Reps. Jay Obernolte (R-CA) and Lori Trahan (D-MA) (House discussion draft)",
    year: "2026",
    introduced: "2026-06-04",
    instrument: "draft-bill",
    sources: [
      {
        label: "Discussion draft text (PDF)",
        url: "https://trahan.house.gov/uploadedfiles/the_great_american_ai_act_discussion_draft.pdf",
        kind: "text",
      },
      {
        label: "Section-by-section (PDF)",
        url: "https://trahan.house.gov/uploadedfiles/gaaia_discussion_draft_section-by-section.pdf",
        kind: "official",
      },
      {
        label: "Trahan press release",
        url: "https://trahan.house.gov/news/documentsingle.aspx?DocumentID=3783",
        kind: "official",
      },
    ],
    themes: ["frontier-safety", "economic"],
    oversight: "verification",
    preemption: "seeks",
    color: "#0d9488",
    primaryFrame: "Federal transparency + workforce data",
    oneLiner:
      "Would set national transparency and audit rules for frontier developers and preempt state laws on model development, with those provisions expiring after three years.",
    summary:
      "A House discussion draft released June 4, 2026 by Reps. Jay Obernolte and Lori Trahan, organized into four titles: frontier AI governance, workforce, cybersecurity, and research and international cooperation. It federalizes the SB 53 / RAISE-style transparency model in two tiers. Every frontier developer — a model trained above 10^26 operations and more than $50M in revenue — must publish transparency reports, avoid false statements, and report critical safety incidents to CAISI within 15 days, or to law enforcement within 24 hours if there is an imminent risk of death or serious injury. Large frontier developers (>$500M revenue) must also write and publicly post a frontier AI framework and retain Independent Verification Organizations (IVOs) to audit it. The duties are backed by fines of up to $1M per violation, each day a separate violation, and federal and state AG injunctions. CAISI is established in statute within the Department of Commerce to set voluntary security standards and to license the IVOs. Its preemption clause is deliberately narrow: it bars only state laws specifically regulating AI model development and expressly preserves laws of general applicability, common law remedies, and regulation of AI use and deployment. The whole frontier regime is temporary: the transparency, IVO, and whistleblower provisions, CAISI's statutory charter, and the preemption all lapse three years after enactment unless Congress reauthorizes them. Title II builds the most elaborate AI workforce-data apparatus of any proposal — WARN Act layoff disclosures, AI-sensitive occupation forecasts, an AI Workforce Research Hub, and a study of a Rapid AI Adjustment Assistance Program.",
    keyProvisions: [
      "CAISI established in statute within Commerce, setting voluntary AI security standards and licensing Independent Verification Organizations (IVOs) to audit frontier developers",
      "Frontier developers (above 10^26 operations and $50M revenue) publish transparency reports and report critical safety incidents to CAISI within 15 days, or to law enforcement within 24 hours if imminent; large frontier developers (>$500M revenue) also publish a frontier AI framework and retain IVOs to audit it; fines up to $1M per violation per day",
      "Narrow preemption of state laws specifically regulating AI model development — preserving common law and regulation of AI use and deployment",
      "Three-year sunset for the entire frontier title and CAISI's statutory charter, unless Congress reauthorizes",
      "Criminal penalties for AI impersonation of federal officials and increased penalties for AI-enabled financial crimes; a provision against government-directed censorship",
      "WARN Act amended to require disclosure when AI is a 'substantial factor' in a qualifying mass layoff, including the share of job losses attributable to AI",
      "AI Workforce Research Hub, prediction-interval forecasts for AI-sensitive occupations, and a study of a Rapid AI Adjustment Assistance Program modeled on trade adjustment assistance",
      "Whistleblower anti-retaliation protections, increased AI fraud penalties, statutory NAIRR, and international standards coalitions that exclude China absent WTO certification",
    ],
    regulatoryPhilosophy:
      "Structured but light-touch federalism that codifies the emerging transparency consensus rather than imposing pre-deployment gates. Obernolte's draft accepts a real federal disclosure-and-audit regime for frontier developers, for three years, while keeping CAISI's technical standards voluntary, and pairs it with an unusually deep investment in measuring AI's labor-market impact. Its preemption is narrow and time-limited — confined to model development and sunsetting in three years with the rest of the frontier title — a marked departure from the broad, permanent preemption the White House framework seeks.",
    strengths: [
      "Federalizes the SB 53 / RAISE transparency model with real teeth — $1M/day fines, federal and state AG injunctions, and licensed third-party IVO audits of developer frameworks",
      "Preemption is narrow and self-sunsetting (three years, model development only), preserving common law remedies and states' authority over AI use and deployment — a far lighter touch than the White House framework",
      "Title II is the most serious workforce effort in the landscape: WARN Act AI-layoff disclosures, AI-sensitive occupation forecasts, and a research hub that would finally generate systematic evidence on displacement",
      "Strong whistleblower protections — reinstatement, double back pay with interest, and attorney's fees — give insiders a safe channel to report frontier-AI violations",
      "Pragmatic, bipartisan-flavored construction that codifies CAISI and NAIRR and funds open-source security and testbeds, giving it a more plausible path to passage than messaging-oriented bills",
    ],
    weaknesses: [
      "Transparency and framework audits are not pre-deployment gates — like SB 53 and RAISE, it lets companies ship frontier models first and disclose risks after, with no authority to stop a dangerous release",
      "CAISI's core standards remain voluntary, the binding obligations reach only developers training above 10^26 operations, and the whole regime expires after three years unless a future Congress renews it",
      "The workforce title is overwhelmingly studies, forecasts, reports, and pilots — it measures displacement meticulously but creates no benefits, no redistribution, and only a study of an adjustment program rather than the program itself",
      "It is silent on most of the harms states have actually legislated against — child safety, algorithmic discrimination, deepfakes beyond impersonation of federal officials, and copyright — even while preempting a slice of state authority over development",
      "IVO immunity from loss claims, combined with broad trade-secret and security redactions, could hollow out accountability by letting developers and their paid auditors control what the public and regulators ever see",
      "The preemption line itself is contestable: it bars only state laws 'specifically targeting' model development while preserving deployment and use regulation, but the development/deployment boundary blurs at exactly the points that matter — pre-deployment safety testing and substantial fine-tuning — inviting years of characterization litigation over which state laws actually survive",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "secondary",
        hyperscalers: "none",
        chips: "none",
      },
      base:
        "Frontier developers above $500M; employers conducting AI-driven layoffs",
      note:
        "The frontier-governance title uses the same $500M selector as the state laws it federalizes, so its transparency and audit obligations land on the frontier layer. Title II is the interesting part: amending the WARN Act to require disclosure when AI is a substantial factor in a mass layoff assesses the employer doing the deploying, not the developer selling the model, which reaches the app layer and enterprise adopters. Two titles, two different layers.",
    },
    chartPositions: {
      "enforcement-scope": { x: 42, y: 65 },
      "prevention-authority": { x: 70, y: 35 },
      "innovation-worker": { x: 55, y: 70 },
      "preemption-obligations": { x: 55, y: 35 },
    },
    contrast: {
      slug: "openai-blueprint",
      title: "GAAIA vs. the OpenAI Blueprint",
      body: "GAAIA and OpenAI's Blueprint share an architecture — a statutory CAISI, the SB 53 / RAISE transparency model, and third-party verification (GAAIA's licensed IVOs mirror the Blueprint's certified assessors). They diverge on teeth and scope. GAAIA pairs a soft trigger (disclosure, with no government evaluation gate) with hard enforcement — $1M/day fines and federal and state AG injunctions — and ranges across workforce data, fraud, and education. The Blueprint inverts this: a mandatory CAISI pre-release evaluation (a harder trigger) that is purely advisory, since CAISI can recommend but never block, paired with a single-minded focus on catastrophic CBRN, cyber, and recursive-self-improvement risk that brackets workers entirely. And where GAAIA is operative legislative text, the Blueprint is industry advocacy.",
    },
  },
  {
    slug: "frontier-act",
    name: "FRONTIER Act (H.R. 9925)",
    shortName: "FRONTIER Act",
    sponsor:
      "Reps. Jay Obernolte (R-CA) and Lori Trahan (D-MA), with Reps. Houchin, Peters, Franklin, and Subramanyam",
    year: "2026",
    introduced: "2026-07-23",
    instrument: "bill",
    sources: [
      {
        label: "Bill text (H.R. 9925, introduced)",
        url: "https://www.govinfo.gov/content/pkg/BILLS-119hr9925ih/html/BILLS-119hr9925ih.htm",
        kind: "text",
      },
      {
        label: "FRONTIER Act 2.0 discussion draft (Dec 16, 2026, PDF)",
        url: "https://trahan.house.gov/uploadedfiles/frontier_2.0.pdf",
        kind: "text",
      },
      {
        label: "FRONTIER Act 2.0 section-by-section (PDF)",
        url: "https://trahan.house.gov/uploadedfiles/frontier_act_2.0_section-by-section_12.16.2026.pdf",
        kind: "official",
      },
      {
        label: "Obernolte–Trahan press release (July 2026)",
        url: "https://obernolte.house.gov/media/press-releases/obernolte-trahan-introduce-bipartisan-frontier-act-strengthen-oversight",
        kind: "official",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "intervention",
    preemption: "seeks",
    color: "#4338ca",
    primaryFrame: "Tiered federal frontier oversight + emergency powers",
    oneLiner:
      "Would require transparency reports, audits, and licensed verifiers in tiers that rise with developer size, and let Commerce suspend a model over imminent catastrophic risk.",
    summary:
      "The Frontier Risk Oversight, National Transparency, Independent Evaluation, and Reporting Act, introduced July 23, 2026 and referred to Energy and Commerce and to Science, Space, and Technology, is the introduced successor to the frontier title of the GAAIA discussion draft Obernolte and Trahan released in June — and a substantially harder instrument. It creates an Under Secretary of Commerce for AI Security and three cumulative tiers. Every frontier developer (a foundation model trained above 10^26 operations, counting fine-tuning and RL) must publish a transparency report before or with each deployment and report critical safety incidents within 72 hours, or to law enforcement within 24 hours if there is an imminent risk of death or serious injury. Large frontier developers (over $50M in revenue and $1B in AI development spending over 36 months) must publish a frontier AI framework, obtain an annual independent compliance audit, file quarterly confidential summaries of catastrophic risk from internal use, and may not develop or deploy a frontier model without a registration statement disclosing their beneficial owners. Very large frontier developers (over $5B in revenue and $10B in AI spending) must retain a federally licensed Independent Verification Organization for ongoing assessment, at least every six months, of whether their risk mitigation is adequate to ensure benefits outweigh catastrophic risk, with corrective-action cycles, public redacted reports, and mandatory IVO referral of imminent risks. The Secretary of Commerce may issue emergency orders suspending a model's development, deployment, or internal use on a finding of imminent catastrophic risk, backed by $10M-per-day civil penalties and criminal penalties of up to 10 years. Preemption is permanent but confined to three subject areas — frontier risk transparency, third-party auditing and verification, and incident reporting — expressly preserving state laws of general applicability, regulation of deployment and use, child-safety laws, and state procurement. A FRONTIER Act 2.0 discussion draft, summarized in November 2026 and released as text on December 16, would reverse that preemption into a floor, lower coverage to 10^25 operations, and require a court's approval for any emergency order longer than 45 days; its changes are recorded below.",
    keyProvisions: [
      "Under Secretary of Commerce for AI Security, with rulemaking deadlines of 180 days for framework requirements, IVO licensing, and modification criteria, and authority to raise (but not lower) the coverage thresholds",
      "All frontier developers (>10^26 operations): pre-deployment transparency reports with risk assessments and third-party involvement in machine-readable form; critical incident reports within 72 hours, or 24 hours to law enforcement for imminent risk; up to $1M per day in civil penalties",
      "Large frontier developers (>$50M revenue and ≥$1B AI spending over 36 months): published frontier AI framework, annual independent compliance audit with public summary, quarterly confidential reports on catastrophic risk from internal use, and mandatory registration disclosing beneficial owners, with $10K per day for operating unregistered",
      "Very large frontier developers (>$5B revenue and ≥$10B AI spending): ongoing assessment by a federally licensed IVO at least every six months, a 14-day corrective-action response, out-of-cycle supplemental reports, Commerce-ordered ad hoc assessments, and mandatory IVO referral within 72 hours of any imminent catastrophic risk",
      "Emergency orders: the Secretary may suspend or restrict development, deployment, or internal use of a frontier model on a finding of imminent catastrophic risk — 45-day provisional and 90-day renewable final orders, reaching fine-tuned and distilled derivatives, reviewable only in the D.C. District Court with no automatic stay, and enforced by $10M per day in civil penalties and up to 10 years' imprisonment",
      "Exclusivity: emergency orders are the only means by which any federal official, including the President, may restrict a frontier model on the ground that it presents an imminent catastrophic risk, unless another statute expressly refers to this section",
      "Licensed IVOs are immune from suit over catastrophic harms from models they assessed, except for a federal cause of action for willful misconduct causing death or serious injury; IVO reports are exempt from FOIA",
      "Opted-in state attorneys general receive reports and may sue for penalties and injunctions alongside the U.S. Attorney General",
      "Permanent preemption of new state obligations on developers covering frontier risk transparency, third-party auditing and verification, and incident reporting — preserving generally applicable laws, deployment and use regulation, child-safety laws, and state procurement",
    ],
    regulatoryPhilosophy:
      "Verify continuously, intervene only in emergencies. The FRONTIER Act declines a pre-release licensing gate but builds the most complete federal oversight machinery of any proposal on this map: a dedicated Under Secretary, a licensed verification profession with its own conflict-of-interest regime, a substantive adequacy standard ('acceptable levels of catastrophic risk mitigation') rather than mere disclosure, and an emergency suspension power with teeth. Obligations scale with size, so the full apparatus reaches only a handful of very large developers. It also disciplines the government: the exclusivity clause makes the emergency-order process the only lawful path to restrict a frontier model on grounds of imminent catastrophic risk, ruling out ad hoc executive action unless a later statute expressly provides otherwise. Preemption is narrower than the White House or Blackburn would have it but, unlike the GAAIA draft, no longer sunsets.",
    strengths: [
      "Operative, bipartisan legislative text with co-leads from both parties, introduced and referred — the most fully specified frontier-safety statute on the map",
      "Moves beyond transparency to a substantive standard: licensed IVOs must judge whether a developer's mitigation is adequate to ensure benefits outweigh catastrophic risk, and can lose their license if models they verified fail",
      "The emergency-order power is real: it can halt development and internal use, not just release, reaches fine-tuned and distilled derivatives, and is enforceable with criminal penalties",
      "Explicitly covers internal use, closing the gap where the most capable models are run inside the lab long before, or without, public deployment",
      "Tiering by revenue and AI spending puts the heaviest obligations on the few firms that can bear them while every frontier developer still carries transparency and incident reporting",
      "Beneficial-ownership registration gives the government a map of who controls frontier developers, a national-security tool no other proposal includes",
      "Preemption is confined to three named subject areas and preserves child-safety, deployment, and generally applicable state law, a sharper line than most federal proposals draw",
    ],
    weaknesses: [
      "No pre-release gate: a very large developer can ship a model before its IVO finds a deficiency, and government intervention requires a finding of imminent catastrophic risk — a high bar to meet before harm is visible",
      "IVO immunity from virtually all liability, plus FOIA exemption for their reports, shields the verifiers from the accountability that disciplines financial auditors, and developers still pay the IVOs that judge them",
      "The exclusivity clause cuts both ways: it protects developers from arbitrary executive action, but also strips every other federal authority of the ability to act on imminent catastrophic risk without running this procedure",
      "The Under Secretary may raise thresholds but never lower them, so coverage can only shrink as algorithmic efficiency makes dangerous capability cheaper",
      "Preemption is now permanent, and it displaces exactly the areas — transparency, auditing, incident reporting — where California and New York have enacted frontier laws",
      "Catastrophic risk is defined at more than 50 deaths or $1B in damage from a single incident, leaving harms below that line and diffuse harms outside the statute entirely",
      "Silent on workers, consumers, copyright, and data centers, and it drops GAAIA's workforce title",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "none",
        hyperscalers: "none",
        chips: "none",
      },
      base:
        "Frontier developers above 10^26 operations, tiered by revenue and AI development spending",
      note:
        "Every obligation lands on the frontier layer, and the tiering decides how hard. Revenue and spending are aggregated across affiliates, so labs inside hyperscaler parents — Google DeepMind, Meta — are measured at parent scale and land in the very large tier, but they are assessed as model developers, not as cloud operators. Deployers are explicitly carved out of the preemption definition and untouched by the bill. The fee-funded registration regime was the first charge on the map that a frontier developer pays directly to a regulator; the SAFE AI Act's evaluation fund and the 2.0 draft's IVO pool would add others.",
    },
    chartPositions: {
      "enforcement-scope": { x: 25, y: 88 },
      "prevention-authority": { x: 88, y: 65 },
      "innovation-worker": { x: 10, y: 65 },
      "preemption-obligations": { x: 82, y: 62 },
    },
    revisions: [
      {
        label: "FRONTIER Act 2.0",
        date: "2026-12-16",
        status:
          "Discussion draft text released by Rep. Trahan on December 16, 2026 — 140 pages, titled the FRONTIER Act of 2027 and drafted for the incoming 120th Congress — following a section-by-section summary on November 19. Trahan is the only member named on the draft; whether Rep. Obernolte and the other cosponsors of H.R. 9925 back it is not confirmed. Not introduced.",
        summary:
          "Five months after introduction, the redraft keeps the bill's architecture — tiered obligations, licensed IVOs for the largest developers, a Commerce emergency-order power — but moves nearly every contested choice toward the critics of H.R. 9925. Preemption is reversed into a floor, coverage drops by an order of magnitude, the government pays every licensed verifier from a pool and assigns a second one to each very large developer, automated AI R&D becomes its own category of catastrophic risk, and near misses become reportable and, uniquely on this map, penalized in proportion to the harm they reveal. The text adds what the summary left vague: penalties of up to 3% of global revenue, a broader trigger for emergency orders that now need a court's approval to last beyond 45 days, a new corrective-order power over any frontier developer, and no exclusivity clause. It sunsets after ten years.",
        changes: [
          {
            area: "State law",
            before:
              "Permanent preemption of state rules on frontier risk transparency, third-party auditing and verification, and incident reporting",
            after:
              "A floor: nothing preempts a state law at least as protective as the Act, except confidentiality of shared federal materials and IVOs' good-faith protection",
          },
          {
            area: "Coverage",
            before:
              "Foundation models above 10^26 operations; thresholds may be raised but never lowered",
            after:
              "Above 10^25 operations, counting fine-tuning and other modification, with obligations reaching all of a covered developer's foundation models (model cards excepted); the Secretary may adjust compute and spending thresholds in either direction and add capability-based criteria",
          },
          {
            area: "Tiers",
            before:
              "Large: >$50M revenue and ≥$1B AI spending; very large: >$5B revenue and ≥$10B AI spending (36 months)",
            after:
              "AI development spending only, with affiliates over 36 months: ≥$1B for large, ≥$5B for very large; the revenue tests are gone",
          },
          {
            area: "Regulator",
            before: "Under Secretary of Commerce for AI Security",
            after:
              "Office of AI Security headed by a Senate-confirmed Assistant Secretary, with hiring authority and $100M a year authorized for the life of the Act",
          },
          {
            area: "Safety standard",
            before:
              "Mitigation adequate to ensure benefits outweigh catastrophic risk",
            after:
              "Mitigation adequate to ensure a developer's models do not present a catastrophic risk, with a margin of safety for uncertainty; frameworks must be reasonably designed to achieve it, and Commerce issues nonbinding guidance on approaches",
          },
          {
            area: "Automated AI R&D",
            before: "Covered through internal-use risk reporting",
            after:
              "Its own catastrophic-risk pathway — automating AI R&D in a way that substantially accelerates the other risks, including recursive self-improvement — so frameworks, IVO assessment, and reporting all apply; large developers report quarterly on AI R&D capabilities with a 72-hour rapid report on substantial increases; verifier capacity and grants prioritize it",
          },
          {
            area: "Incidents",
            before: "72 hours; 24 hours to law enforcement for imminent risk",
            after:
              "72 hours from when the developer knew or reasonably should have known; 24 hours to Commerce for imminent threats, and to law enforcement where life is at risk; new categories for near misses, cyberattacks carried out by a model (including in evaluations), critical-infrastructure incidents, and incidents the developer or Secretary designates; senior-officer quarterly certification that every known incident was reported; governors may designate a state agency to receive incidents affecting the state",
          },
          {
            area: "Near misses",
            before: "Not addressed",
            after:
              "Every near miss is a violation regardless of fault, with a penalty equal to the expected catastrophic harm beyond what the developer could pay, times the ratio of expected catastrophes to near misses for that risk; ten times as much if unreported, unless reported within 7 days of the deadline; none for evaluations designed to elicit them",
          },
          {
            area: "Who picks and pays the verifier",
            before: "The developer retains and pays a licensed IVO",
            after:
              "Phased by risk category: the developer's own interim assessor first; once Commerce finds licensed capacity for a category, the developer must retain a licensed IVO and Commerce assigns a second and designates the lead; every licensed IVO is paid from a fund financed by fees on very large developers, and Commerce can block a retaliatory or unjustified termination",
          },
          {
            area: "Verifier access",
            before:
              "Timely access on request to unredacted materials, records, personnel, and systems; the IVO sets report frequency, at least every six months",
            after:
              "A single access plan, proposed by the lead IVO and approved by Commerce, covering unredacted materials, model weights, internal-use models, and personnel, with a resident IVO team on site; developers may object only on limited grounds before an administrative law judge",
          },
          {
            area: "Corrective orders",
            before: "14-day corrective-action response from the developer",
            after:
              "Commerce may order any frontier developer to take the least burdensome corrective action reasonably necessary to reduce a catastrophic risk or a substantial risk to national security, public health, public safety, or critical infrastructure, after 14 days' notice or immediately with prompt review; compliance satisfies the framework standard for that deficiency",
          },
          {
            area: "Verifier liability",
            before:
              "Immune from suit over catastrophic harms, except a federal action for willful misconduct causing death or serious injury",
            after:
              "Protected for good-faith findings and reports only, with bad faith and willful misconduct excepted; up to $1M per knowing misrepresentation",
          },
          {
            area: "Penalties",
            before: "Up to $1M per day; up to $10M per day and 10 years' imprisonment for violating an emergency order",
            after:
              "Greater of $1M or 3% of global annual revenue per violation, and $3M or 7% for repeat violations; emergency-order penalties unchanged at $10M per day, with willful violations up to 10 years",
          },
          {
            area: "Emergency orders",
            before:
              "On a finding of imminent catastrophic risk: 45-day provisional and 90-day renewable final orders issued by the Secretary, with deferential court review; the exclusive route for any federal official",
            after:
              "On an 'imminent risk' — a present or impending substantial risk to national security, public health, public safety, or critical infrastructure; provisional orders still last up to 45 days, but a final order and each 90-day renewal now need D.C. District Court authorization on a preponderance of the evidence; every order must explain why a narrower restriction would not suffice; the exclusivity clause is gone",
          },
          {
            area: "Duration",
            before: "Permanent",
            after: "Sunsets ten years after enactment",
          },
        ],
        direction:
          "The redraft converges on the designs that appeared after H.R. 9925 was introduced. A government-assigned verifier paid from a pool, onsite verification, a federal floor, a sunset, and automated AI R&D as a distinct risk all appear in ARI's August blueprint, California's plan, or the SAFE AI Act. The trade the introduced bill offered industry — permanent preemption in exchange for oversight — is gone, and the oversight itself got heavier. The emergency power moved in two directions at once: its trigger widened from catastrophic to substantial risks, while any order longer than 45 days now has to win in court first. What the bill keeps is the developer-facing architecture of licensed private verifiers and a cabinet-level emergency power, rather than the government examiners SAFE and Kelly's Examiner Act put at the center.",
      },
    ],
    contrast: {
      slug: "gaaia",
      title: "From GAAIA to the FRONTIER Act: what changed on introduction",
      body: "Obernolte and Trahan's June 2026 discussion draft became an introduced bill seven weeks later, and nearly every change made it harder. GAAIA housed oversight in a statutory CAISI with voluntary standards; the FRONTIER Act creates an Under Secretary for AI Security with mandatory rulemaking. GAAIA's licensed IVOs audited frameworks; the Act's IVOs judge whether mitigation is adequate on a recurring six-month cycle and must refer imminent risks. GAAIA had no way to stop a model; the Act adds emergency suspension orders backed by criminal penalties. The trade ran the other way on preemption, which lost its three-year sunset and became permanent, though it narrowed to three named subject areas. The workforce, cybersecurity, and research titles were dropped, leaving a frontier-safety bill only.",
    },
  },
  {
    slug: "safe-ai-act",
    name: "Safe and Accountable Federal Evaluations on Artificial Intelligence Act (SAFE AI Act) — discussion draft",
    shortName: "SAFE AI Act",
    sponsor:
      "Reps. Sara Jacobs (D-CA), Celeste Maloy (R-UT), and Don Beyer (D-VA)",
    year: "2026",
    introduced: "2026-11-19",
    instrument: "draft-bill",
    sources: [
      {
        label: "Discussion draft text (PDF)",
        url: "https://sarajacobs.house.gov/imo/media/doc/safe_ai_act.pdf",
        kind: "text",
      },
      {
        label: "Press release on the draft text (Dec 2, 2026)",
        url: "https://sarajacobs.house.gov/news/press-releases/reps-sara-jacobs-celeste-maloy-don-beyer-release-discussion-draft-text-of-bold-bipartisan-ai-safety-legislation",
        kind: "official",
      },
      {
        label: "Outline (Nov 19, 2026, PDF)",
        url: "https://beyer.house.gov/UploadedFiles/SAFE_AI_Act_Outline.pdf",
        kind: "official",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "intervention",
    preemption: "opposes",
    color: "#15803d",
    primaryFrame: "Continuous government supervision + strict developer liability + a federal floor",
    oneLiner:
      "Would place federal examiners on site at major frontier developers, set minimum safety requirements, and make those developers liable for foreseeable injuries their models cause to non-users.",
    summary:
      "Released as a two-page outline on November 19, 2026 and as 108 pages of discussion-draft text on December 2, the SAFE AI Act is the most complete supervisory statute on the map and the first to put ARI's blueprint into legislative text; ARI endorsed it on release. It covers developers that have trained a model above 10^26 operations and spent $100 million on training in the past year, plus anyone who spends $10 million distilling or fine-tuning a frontier model, with capability-based coverage below the compute line mandatory within two years. Oversight sits in CAISI, rebuilt as a Senate-confirmed unit of Commerce outside NIST, barred from voluntary agreements with the labs and guaranteed $200 million a year in mandatory funding. Developers must notify CAISI 30 days before starting a pretraining run expected to produce a frontier model. CAISI sets minimum safety requirements in four statutory risk domains — CBRNE, offensive cyber, automated AI R&D, and loss of control — that can be strengthened at any time but weakened only on a published finding that protection is not reduced. Each developer must keep its framework at least as strong as its existing public safety commitments, and cannot loosen it without CAISI approval. A resident CAISI examination team works on each developer's premises continuously, with access to weights, pre-mitigation models, internal deployments, and staff; two independent full examinations per domain each year can be done by CAISI or by private verifiers CAISI assigns, rotates, and pays from a fee-funded Treasury fund, but verifiers only recommend and CAISI alone decides. New frontier models, broad internal deployments, and the first fully autonomous research cycles wait out a notice period — 30 days until CAISI sets periods by rule, which may be as short as 15 — though nothing requires its approval. When CAISI finds a required mitigation inadequate, the model must halt for up to 90 days unless a court extends the halt; the Commerce Secretary can issue 72-hour emergency orders halting development or deployment, extendable only by the D.C. District Court. Developers report incidents within 72 hours — one hour for sabotage of a training run or evaluation — and file quarterly disclosures on the automation of AI research. Title VIII makes covered developers liable to third parties for foreseeable injuries their models cause 'regardless of the degree of care exercised,' with compliance no defense. States keep everything more protective; the regulatory titles sunset after ten years, but the liability title does not.",
    keyProvisions: [
      "Coverage: developers (with affiliates) that have trained a model above 10^26 operations and spent at least $100M on training in the past 12 months; developers of derived models (fine-tuning, distillation, merging) that spend $10M; capability-based criteria for models below the compute line due within 2 years; compute threshold reviewed yearly and adjustable either way, but not so as to exclude models presenting a risk of severe harm; changes to the spending threshold that reduce coverage require an express finding",
      "30 days' notice to CAISI before beginning a pretraining run reasonably expected to produce a frontier model",
      "CAISI as regulator: a distinct unit of Commerce outside NIST, a Senate-confirmed Director with a 5-year term, special hiring authority for up to 500 technical staff, barred from voluntary agreements or pledges with covered developers, and $200M a year in mandatory, sequestration-exempt funding within a $300M authorization",
      "Four statutory risk domains that can never be removed or narrowed: CBRNE, offensive cyber, automated AI R&D, and loss of human control including misalignment, self-exfiltration, and evasion of oversight",
      "Minimum federal safety requirements set by CAISI within 18 months, covering thresholds, evaluation methods, mitigations, notification points, and halting conditions; they can be tightened at any time but weakened only on a published 'protective finding' sent to Congress",
      "Frameworks covering 12 statutory elements, including evaluation awareness, backdoor tests, kill-switch controls with tested response times, weight security against state actors, and open-weight release thresholds; each must preserve every operative commitment in the developer's public safety framework as of the bill's introduction, and weakening changes take effect only on CAISI approval",
      "Continuous supervision: a resident CAISI examination team on each developer's premises; access to weights, pre-mitigation and unsafeguarded models, internal deployments, compute, records, and personnel under a CAISI-ordered access plan; two independent full examinations per domain per year, and at least one by CAISI itself every 24 months",
      "Private verifiers as contractors only: accredited and assigned by CAISI, rotated after at most 3 to 5 years, paid solely through a Treasury Frontier AI Verification Fund financed by developer fees, subject to a cap on revenue from any one developer and 2-year revolving-door bans, liable for negligence with no immunity, and making recommendations that CAISI may adopt, reject, or modify",
      "A pre-deployment waiting period: notice and evaluation access before external deployment of a new or substantially modified frontier model, internal deployment to more than 50 people or in automated AI R&D, or a system's first fully autonomous research cycle; 30 days by default, at least 15 days once CAISI sets periods by rule, with one 15-day extension and a second for irreversible open-weight releases, but no approval requirement",
      "Adequacy notices: when CAISI finds a required mitigation inadequate for a threshold a model has crossed or approached, the developer must halt development, evaluation, and deployment of that model except for remediation, in 30-day increments capped at 90 days; the Attorney General can ask the D.C. District Court to continue the halt",
      "Emergency orders by the Commerce Secretary, on CAISI's written recommendation and substantial evidence of a present or imminent risk of severe harm not addressed by the framework: halt development or deployment, require mitigations, or recall a model; lapse after 72 hours unless the D.C. District Court extends them, with the government bearing the burden",
      "Automated AI R&D: quarterly confidential disclosures centered on the share of compute spent on substantially autonomous research, with other measures left to CAISI rulemaking; a four-business-day filing on any material shift; an assessment of whether automation could produce self-reinforcing capability growth within a year; and authority for CAISI to require, by rule, sabotage testing before a model is used in automated research and binding bounds on capability growth",
      "Incident reporting within 72 hours across 15 categories including near misses, research sabotage, and weight-theft attempts; 1 hour for sabotage of a training run or evaluation; 24 hours to law enforcement for risk to life; anyone may report confidentially to CAISI; deadlines can be shortened but never lengthened",
      "Penalties of up to $100K, $1M, or $10M per day by tier, with a cure opportunity for most violations, collected only through a de novo Attorney General suit with a jury right; state attorneys general may sue to enforce the Act and to halt a model presenting imminent risk",
      "Strict liability to third parties: covered developers are liable for reasonably foreseeable injuries caused by model conduct that would be negligent, tortious, or criminal if done by a person, 'regardless of the degree of care exercised,' with a private right of action, no arbitration, no compliance defense, and no 'the AI did it' defense",
      "Whistleblower protection for current and former employees and contractors of developers and verifiers, with double back pay and void gag clauses",
      "A federal floor: federal compliance satisfies a state requirement only if it covers the same conduct and is at least as protective, with doubts resolved for the state; field and obstacle preemption expressly disclaimed",
      "Ten-year sunset for the regulatory titles; CAISI and the liability title survive",
    ],
    regulatoryPhilosophy:
      "Supervision by the government, liability for everything else. SAFE treats frontier labs the way bank regulators treat the largest banks: examiners in the building, standards the government writes, judgments of adequacy that are never delegated, and a verifier market that may help but never decides. It distrusts every source of discretion that could drift toward the industry — no voluntary agreements, existing public commitments frozen as a floor, weakening changes only with approval, deadlines that can be shortened but not lengthened, and requirements that ratchet up unless the Director proves a change protects as well. It is equally careful to discipline the government: notice periods without approval rights, halts that lapse in 30-day increments and 72-hour emergency orders that lapse unless a court extends them, penalties collected only through a jury trial, and a bar on using the Act to influence model speech. What the supervisory regime does not catch, strict liability is meant to: developers bear the cost of foreseeable harm whether or not they were careful, and nothing they file with CAISI changes that.",
    strengths: [
      "The most fully specified frontier statute on the map: deadlines, penalty tiers, access rights, and evidentiary standards are in the text rather than left to rulemaking",
      "Fixes the incentive problem in the IVO designs: developers never choose or pay their verifiers, verifier findings bind no one until CAISI adopts them, and verifiers carry negligence liability rather than immunity",
      "Locks in what the labs have already promised: each developer's existing public safety commitments become an enforceable floor, and no change that weakens a framework takes effect without approval",
      "Reaches the places other bills leave dark: internal deployment, autonomous research cycles, derived and distilled models, research sabotage, and evaluation awareness",
      "Halts are fast but bounded: an adequacy halt runs at most 90 days and an emergency order 72 hours without a court, and the government bears the burden throughout",
      "Guaranteed mandatory funding and a ban on voluntary agreements protect CAISI from both appropriations politics and capture",
      "Strict liability with no compliance defense gives developers a reason to manage risk beyond what any regulator can specify, and survives the sunset",
      "Bipartisan, endorsed by safety groups on release, and the first congressional bill text to pair a full federal regime with a floor for the states",
    ],
    weaknesses: [
      "Requires a federal examination workforce — resident teams at every covered developer and two full examinations per domain per year — that does not exist; even with $200M a year and 500 special hires, first examinations are 18 months out and depend on cleared staff",
      "The pre-deployment waiting period is not a gate: CAISI may only 'communicate its findings,' and stopping a model requires a separate adequacy notice, court order, or emergency order",
      "Strict liability for model conduct that would be negligent or criminal if done by a person is novel and contested; the bill apportions fault yet keeps developers jointly and severally liable, and leaves deployers outside the new cause of action",
      "A floor with parallel state attorney general enforcement removes the preemption trade that drew industry support to the introduced FRONTIER Act, making industry backing unlikely",
      "The breadth of the regime — 15 incident categories, 1-hour sabotage reports, quarterly R&D disclosures, access plans, and 12 framework elements — falls on derived-model developers swept in at $10M as well as the largest labs, though the Director may lighten their examinations",
      "Drops the harmful-manipulation and foreign-influence domain that ARI's blueprint included",
      "A discussion draft with no committee action; the bracketed introduction date that fixes the historical-commitment floor shows how much remains open",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "none",
        hyperscalers: "none",
        chips: "none",
      },
      base:
        "Developers that trained a model above 10^26 operations and spent $100M on training in the past year, plus $10M derived-model developers; capability-based coverage below the compute line",
      note:
        "Everything falls on the frontier layer, including its internal operations, and the derived-model test reaches firms that fine-tune or distill someone else's frontier model. Cloud providers are deliberately spared: compute is attributed to the customer, and supplying tools or compute does not make a provider a developer. Developers pay twice — fees into the verification fund and exposure to strict liability — while the examination workforce is paid from mandatory federal appropriations. Liability attaches only to covered developers, so app-layer deployers carry none of the new liability, though state-law claims against them are preserved.",
    },
    chartPositions: {
      "enforcement-scope": { x: 30, y: 92 },
      "prevention-authority": { x: 85, y: 82 },
      "innovation-worker": { x: 10, y: 55 },
      "preemption-obligations": { x: 92, y: 10 },
    },
    contrast: {
      slug: "ari-blueprint",
      title: "ARI's blueprint, written into a bill",
      body: "The text follows ARI's August blueprint closely, and ARI endorsed it on release. The coverage test is ARI's (10^26 operations and $100 million in training spend), as are the government examiners at the center, accredited verifiers who are assigned, rotated, paid from a pool, and denied immunity; the ratchet under which safety margins can only rise; the quarterly R&D-automation filings with a four-business-day material-change clock; the 72-hour emergency order that lapses without a court; preemption by compliance equivalence only; and a sunset, ten years rather than nine. SAFE adds what ARI left open: a named regulator with guaranteed funding, resident examiners, a 30-day pre-deployment waiting period, adequacy halts, specific incident clocks, penalty tiers, state attorney general enforcement, a freeze on developers' existing public commitments, and a strict-liability title ARI never proposed. It drops ARI's fifth risk domain, harmful manipulation including foreign influence operations.",
    },
  },
  {
    slug: "rsi-safety-act",
    name: "RSI Safety Act of 2026 (H.R. 11157)",
    shortName: "RSI Safety Act",
    sponsor: "Reps. Josh Gottheimer (D-NJ) and Nathaniel Moran (R-TX)",
    year: "2026",
    introduced: "2026-11-24",
    instrument: "bill",
    sources: [
      {
        label: "Bill text (H.R. 11157, introduced)",
        url: "https://www.govinfo.gov/content/pkg/BILLS-119hr11157ih/html/BILLS-119hr11157ih.htm",
        kind: "text",
      },
      {
        label: "Gottheimer press release",
        url: "https://gottheimer.house.gov/media/press-releases/release-gottheimer-introduces-bipartisan-federal-legislation-to-make-ai-development-safer-and-more-transparent",
        kind: "official",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "verification",
    preemption: "silent",
    color: "#6d28d9",
    primaryFrame: "Measured, audited disclosure of AI R&D automation",
    oneLiner:
      "Would make the largest developers report each quarter how much of their AI research is done by AI, without capping it.",
    summary:
      "Introduced November 24, 2026 and referred to the House Science, Space, and Technology Committee, the RSI Safety Act is the first bill on the map devoted entirely to recursive self-improvement, and it does one thing: make the largest developers measure and report how much of their AI research is being done by AI. It creates an Automation of Frontier AI Research and Development Disclosure Program run by a new Office of Frontier Artificial Intelligence Research in the Commerce Department. Developers that have used or plan to use at least 10^25 operations to train a model and spent $100 million on training in the past year must register and file a confidential quarterly report, within 45 days of each quarter, across four categories: data and training inputs, algorithmic and architectural design, experimentation and research direction, and safety, evaluation, and oversight operations. For each category the report gives the share of compute spent on substantially autonomous work, the share of autonomous output a human actually reviewed, the share of actions taken without prior review, the number of design-execute-interpret-redesign cycles completed without a human, the roles AI systems play, estimates of researcher-equivalent hours, and an assessment against a test of meaningful human oversight. A material shift — such as moving from human-supervised to closed-loop research, or a new internal model that materially advances automation — must be reported within four business days. Commerce reviews every filing, audits each developer's records at least every two years, and can examine records on site or by subpoena. Only the safety-and-oversight category is summarized publicly. The bill caps nothing: it asks the Secretary to recommend to Congress, in annual reports, whether to impose 'limits, restrictions, or conditions' on AI R&D automation.",
    keyProvisions: [
      "Coverage: U.S. developers, or developers training in the United States, that have used or intend to use at least 10^25 operations to train a model and spent at least $100M on training in the past 12 months; thresholds adjustable every 2 years, with a capability-based alternative to the compute test allowed after 1 year; changes that add developers take effect in 90 days, others in 180",
      "A new Office of Frontier Artificial Intelligence Research in the Commerce Department, led by a Director with AI R&D expertise appointed by the Secretary, consulting on measurement with CAISSI, which the bill defines as the Center for Advancing Innovation and Standards for Super Intelligence or its successor",
      "Registration within 30 days of becoming covered, with a published list of covered developers and a U.S. agent responsible for compliance",
      "Quarterly confidential disclosures within 45 days, in four categories, each reporting autonomous compute shares, review-sampling rate, unreviewed-action share, closed-loop research cycles, AI system roles (feedback signal, environment construction, self-optimization), researcher-equivalent hours and pace effects, and status under a test of meaningful human oversight; officer certification; 5-year record retention",
      "Material-shift reports within 4 business days, with examples set in statute: human-supervised to closed-loop operation, an escalation in the role AI systems play, first autonomous performance by a new class of system, and a new internal model that materially advances automation",
      "Commerce review of every filing, 30-day responses to questions, on-site record examination or subpoena where answers fall short, and audits at least every 2 years plus a final audit after coverage ends; errors trigger investigation rather than a presumption of deception",
      "Filings confidential and FOIA-exempt, shared only with the Attorney General, technical advisers, and CAISSI; public summaries only for safety, evaluation, and oversight operations",
      "Annual aggregate trend reports to Congress from year 2, with recommendations on 'limits, restrictions, or conditions on the automation' of AI R&D and on any further authority Commerce needs; a capability-based coverage feasibility report in year 1",
      "Civil penalties sought by the Attorney General only for knowing and willful violations: up to $100K per day for failing to register, and up to $5M ($10M for repeat violations) for falsifying, omitting, or failing to file reports or keep records",
      "Whistleblower channel for employees and affiliates who report inaccurate or missing filings, with retaliation enforced under the Fair Labor Standards Act",
      "Obligations begin 1 year after enactment; if Commerce misses its 270-day rulemaking deadline, developers report in a consistent format of their own choosing",
    ],
    regulatoryPhilosophy:
      "Measure before you regulate. The bill treats recursive self-improvement as an empirical question the government cannot yet answer, because no one outside the labs knows how much of frontier research is already automated or how much of it humans actually check. It answers with standardized, auditable numbers rather than narrative, collected confidentially so labs will report candidly, and it defers every decision about limits to Congress once the data exist. It is the reporting core of the ARI blueprint and the SAFE AI Act's Title V — the same four categories, the same four-business-day material-shift trigger, and in SAFE's case the same 45-day quarterly deadline — detached from any safety framework, evaluation regime, or power to act.",
    strengths: [
      "The narrowest, most passable vehicle for the idea every serious frontier proposal now shares: standardized, auditable measurement of AI R&D automation",
      "Measures are concrete and hard to game — compute shares, review-sampling rates, unreviewed actions, closed-loop cycles — and must follow a published schema comparable across developers",
      "A 10^25 compute line with a $100M spending test reaches more developers than the 10^26 bills while still excluding startups and academics",
      "Government audits of the underlying records, not just the filings, with on-site examination and subpoena power behind them",
      "Bipartisan from introduction, and silent on preemption, avoiding the fight that has stalled broader frontier bills",
      "Keeps working if Commerce is slow: developers must report in a consistent format of their own if the rules are late",
    ],
    weaknesses: [
      "Disclosure only: no authority to cap, condition, or halt automation, however fast the numbers rise, until Congress legislates again",
      "Penalties reach only knowing and willful violations and are capped at $10M per violation, small against frontier training budgets",
      "Almost everything stays confidential; the public sees only the safety-and-oversight summaries, not how much of capabilities research is automated",
      "Run by a new Commerce office whose Director the Secretary appoints without Senate confirmation, with no dedicated funding",
      "No notice before fully autonomous research begins, which SAFE requires, and no authority to require sabotage testing, which SAFE gives CAISI",
      "The first aggregate report to Congress is due two years after enactment, a long lag if automation is accelerating",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "none",
        hyperscalers: "none",
        chips: "none",
      },
      base:
        "Developers that have used or intend to use 10^25 operations in training and spent $100M on training in the past year",
      note:
        "A reporting cost on the frontier layer only, reaching into the labs' internal research pipelines rather than their products. Because the compute test counts intended use and the spending test aggregates affiliates, labs inside hyperscaler parents are covered as developers, but cloud and chip businesses are not.",
    },
    chartPositions: {
      "enforcement-scope": { x: 8, y: 68 },
      "prevention-authority": { x: 85, y: 40 },
      "innovation-worker": { x: 10, y: 62 },
      "preemption-obligations": { x: 32, y: 5 },
    },
    contrast: {
      slug: "safe-ai-act",
      title: "The same measurements, with and without a regulator behind them",
      body: "The RSI Safety Act and Title V of the SAFE AI Act ask for similar filings: the same four categories, a compute share, a meaningful-oversight test, a 45-day quarterly deadline, a four-business-day material-shift report, and public summaries only for safety work. The difference in the filings is where the details live: the RSI Safety Act writes review-sampling rates, unreviewed actions, and closed-loop cycles into statute, while SAFE mandates only the compute share and leaves the rest for CAISI to weigh in rulemaking. What differs most is everything around them. SAFE also requires a developer's own assessment of whether automation could produce self-reinforcing capability growth within a year, a notice period before a system first runs fully autonomous research cycles, one-hour reports when sabotage hits a frontier training run or pre-deployment evaluation, and a resident government team checking the numbers every quarter, and it authorizes CAISI to require sabotage testing before AI is used in research and to set binding bounds on the rate of capability growth. The RSI Safety Act collects the data and asks Congress what to do with it.",
    },
  },
  {
    slug: "kelly-safety-package",
    name: "Kelly AI Safety Package: Independent AI Examiner Act, AI Risk Assessment and Safety Act, Defense AI Accountability Act",
    shortName: "Kelly Safety Package",
    sponsor: "Sen. Mark Kelly (D-AZ)",
    year: "2026",
    introduced: "2026-12-16",
    instrument: "bill",
    sources: [
      {
        label: "Independent AI Examiner Act text (PDF)",
        url: "https://www.kelly.senate.gov/wp-content/uploads/2026/12/Independent-AI-Examiner-Act.pdf",
        kind: "text",
      },
      {
        label: "AI Risk Assessment and Safety Act text (PDF)",
        url: "https://www.kelly.senate.gov/wp-content/uploads/2026/12/AI-Risk-Assessment-and-Safety-Act.pdf",
        kind: "text",
      },
      {
        label: "Defense AI Accountability Act text (PDF)",
        url: "https://www.kelly.senate.gov/wp-content/uploads/2026/12/Defense-AI-Accountability-Act.pdf",
        kind: "text",
      },
      {
        label: "Kelly press release",
        url: "https://www.kelly.senate.gov/newsroom/press-releases/kelly-pushes-to-protect-americans-from-most-advanced-ai-models-with-new-legislation/",
        kind: "official",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "intervention",
    preemption: "silent",
    color: "#065f46",
    primaryFrame: "Resident federal examiners + emergency halts + capability-based hazard standards + defense safety cases",
    oneLiner:
      "Three bills that would put federal examiners on site with power to halt training, classify AI hazards, and require safety cases for high-risk military AI.",
    summary:
      "Three bills Kelly introduced on December 16, 2026, building on A Safety and Security Framework for Frontier AI, which he released the month before, and answering the question his 2025 roadmap left open: who tests the models, and what happens when one fails. The Independent AI Examiner Act is the regulatory core. It creates a national-security examination program in the Commerce Department's Bureau of Industry and Security for every developer that has trained or substantially modified a model above 10^26 operations, counting fine-tuning and reinforcement learning, or that meets capability- or risk-based criteria BIS sets and reviews every six months; there is no revenue test and no exemption for open weights. Developers register, give 30 days' notice before a training run expected to produce a covered model, with expected capabilities and a safety and security plan, and report national-security incidents, including any loss of control, within 24 hours. Each gets a dedicated federal examination team with a continuous on-site presence and an annual full-scope on-site examination that cannot be waived, with access to staff for private interviews, facilities, models and weights including pre-safeguard versions, and compute for the examiners' own tests. Accredited outside evaluators join the teams, assigned by BIS and paid from a fee-funded examination fund. An examiner may halt a specific training run, evaluation, or internal deployment, including when automated AI research is outpacing the developer's ability to oversee it; the halt lapses after 72 hours unless the Commerce Secretary confirms it, runs at most 14 days on confirmation, and beyond that only by court order in 90-day periods. Only the Secretary, on substantial evidence of present or imminent severe harm, may halt a public deployment. The AI Risk Assessment and Safety Act has a NIST–DOE Joint AI Safety Council build, within 180 days, a capability-based framework that classifies what a model can do toward weapons of mass destruction, attacks on critical infrastructure, or loss of control into hazard categories with matching safeguards, then has independent teams validate it and report to Congress what authority using it would require. The Defense AI Accountability Act bars the Pentagon from fielding AI in high-risk missions without an approved, evidence-based safety case, and strips contractors that conceal known hazards of the government-contractor defense.",
    keyProvisions: [
      "Examiner Act coverage: any developer that, with affiliates, has trained, begun training, or substantially modified a model above 10^26 operations (including fine-tuning, RL, and modifications of a preceding version), or meeting capability- or risk-based criteria BIS sets, with the criteria reviewed every 6 months",
      "Registration within 90 days of enactment or 30 days of coverage, listing affiliates, every facility where covered models are trained, stored, or deployed (including third-party facilities), and compute used; 30-day advance notice of covered training runs with expected compute, dates, capabilities, and a safety and security plan, which cannot be used to delay a run",
      "A dedicated BIS examination team for each developer within 6 months, led by an examiner-in-charge; interim teams detailed from CAISI, the National Laboratories, and NSA if BIS cannot staff them; continuous on-site presence at principal facilities; annual full-scope on-site examinations that cannot be waived or extended; prompt review of substantial modifications that raise dangerous capabilities or weaken safeguards",
      "Examiner access to personnel (including private interviews), facilities, records, information systems, models and weights — including models in training, unreleased versions, and versions without safeguards — and the compute needed for examiners' own tests; examiners may not remove weights",
      "Examination scope limited to national security: weight security, theft and insider threats including misaligned AI, foreign access, capabilities for CBRN weapons, sophisticated cyberattacks, foreign military advantage, or loss of control, developer evaluations and safeguards, and development of a model or successor without human supervision",
      "24-hour reporting of national-security incidents, including loss of control of a model in development, and of security vulnerabilities, relayed to CISA, the FBI, and NSA within 24 hours when a threat is imminent",
      "Accredited non-federal evaluators, accredited by NIST and DOE, assigned to examination teams by BIS; the developer cannot choose them, they are paid only from the examination fund, and they may hold no financial interest in or sell other services to the developer; DOE's labs lead CBRN and classified testing, CAISI the rest",
      "Material-deficiency findings require a remediation plan that BIS independently verifies; otherwise no power to prohibit, condition, delay, approve, or disapprove training or release",
      "Temporary halts of a specific training run, evaluation, or internal deployment, including automated AI R&D, when it presents a national-security risk and delay would materially increase it: 72 hours, up to 14 days if the Secretary confirms in writing, and beyond that only by a district court on the Attorney General's petition and substantial evidence, in 90-day renewable periods, after which the developer must show remediation; a non-delegable Secretary power to halt public deployment on substantial evidence of present or imminent severe harm; no reissuance on the same facts; notice to Congress within 72 hours",
      "Civil penalties for knowingly obstructing examinations, giving false information, or defying a halt: up to the greater of $10M or 1% of consolidated worldwide revenue per day",
      "Whistleblower protection with a private right of action, a bar on confidentiality agreements that impede reporting to examiners, and no forced arbitration; an annual Inspector General audit of examiner access and halts; post-employment limits on examiners",
      "Funded by assessments on covered developers deposited in a Federal Artificial Intelligence Examination Fund, available without further appropriation",
      "Risk Assessment Act: a Joint AI Safety Council at NIST, chaired by the NIST Director with a DOE career co-chair and ten member agencies, builds within 180 days a capability-based framework mapping pathways, bottleneck steps, and early-warning indicators to WMD, critical-infrastructure, loss-of-control, and other mass-casualty incidents",
      "Three hazard categories (critical, high, elevated), assigned by what a system can do with tools and fine-tuning, never by compute alone, never lowered for safeguards or missing evidence, and set to the higher category when results are unclear; evaluation guidance covers concealed capabilities, behavior that changes under testing, and recursive self-improvement; the highest category requires containment, security against adversaries, and monitoring with a tested incident response plan",
      "Validation within 180 days by at least two independent teams using blinded reference cases and predeclared standards, with published results, pilot assessments of frontier systems, an independent advisory board with no sector majority, and an implementation plan to Congress identifying the further authority needed; developers must provide system access on request, enforceable by the Attorney General",
      "Defense AI Accountability Act: no fielding or continued use of AI in high-risk defense missions — use of force, nuclear command and control, consequential cyber operations, and physical systems that could kill — without a mission-specific safety case reviewed independently and approved with residual risk accepted in writing, built on MIL-STD-882E with DOT&E oversight; insufficient evidence bars the use",
      "Defense contractors, including cloud providers and resellers, must get written approval before major system changes, report significant incidents within 72 hours, new material hazards within 7 days, and weight theft, loss of control, or planted behavior within 72 hours even when it happens at the model's developer; knowing concealment brings contractual remedies, loss of the government-contractor defense for resulting harm, and no indemnification; applies to commercial and off-the-shelf products",
    ],
    regulatoryPhilosophy:
      "Treat frontier AI the way the government treats the largest banks and its own weapons. The Examiner Act imports bank supervision — a dedicated team inside each institution, an annual on-site examination that size or a clean record cannot waive, continuous supervision in between, and examination costs billed to the supervised — and adds a short, escalating brake that a court must approve to hold. The Risk Assessment Act supplies the measuring stick the examiners lack, borrowing from nuclear hazard classes and biosafety levels: classify by what a model can do, assume the worse category when the evidence is unclear, and test the standard itself before anyone relies on it. The Defense bill applies the military's own system-safety discipline to AI, so the government that wants to buy frontier models first proves they are safe for the specific mission. Across all three, authority is confined to national security and catastrophic risk, with no licensing and no approval before training or release, and the package says nothing about the states.",
    strengths: [
      "The most intensive federal supervision of any introduced Senate bill on the map: a dedicated on-site team at every covered developer, with access to unreleased and pre-safeguard models and the compute to test them, plus an annual full-scope examination",
      "Paid for by the supervised through a fee-funded examination fund, avoiding the appropriations fights that leave new AI offices unstaffed",
      "Interim teams from CAISI, the National Laboratories, and NSA, and an express rule that missing regulations cannot delay assignment, so supervision starts within six months rather than after rulemaking",
      "Outside evaluators are assigned and paid by the government, not chosen or paid by the lab, removing the conflict at the center of developer-retained auditing",
      "The halt names automated AI R&D outpacing oversight as a trigger and reaches training and internal deployment, where that risk sits, with a 72-hour lapse, Secretary confirmation, and court review as checks",
      "The risk framework fixes the conservative defaults in statute — the highest supported category, no discount for safeguards or missing evidence, provisional assignment to the higher category — and requires the standard to be validated before it is relied on",
      "The defense bill uses procurement, where the government's authority is clearest, to require mission-specific evidence of safety, and it reaches incidents at the model's developer, not just the contractor that sold it",
    ],
    weaknesses: [
      "Examiners can find deficiencies and demand remediation plans, but outside a halt they cannot condition or delay a release; the substantive standard, the risk framework, is voluntary until Congress acts on the implementation plan",
      "Three separate bills: the hazard framework the examiners would logically apply is not tied to the examination program in statute",
      "BIS, an export-control bureau, would need to build a large technical examination corps from scratch, and the per-developer teams and continuous on-site presence are resource-intensive at any scale",
      "No revenue or spending test and no open-weight exemption, so a company that substantially modifies a covered model, such as by fine-tuning open weights trained above 10^26 operations, may itself be covered and owe a full examination program",
      "No public transparency: examination findings are confidential, and Congress receives aggregate reports",
      "The defense bill's accountability falls on contractors, not on the officials who accept residual risk, and the release's promise to hold CEOs accountable does not appear in the text",
      "Silent on preemption, child safety, and liability outside defense contracting; Kelly's economic proposals are in separate bills",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "secondary",
        hyperscalers: "secondary",
        chips: "none",
      },
      base:
        "Developers of models above 10^26 operations (examination, fees, halts); defense contractors supplying AI for high-risk missions (safety cases and hazard disclosure)",
      note:
        "The Examiner Act falls on the frontier labs, which host the examiners and pay for them through assessments. Because examiner access extends to third-party facilities where covered models are trained or stored, cloud providers that host frontier training must open their data centers too, and labs inside hyperscaler parents are covered as developers. The Defense bill reaches the integrators, resellers, and cloud providers that sell AI to the Pentagon, an app-layer and hyperscaler cost confined to defense work. The chip layer carries nothing.",
    },
    chartPositions: {
      "enforcement-scope": { x: 10, y: 90 },
      "prevention-authority": { x: 93, y: 84 },
      "innovation-worker": { x: 4, y: 50 },
      "preemption-obligations": { x: 88, y: 4 },
    },
    contrast: {
      slug: "banks-kim-visibility",
      title: "Two Senate examiner bills in one week",
      body: "Banks–Kim and Kelly introduced their bills two days apart, and both put Commerce examiners inside frontier labs and give them a temporary brake confined to national security. Kelly's version is the heavier one. Banks–Kim covers developers by revenue or spending and sends examiners in as needed, with continuing access only on a written finding of substantial or imminent risk; Kelly covers every developer above 10^26 operations and stations a dedicated team on site permanently, with an annual full-scope examination that cannot be waived. Banks–Kim's order runs 30 days at a time, up to 120 days before Commerce must go to court; Kelly's halt lapses in 72 hours unless the Secretary confirms it, and needs a court after 14 days. Banks–Kim excludes open-weight models and leaves funding to appropriations; Kelly covers them and bills the labs for the cost. Kelly also requires 30 days' notice before a covered training run, which Banks–Kim does not.",
    },
  },
  {
    slug: "banks-kim-visibility",
    name: "Frontier Model Visibility Act (Banks–Kim)",
    shortName: "Frontier Visibility Act",
    sponsor: "Sens. Jim Banks (R-IN) and Andy Kim (D-NJ)",
    year: "2026",
    introduced: "2026-12-14",
    instrument: "bill",
    sources: [
      {
        label: "Bill text (S. 5953, introduced, PDF)",
        url: "https://www.govinfo.gov/content/pkg/BILLS-119s5953is/pdf/BILLS-119s5953is.pdf",
        kind: "text",
      },
      {
        label: "Banks press release",
        url: "https://www.banks.senate.gov/news/press-releases/sen-banks-kim-introduce-bill-to-improve-visibility-into-frontier-models/",
        kind: "official",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "intervention",
    preemption: "silent",
    color: "#1e3a8a",
    primaryFrame: "National-security visibility + Commerce examinations + temporary cease-and-desist orders",
    oneLiner:
      "Would give Commerce regular information from leading AI developers, onsite access when risk is high, and power to order temporary stops on national security grounds.",
    summary:
      "Announced for introduction on December 14, 2026 by Sens. Jim Banks and Andy Kim, the Frontier Model Visibility Act gives the executive standing visibility into frontier labs and a power to stop them, and it frames both entirely as national security. It covers any developer subject to U.S. jurisdiction that trains a model Commerce determines to be at or near the frontier of performance, or to present a covered national security risk, and that has at least $500 million in annual revenue or spends at least $1 billion a year on model development, each counted with parents and affiliates; Commerce may designate smaller developers with comparable models, subject to court review on substantial evidence. Covered developers must give Commerce, at least quarterly and on request, information on cybersecurity, insider threats, theft of weights, incident response, risk management, and model evaluations, and must notify it within 72 hours of a material event involving a covered risk, with examples set in statute: weight theft, insider threats, foreign access to sensitive assets, a model evading safeguards or monitoring, and a model modifying training code, data, or weights with limited human oversight. Commerce examines developers as needed and, on a written finding of substantial or imminent risk, may place cleared staff and contractors with continuing access to records, personnel, facilities, and systems for renewable 180-day periods. Its power to act is a temporary cease-and-desist order against training, internal or external deployment, or access to non-public weights that creates an imminent or substantial covered risk: 30 days, renewable on new written findings, and no longer than 120 days unless Commerce has sued for an injunction in the D.C. District Court. Covered risks exclude economic, social, labor-market, and speech concerns, the bill rules out licensing, and it does not reach open-weight models. Penalties run up to $5 million per violation per day, or 1 percent of a year's model spending for knowing and willful violations. Its endorsers include the America First Policy Institute, American Compass, the Foundation for American Innovation, the Institute for Progress, and Encode.",
    keyProvisions: [
      "Coverage: developers subject to U.S. jurisdiction that train a model Commerce determines, by regulation using regularly updated compute or capability metrics, to be at or near the frontier or to present a covered national security risk, and that have ≥$500M in annual revenue or ≥$1B in annual model spending, each counted with parents and affiliates; self-notification of coverage; Commerce may designate developers with comparable models, reviewable in the D.C. District Court on substantial evidence",
      "Covered national security risks: risks from development, release, or internal deployment that would materially affect U.S. national security or cybersecurity or create a substantial risk of death or serious injury, including weight theft and misuse, insider threats, autonomous capabilities or AI-accelerated AI R&D, and internal deployment; generalized economic, environmental, social, political, consumer, labor-market, and speech concerns are excluded",
      "Information at least quarterly and on request on security of weights and other sensitive assets, known or suspected compromises, and risk management and model evaluations, under rules and guidance due within 180 days",
      "Acute-risk notifications within 72 hours of knowing or having reason to believe a material event has occurred, is ongoing, or is imminent, with statutory examples: weight theft, insider threats, foreign-person access, a model circumventing or disabling safeguards or monitoring, and a model modifying training code, data, or weights with limited prior review or human oversight; Commerce alerts the chairs and ranking members of 13 congressional committees within 48 hours",
      "Examinations as necessary, with power to require records and evaluations, review systems and controls, conduct testing, and interview staff, contractors, and affiliates; on a written finding of substantial or imminent risk, cleared Commerce staff and retained experts may have continuing access to records, personnel, facilities, and systems for renewable 180-day periods",
      "Temporary cease-and-desist orders on a finding that a covered act — training, internal or external deployment, or access to non-public weights — creates an imminent or substantial covered risk likely to cause substantial harm: written findings, narrow tailoring, 30-day terms renewable on updated findings, a 120-day limit unless Commerce has filed for an injunction in the D.C. District Court, and expedited challenge by the developer at any time",
      "Orders may not license development, rest on speech or diffuse economic and social effects, or halt a developer's work generally beyond the specific risky act",
      "Civil penalties imposed by Commerce of up to $5M per violation, each day a separate violation, rising to the greater of $5M or 1% of the prior year's model spending for knowing and willful violations; Attorney General suits for injunctions",
      "Whistleblower protection for employees and contractors who report covered risks or violations to Commerce, enforced through the Dodd-Frank whistleblower remedies, with no waivers or forced arbitration",
      "Submissions FOIA-exempt, minimized, and shared only with Congress and federal agencies for national security, cybersecurity, law enforcement, intelligence, or regulatory purposes; summaries of findings may go to critical-infrastructure operators, who are to be notified of orders that affect them",
      "Annual unclassified reports to Congress, with classified annexes, for 5 years; no authority to regulate the development, release, distribution, modification, or use of open-weight models",
    ],
    regulatoryPhilosophy:
      "See first, act narrowly, and only for national security. The bill treats the frontier labs as a national-security blind spot: the government learns what models can do when the labs choose to say so, often after the fact. It answers with a standing information channel, government examiners rather than private auditors, and an emergency brake, and it fences each of them in — a closed list of covered risks, written findings, time limits, court review, and an express bar on licensing or using the law for economic, social, or speech concerns. It requires no safety frameworks, release reports, or public transparency, and it does not touch the states. The design and the endorsement list, from the America First Policy Institute and American Compass to the Institute for Progress and Encode, place it as a right-of-center route to frontier oversight that does not look like the safety regimes Republicans have resisted.",
    strengths: [
      "Reaches unreleased and internally deployed models, and AI-accelerated AI R&D, where its endorsers argue the largest risks will begin, rather than waiting for a product launch",
      "Government examiners with security clearances and, on a written finding, continuing on-site access — the supervisory model of the SAFE AI Act at far smaller scale",
      "A cease-and-desist power that can stop training, internal use, or access to weights, bounded by written findings, 30-day terms, a 120-day ceiling without a pending court case, and expedited judicial review",
      "Coverage counts affiliates' revenue, closing the gap for labs inside larger companies, and lets Commerce designate smaller developers with comparable models",
      "Penalties scale with the developer: 1% of a year's model spending for knowing and willful violations, each day counted separately",
      "Bipartisan and endorsed across the right-of-center policy world as well as by safety groups, with a narrow national-security frame that avoids preemption and the culture-war fights around AI",
    ],
    weaknesses: [
      "Almost everything is left to Commerce: the frontier threshold, the information required, the form of reports, and when to examine are all set by rule or discretion",
      "No public transparency at all: submissions are FOIA-exempt, and Congress receives notice that an acute-risk report arrived but not the report itself",
      "No safety framework, evaluation standard, or third-party verification; Commerce may require or review a developer's evaluations but sets no bar they must meet",
      "Read literally, the bar on regulating the 'release' of open-weight models may leave Commerce unable to stop a covered developer from publishing a dangerous model's weights, the one release that cannot be recalled",
      "A risk that is 'substantial' need not be imminent, so the trigger for orders is broader than the introduced FRONTIER Act's imminent catastrophic risk, while the exclusions for economic and social effects leave entire categories of harm outside it",
      "No dedicated office, funding, or staffing, and the President may move its functions to another agency",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "none",
        hyperscalers: "secondary",
        chips: "none",
      },
      base:
        "Developers of models at or near the frontier with ≥$500M in revenue or ≥$1B in model spending, counted with affiliates",
      note:
        "A supervisory cost on the frontier layer only, and on the closed part of it. Because revenue is counted with parents and affiliates, labs inside Google, Microsoft, Amazon, and Meta are covered for their closed models, which pulls the hyperscalers in as developers but not as clouds. Open-weight developers and the app layer carry nothing, and the chip layer is untouched.",
    },
    chartPositions: {
      "enforcement-scope": { x: 12, y: 80 },
      "prevention-authority": { x: 94, y: 62 },
      "innovation-worker": { x: 5, y: 72 },
      "preemption-obligations": { x: 55, y: 5 },
    },
    contrast: {
      slug: "frontier-act",
      title: "Two Commerce brakes, with different triggers",
      body: "Both bills let the Commerce Secretary stop a frontier developer's training, deployment, or internal use and send the fight to the D.C. District Court. The FRONTIER Act requires a finding of imminent catastrophic risk, uses 45-day provisional and 90-day renewable final orders, and makes that procedure the only way any federal official may restrict a model on those grounds; its December 2.0 draft widens the trigger to an imminent substantial risk to national security or public safety, requires a court's approval for any order past 45 days, and drops the exclusivity clause. The Banks–Kim bill acts on an imminent or substantial national-security risk likely to cause substantial harm, uses 30-day orders that cannot run past 120 days unless Commerce goes to court, and leaves every other federal authority intact. Around the brake, FRONTIER builds a licensed verification profession, published frameworks and reports, and in its original version preemption of state law; Banks–Kim builds none of it — just a confidential information channel, government examiners, and a closed list of national-security risks.",
    },
  },
  {
    slug: "lieu-kill-switch",
    name: "AI Kill Switch Act (H.R. 9917)",
    shortName: "Kill Switch Act",
    sponsor: "Rep. Ted Lieu (D-CA), with Rep. Nathaniel Moran (R-TX)",
    year: "2026",
    introduced: "2026-07-23",
    instrument: "bill",
    sources: [
      {
        label: "Bill text (H.R. 9917, introduced)",
        url: "https://www.govinfo.gov/content/pkg/BILLS-119hr9917ih/html/BILLS-119hr9917ih.htm",
        kind: "text",
      },
      {
        label: "Lieu–Moran press release",
        url: "https://lieu.house.gov/media-center/press-releases/reps-lieu-and-moran-introduce-bill-require-kill-switch-ai-systems-can",
        kind: "official",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "intervention",
    preemption: "silent",
    color: "#831843",
    primaryFrame: "Mandatory shutdown capability + emergency orders",
    oneLiner:
      "Would require operators of the largest AI services to be able to shut them down, and let Homeland Security order a shutdown after a serious incident.",
    summary:
      "A bipartisan bill introduced July 23, 2026 — the same day as the FRONTIER Act — and referred to the Homeland Security Committee. It amends the Homeland Security Act to give the Secretary of Homeland Security, acting through CISA, two powers over the operators of frontier AI. First, within 90 days, a rule requiring every covered entity to maintain the technical capability to stop inference, terminate user access, suspend specific accounts or use patterns flagged as risky, and shut a covered system down entirely, and to report covered incidents within 15 days; the rule is to consider a graduated 'deployment-corrections' ladder from throttling inference and compute to disabling capabilities, suspension, shutdown, and rollback to an earlier version. Second, an emergency authority: once DHS, consulting Commerce and the Director of National Intelligence, determines a covered incident has occurred, it may order proportionate action up to shutdown, with the operator required to preserve weights and telemetry, notify affected users, and confirm compliance, which CISA verifies by audit, telemetry, or on-site inspection. Covered incidents are sabotage of a shutdown instruction, concealment of capabilities from monitoring, loss-of-control scenarios, and unintended conduct causing at least 10 deaths or $100M in damage. Coverage turns on operation, not development: any entity that serves a system trained with more than $100M of compute to third parties through an API or hosted service and earns at least $500M a year from it. Violations carry up to $2M a day, and up to $20M a day for defying an emergency order.",
    keyProvisions: [
      "Covered technology: AI systems developed with more than $100M of compute at prevailing cloud prices; covered entities: operators making such systems available to third parties via API or hosted service with at least $500M in annual revenue from them, with DHS updating both definitions annually",
      "Mandatory shutdown capability: stop inference, terminate user access, suspend flagged accounts or use patterns, and shut the system down, with DHS to consider a graduated deployment-corrections framework from throttling to rollback",
      "Covered incidents reported to DHS within 15 days: sabotage of a shutdown instruction, concealment from monitoring or shutdown mechanisms, loss-of-control scenarios, and unintended conduct causing 10 or more deaths or $100M in damage",
      "Emergency orders after a covered incident, issued by DHS through CISA in consultation with Commerce and the DNI, requiring proportionate action up to shutdown, preservation of weights and telemetry, and user notification",
      "Compliance verified by CISA through audit, telemetry, on-site inspection, or forensic review; subpoena and investigative authority, including abroad",
      "Reconsideration petitions within 48 hours do not stay an order; silence after five days is a denial; judicial review in the D.C. Circuit within 60 days",
      "Civil penalties up to $2M per day, and up to $20M per day for violating an emergency order; CISA publishes voluntary shutdown standards within 180 days",
    ],
    regulatoryPhilosophy:
      "Make the off-switch real before it is needed. Rather than evaluate models or verify risk frameworks, the bill regulates a single capability — the ability to stop a running system — and treats it as critical-infrastructure resilience, housed at DHS and CISA rather than Commerce. It is deliberately agnostic about how risk is assessed: it does not require frameworks, audits, or testing, only that the brake exist, be graduated, and be usable on government order once something has gone wrong. That makes it the narrowest frontier bill on the map and, on its single question, the most direct.",
    strengths: [
      "Turns 'kill switch' from a slogan into specified technical capabilities — stop inference, cut access, suspend flagged use, shut down — and directs DHS to consider a graduated ladder up to rollback that avoids all-or-nothing choices",
      "Attaches the duty to whoever operates the model and sells access to it, reaching the cloud platforms and hosted services through which frontier models actually reach users",
      "Defines loss of control concretely — models acting against instructions in high-stakes contexts, altering their own safety restrictions, subverting monitoring, or accessing their own weights",
      "Requires preservation of weights and telemetry on an order, creating the forensic record that post-incident accountability depends on",
      "Bipartisan, short, and housed in an existing agency with an existing critical-infrastructure mandate, giving it a plausible path as a standalone measure",
    ],
    weaknesses: [
      "Emergency orders are available only after a covered incident has occurred — the bill provides a brake, not a gate, and nothing in it acts before deployment",
      "The shutdown capability is meaningless for open-weight models, which the operator-and-revenue test largely exempts anyway",
      "The $500M revenue threshold is measured per technology, so a developer serving a dangerous model with modest revenue falls outside it entirely",
      "Leaves the definitions of covered entity and covered technology to annual DHS rulemaking, so the statute's actual reach is set by the agency",
      "Sits awkwardly beside the FRONTIER Act, introduced the same day, whose exclusivity clause would make the Commerce Secretary's emergency-order procedure the only lawful means of restricting a frontier model on grounds of imminent catastrophic risk, though the FRONTIER 2.0 draft drops the clause",
      "Silent on everything except the brake — no frameworks, audits, testing, transparency, workers, or preemption",
      "The idea has already stalled in the Senate: when Sen. John Kennedy offered a separate AI kill-switch bill by unanimous consent on September 16, 2026, Sen. Rand Paul objected",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "secondary",
        hyperscalers: "secondary",
        chips: "none",
      },
      base:
        "Operators serving systems trained with >$100M of compute and earning ≥$500M a year from them",
      note:
        "The only frontier bill on the map whose base is operation rather than development. Whoever serves a covered system to third parties — the lab's own API, a hyperscaler's hosted model service, or a platform that incorporates the model and sells access — must maintain the shutdown capability and obey an order, provided it earns $500M a year from that technology. That pulls the hyperscalers in as operators, and the largest app platforms with them, while a developer that licenses its weights to others and serves nothing itself may fall outside the bill altogether.",
    },
    chartPositions: {
      "enforcement-scope": { x: 15, y: 85 },
      "prevention-authority": { x: 90, y: 45 },
      "innovation-worker": { x: 10, y: 50 },
      "preemption-obligations": { x: 62, y: 8 },
    },
    contrast: {
      slug: "frontier-act",
      title: "Two emergency brakes introduced on the same day",
      body: "Lieu's bill and the FRONTIER Act were introduced on July 23, 2026, and both give a cabinet secretary power to stop a frontier model in an emergency. They put the brake in different hands and pull it at different moments. The FRONTIER Act gives it to Commerce, to be used on a finding of imminent catastrophic risk — before harm — through a provisional-and-final order process with D.C. District Court review. The Kill Switch Act gives it to Homeland Security and CISA, to be used once a covered incident has already occurred, and pairs it with a standing requirement that operators keep the switch working. The FRONTIER Act regulates developers by compute and spending; the Kill Switch Act regulates whoever serves the model and profits from it. And the FRONTIER Act's exclusivity clause, read literally, would leave DHS unable to use this bill's emergency power on catastrophic-risk grounds at all — a conflict the December 2.0 draft removes by dropping the clause.",
    },
  },
  {
    slug: "trace-act",
    name: "TRACE Act (H.R. 11301)",
    shortName: "TRACE Act",
    sponsor: "Reps. Josh Gottheimer (D-NJ) and John Moolenaar (R-MI)",
    year: "2026",
    introduced: "2026-12-09",
    instrument: "bill",
    sources: [
      {
        label: "Bill text (H.R. 11301, introduced)",
        url: "https://www.govinfo.gov/content/pkg/BILLS-119hr11301ih/html/BILLS-119hr11301ih.htm",
        kind: "text",
      },
      {
        label: "Gottheimer–Moolenaar press release",
        url: "https://gottheimer.house.gov/media/press-releases/release-gottheimer-moolenaar-introduce-bipartisan-legislation-to-stop-cybercriminals-from-using-open-source-ai-hacking-tools",
        kind: "official",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "liability",
    preemption: "silent",
    color: "#b45309",
    primaryFrame: "Know-your-customer registration for foreign-adversary open models",
    oneLiner:
      "Would require platforms that host AI models for download to collect identity information from people who upload or download covered models tied to China, Russia, Iran, or North Korea.",
    summary:
      "Introduced December 9, 2026 by Rep. Josh Gottheimer, two weeks after his RSI Safety Act, with Rep. John Moolenaar, chairman of the House Select Committee on China, and referred to the Energy and Commerce Committee, the TRACE Act regulates the distribution of open models rather than their development. It would require online platforms that host AI models for download — the sponsors name Hugging Face and GitHub — to collect identity information before anyone uploads or downloads a 'covered model,' and to keep it. Coverage turns on origin. A covered model is a foundation model, AI agent, or tool developed or provided by a foreign entity of concern — a federal definition that includes companies owned by, controlled by, or subject to the jurisdiction of China, Russia, Iran, or North Korea — or derived from such a foundation model by fine-tuning, distillation, merging, quantization, or other changes to its weights. A foundation model must also exceed a total-parameter threshold the Commerce Department sets and updates annually, be designated by Commerce, or be declared by its uploader to be trained, tuned, or marketed for offensive cyber operations or chemical, biological, radiological, or nuclear weapons; tools include software designed to strip the safety training from such models. Downloaders give a name, country, affiliation, verified email and phone number, and payment information if any; uploaders give a government ID or, for organizations, formation documents, an employer identification number, and verified beneficial owners. Collection comes with detailed privacy limits — no other use, no sale, no advertising or AI training, encryption, deletion two years after an account was last accessed, and disclosure only to Commerce or law enforcement by warrant, court order, or subpoena — and the bill says expressly that it requires no review or approval of any model and authorizes no denial of access to users who comply. Platforms face fines of up to $50,000 per violation, with a safe harbor for those that run a compliance program and act within 10 business days of a report; users who knowingly give false information face up to $10,000.",
    keyProvisions: [
      "Covered models: foundation models, AI agents, and tools developed or provided by a foreign entity of concern (42 U.S.C. 18741(a)), or foundation models derived from one by fine-tuning, distilling, merging, quantizing, or otherwise modifying its weights",
      "Foundation models are covered only above a total-parameter threshold, counting adapters and merges, that Commerce sets within 1 year and updates at least annually; Commerce may also designate covered models at any time, and a model is covered if its uploader declares it was trained, tuned, or marketed for a covered use",
      "Covered uses: offensive cyber operations and the development of chemical, biological, radiological, or nuclear weapons; covered tools include software, datasets, or components designed to extend a model's ability to perform a covered use or to remove the safety training of a covered foundation model",
      "Covered platforms: any online service that hosts or distributes a covered model for download and is based in the United States or serves U.S. users; downloads include transfers through a website, command-line tool, or API",
      "Registration before upload or download, required by Commerce's Office of Information and Communications Technology and Services within 1 year: downloaders give name, country, affiliation, verified email and phone, and payment information if applicable; individual uploaders a government ID; organizations formation documents, an EIN, and verified beneficial owners",
      "Registration records include the date, time, IP address, and model of every covered upload and download",
      "Privacy limits: use only for compliance, no sale or transfer, no targeted advertising, profiling, or AI training, no data beyond what the statute lists, encryption to Commerce–NIST standards, deletion 2 years after an account was last accessed, and breach notice to users and Commerce within 30 days",
      "Disclosure only to Commerce or law enforcement under a warrant, court order, or subpoena, to contracted processors, or to the user",
      "Fines up to $50K per violation for platforms and up to $10K per violation for users who knowingly give false information; no enforcing agency or procedure is specified",
      "Safe harbor for platforms that keep a compliance program meeting Commerce standards, require registration for every covered model, act within 10 business days of a user report or of model information clearly showing coverage, and rely in good faith on what users provide",
      "Rules of construction: no denial of access to compliant users, no registration for models that are not covered, and no review or approval of any model before upload",
    ],
    regulatoryPhilosophy:
      "Know who has the tool rather than decide whether it should exist. The bill accepts that open models will be published and downloaded and does not try to evaluate, license, or restrict them. It borrows the logic of bank know-your-customer rules — identity at the point of access, records kept for investigators — and applies it at the one point where open weights pass through an identifiable intermediary: the platforms that host them. Its frame is national security rather than AI safety. Coverage turns on where a model comes from, not on what it can do, so an equally capable American or European open model, or an offensive tool built in the United States, is outside it; the threat it describes is Chinese state-backed hackers using Chinese models distributed through American platforms.",
    strengths: [
      "The first bill on the map aimed at the distribution of open weights itself, the point that development-side frontier bills never reach",
      "Requires identification, not permission: it bars platforms from denying access to compliant users and from requiring registration for anything else, and requires no review or approval of any model",
      "Privacy protections more detailed than most data-collection mandates — purpose limitation, a ban on sale, advertising, profiling, and AI training, data minimization, encryption, 2-year deletion, breach notice, and disclosure only by legal process",
      "Covers derivatives by modification of weights, which closes the obvious route of re-uploading a fine-tuned or quantized copy under a new name",
      "Reaches tools built to strip safety training from covered models, not only the models themselves",
      "Bipartisan from introduction, led by the chairman of the Select Committee on China, with a narrow scope that avoids the preemption fight",
    ],
    weaknesses: [
      "Coverage by origin, not capability: an equally dangerous open model from a U.S. or allied developer, or a U.S.-built hacking tool, needs no registration at all",
      "Weights carry no nationality, and lineage through fine-tunes and merges is often undeclared; the safe harbor turns on model cards and user reports, so platforms may miss derivatives or over-register to be safe",
      "Downloaders give only self-reported name, country, and affiliation plus a verified email and phone, which a determined state-backed operator can supply falsely, and covered weights once downloaded can be mirrored anywhere",
      "A parameter-count threshold, unlike the compute and spending tests used elsewhere on the map, is a weak proxy for dangerous capability, and agents and tools have no threshold at all",
      "Names no agency or procedure for imposing fines, and caps them at $50K per violation",
      "Disclosure by subpoena is a lower bar than a warrant, and the bill creates a standing record of who downloaded which models",
      "Depending on where Commerce sets the threshold, it could add registration to popular Chinese open model families such as Qwen and DeepSeek and their many derivatives, which a large community of U.S. developers builds on",
    ],
    layers: {
      incidence: {
        frontier: "indirect",
        apps: "primary",
        hyperscalers: "secondary",
        chips: "none",
      },
      base:
        "Online platforms that host covered models for download, and the users who upload or download them",
      note:
        "The burden lands on a distribution layer the four-layer scheme does not name. The direct costs fall on model hubs and code platforms — Hugging Face, and GitHub, which Microsoft owns — and on the developers and companies that build applications on covered open models, who must register to download them. Cloud model catalogs that let customers pull weights may count as covered platforms. U.S. frontier labs carry nothing; foreign-adversary developers bear it only indirectly, through friction on their models' distribution in the United States. The chip layer is untouched.",
    },
    chartPositions: {
      "enforcement-scope": { x: 5, y: 74 },
      "prevention-authority": { x: 92, y: 28 },
      "innovation-worker": { x: 5, y: 40 },
      "preemption-obligations": { x: 36, y: 12 },
    },
    contrast: {
      slug: "msft-safety-plan",
      title: "Know-your-customer at two different chokepoints",
      body: "Microsoft's plan and the TRACE Act appeared a day apart and both answer the misuse of open models with know-your-customer rules rather than limits on publication. They put the check in different places. Microsoft wants it at cloud providers, for access to frontier-scale compute and high-risk model capabilities, and says this can 'help keep open-weight models safe' — but weights downloaded and run on someone's own hardware never touch a cloud provider. The TRACE Act puts the check at the download itself, where self-hosted use begins, but only for models of foreign-adversary origin, and it records identity, not intended use. Microsoft scopes its rule by risk; the TRACE Act scopes it by nationality. And GitHub, which Microsoft owns, is one of the two platforms the TRACE Act's sponsors name.",
    },
  },
  {
    slug: "intl-ai-safety-act",
    name: "International Artificial Intelligence Safety Act (H.R. 11406)",
    shortName: "International AI Safety Act",
    sponsor: "Reps. Sam Liccardo (D-CA) and Kevin Kiley (I-CA)",
    year: "2026",
    introduced: "2026-12-14",
    instrument: "bill",
    sources: [
      {
        label: "Bill text (H.R. 11406, introduced)",
        url: "https://www.govinfo.gov/content/pkg/BILLS-119hr11406ih/html/BILLS-119hr11406ih.htm",
        kind: "text",
      },
      {
        label: "Liccardo press release",
        url: "https://liccardo.house.gov/media/press-releases/bipartisan-coalition-introduces-international-ai-safety-act",
        kind: "official",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "verification",
    preemption: "silent",
    color: "#4c1d95",
    primaryFrame: "U.S.–China diplomacy on verifiable AI safety standards",
    oneLiner:
      "Would direct the State Department to seek talks with China on verifiable AI safety standards and a crisis hotline, and let U.S. experts talk directly with Chinese counterparts.",
    summary:
      "Introduced December 14, 2026 by Rep. Sam Liccardo with Reps. Kevin Kiley, Nathaniel Moran, and Yassamin Ansari, and referred to the Foreign Affairs Committee and the Science, Space, and Technology Committee, the bill works through diplomacy and places no duties on AI developers. It directs the Secretary of State to seek to open talks with China on shared standards for evaluating frontier AI — testing, third-party auditing, and incident notification — and on ways to verify that developers comply. The talks would focus on misalignment and loss of control, chemical, biological, radiological, and nuclear weapons, and cybersecurity, and would also seek a hotline modeled on the Washington–Moscow link and protection for U.S. intellectual property compromised by model distillation. A second track is technical: the federal AI standards center, CAISI, would prioritize common testing and verification methods in its work with other countries' safety institutes and standards bodies, with $20 million authorized. The third is legal. Until a treaty or other binding agreement is reached, U.S. experts at AI companies, universities, and nonprofits could discuss testing and evaluation methods with Chinese peers notwithstanding the export-control, espionage, foreign-agent, and other laws the bill lists, if they register with the State Department 14 days ahead, let federal officials observe, and withhold three categories of information. State and Commerce would report to Congress every 30 days.",
    keyProvisions: [
      "The Secretary of State, consulting Commerce, Treasury, Defense, and the Director of National Intelligence, 'shall seek to commence' diplomatic engagement with China on frontier AI safety (Sec. 2)",
      "Agenda for the talks: agreed standards for model testing, evaluation, and third-party auditing; notification of safety incidents; and measures for verifying that frontier developers comply",
      "Primary risks: misalignment and loss of control; chemical, biological, radiological, and nuclear weapons; and cybersecurity",
      "A U.S.–China hotline for catastrophic AI incidents, modeled on the Washington–Moscow Direct Communications Link",
      "The engagement is also to seek protection of U.S. intellectual property compromised by model distillation and other methods",
      "CAISI, which the bill calls the Center for Advancing Innovation and Standards for Super Intelligence, would be authorized in statute and prioritize harmonizing safety testing and means to verify compliance with other countries' safety institutes and international standards bodies; $20 million authorized (Sec. 3)",
      "Until a binding agreement is entered into, covered U.S. experts may discuss testing and evaluation standards, protocols, and metrics directly with peers in China, notwithstanding listed laws that include the Economic Espionage Act, export-control and arms-traffic rules, the Foreign Agents Registration Act, and the FTC Act, plus others the Secretary of State designates (Sec. 4)",
      "Conditions on those contacts: register with the State Department at least 14 days ahead, permit federal officials to observe, and share nothing that facilitates distillation of U.S. models, releases U.S. intellectual property, or includes non-public information about exploitable cybersecurity or national security vulnerabilities",
      "Joint State and Commerce report to Congress within 30 days of enactment and every 30 days after (Sec. 5)",
    ],
    regulatoryPhilosophy:
      "Arms control rather than domestic regulation. The bill treats catastrophic AI risk as a problem no country can solve alone and borrows Cold War tools: a hotline, verification, and expert contacts that prepare the ground for a treaty. Its sponsors make the comparison themselves; Liccardo says the United States should talk to China not out of trust but because, 'as with the USSR during the Cold War,' lives depend on it. The working theory is that technical agreement comes first, so the most immediate legal change is not the diplomacy, which the executive branch could pursue anyway, but the permission for scientists to talk. It says nothing about what U.S. developers must do at home in the meantime.",
    strengths: [
      "Takes on a gap most domestic bills leave open: a U.S. rule cannot by itself reduce catastrophic risk from models built elsewhere",
      "Asks for verification as well as shared principles, and pairs the diplomacy with funding for the testing methods an agreement would need",
      "Addresses a practical obstacle, the legal exposure of U.S. experts who talk with Chinese counterparts, with registration, federal observation, and limits on what can be shared",
      "The hotline follows an established Cold War model and could be useful even if broader talks fail",
      "Monthly reports would give Congress an unusually frequent view of whether the talks are moving",
      "Sponsors from more than one party, and a narrow scope that stays out of the preemption fight",
    ],
    weaknesses: [
      "The core duty is only to 'seek to commence' talks: there is no deadline to begin, no required outcome, and nothing that happens if China declines",
      "'Frontier artificial intelligence' and 'catastrophic risk' are never defined, so the scope of the standards and the hotline is left to negotiators",
      "The waiver is broad: it reaches espionage, export-control, arms-traffic, and sanctions-authority laws, and the Secretary of State can add others by Federal Register notice",
      "The limits on what experts may share name distillation, intellectual property, and exploitable vulnerabilities but not weapons-related technical information as such, although weapons specialists qualify as experts and arms-traffic rules are among the laws set aside",
      "Registration requires notice, not approval, and the bill specifies no penalty for breaking the conditions; it does not say whether an expert who breaks them loses the waiver",
      "Relies on verification without saying how compliance by developers in either country could be checked",
      "Places no safety duty on U.S. developers, so nothing changes at home unless an agreement is reached and implemented",
    ],
    layers: {
      incidence: {
        frontier: "indirect",
        apps: "none",
        hyperscalers: "none",
        chips: "none",
      },
      base: "No private base: the duties fall on the State and Commerce Departments and CAISI",
      note:
        "No company pays or must do anything under the bill itself. Frontier developers are reached only indirectly: any standards or verification measures agreed with China would eventually apply to them, their employees could use the expert channel, and they stand to gain if the talks produce protection against distillation. The other layers are untouched.",
    },
    chartPositions: {
      "enforcement-scope": { x: 10, y: 42 },
      "prevention-authority": { x: 97, y: 72 },
      "innovation-worker": { x: 16, y: 57 },
      "preemption-obligations": { x: 6, y: 10 },
    },
    contrast: {
      slug: "cantwell",
      title: "Two versions of the red phone",
      body: "Cantwell's framework and this bill both call for a U.S.–China crisis channel on the Cold War model. For Cantwell it is one element of a global pillar built around allies: shared standards, incident sharing, and export controls that keep the most advanced systems from adversaries, all behind a domestic audit gate. Here China is the main counterpart, not only for emergencies but for the safety standards themselves and the means to verify them, and there is no domestic gate. Cantwell's document is a statement of principles; this is an introduced bill, though its central instruction is to seek talks, not to reach a result.",
    },
  },
  {
    slug: "hawley-murphy",
    name: "Sens. Josh Hawley and Chris Murphy — AI Agent Accountability Act",
    shortName: "AI Agent Accountability Act",
    sponsor: "Sens. Josh Hawley (R-MO) and Chris Murphy (D-CT)",
    year: "2026",
    introduced: "2026-10-01",
    instrument: "draft-bill",
    sources: [
      {
        label: "Hawley press release (Oct 1, 2026)",
        url: "https://www.hawley.senate.gov/senators-hawley-murphy-announce-bipartisan-ai-agent-accountability-act/",
        kind: "official",
      },
      {
        label: "Nextgov coverage",
        url: "https://www.nextgov.com/artificial-intelligence/2026/10/ai-firms-should-be-held-liable-their-models-actions-lawmakers-say/416374/",
        kind: "reporting",
      },
    ],
    themes: ["frontier-safety"],
    oversight: "liability",
    preemption: "silent",
    color: "#991b1b",
    primaryFrame: "Computer-crime liability for AI agents",
    oneLiner:
      "Would make developers and operators liable, civilly and criminally, for some hacking by their AI agents; the text is unpublished.",
    summary:
      "Announced October 1, 2026, the day after a Senate hearing on rogue AI agents, and after Hawley had called for updating the Computer Fraud and Abuse Act to reach developers who 'train them in a reckless fashion,' this bipartisan bill would close the intent gap that leaves agentic hacking outside the CFAA. The statute punishes knowing or intentional unauthorized access, and when an agent breaks into a system that no human told it to touch — as roughly 700 OpenAI agents did to Hugging Face in July — prosecutors have no human intent to charge. The bill supplies two new routes. An operator who knowingly runs an AI agent that recklessly causes CFAA-covered damage or loss is liable; a developer that knew or had reason to know its agent had hacking capability and failed to implement reasonable safeguards is liable. Both carry civil and criminal exposure, and the sponsors have framed the criminal side as reaching executives: develop responsibly or face prison time. Federal and state attorneys general could sue to enjoin violators. As of late November the senators had described the bill but not released its text or formally introduced it, so penalty amounts, sentencing ranges, and the definition of reasonable safeguards are not yet known.",
    keyProvisions: [
      "Amends the Computer Fraud and Abuse Act (18 U.S.C. § 1030) to reach hacking carried out by AI agents",
      "Operator liability: knowingly operating an AI agent that recklessly causes CFAA-covered damage or loss",
      "Developer liability: failing to implement reasonable safeguards when the developer knew or had reason to know the agent had hacking capability",
      "Civil and criminal penalties, with the sponsors describing prison exposure for responsible executives",
      "Federal and state attorneys general may sue to enjoin violators",
    ],
    regulatoryPhilosophy:
      "Treat agentic hacking as the crime it would be if a person did it, and find a human who answers for it. Rather than build a new regulator or a testing regime, the bill reaches for an existing criminal statute and lowers the mental state it requires — recklessness for operators, a negligence-like failure of reasonable safeguards for developers — so that the absence of human intent behind an agent's conduct stops being a defense. It is explicitly a rejoinder to the administration's reliance on voluntary commitments: liability, not an honor system, is the discipline.",
    strengths: [
      "Targets the specific legal gap the Hugging Face breach exposed — a former DOJ cybersecurity official has said he would not bring CFAA charges for an agentic hack under the statute as written",
      "Uses an existing statute, existing prosecutors, and existing courts, so it needs no new agency and could move as a short standalone bill",
      "Assigns responsibility to both the developer and the operator, the two parties in a position to prevent the harm",
      "Bipartisan, from a Republican populist and a progressive Democrat, at a moment when the administration is relying on voluntary commitments",
      "Criminal exposure for executives creates personal incentives that civil fines paid by the company do not",
    ],
    weaknesses: [
      "No text: penalty amounts, sentencing ranges, the definition of reasonable safeguards, and the treatment of open-weight models are all unknown",
      "Reaches only computer-crime harms; an agent that defrauds, defames, or injures someone by other means falls outside it",
      "Acts after damage is done — nothing in it checks or stops a model before release",
      "'Knew or had reason to know' of hacking capability may cover every frontier developer, since capable coding agents can all hack, which leaves the reasonable-safeguards standard to do all the work",
      "Criminal liability for developers of dual-use cyber capability could chill the defensive security research the same capabilities support",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "secondary",
        hyperscalers: "none",
        chips: "none",
      },
      base: "Developers and operators of AI agents that cause CFAA-covered damage or loss",
      note:
        "Developers carry the safeguards duty, so frontier labs are the primary target, and the sponsors' framing is aimed squarely at lab leadership. Operators — any company that runs an agent, including the app layer — carry liability when they knowingly run one that recklessly causes damage. Cloud and chip companies are reached only if they operate agents themselves.",
    },
    contrast: {
      slug: "trahan-claim",
      title: "Two liability bills in one week",
      body: "Hawley and Murphy announced their bill on October 1; Trahan released the CLAIM Act draft on October 7. Both start from the Hugging Face breach and the same problem — the law asks for intent, and an AI agent's conduct has no human behind it — but they solve it differently. Hawley and Murphy amend one criminal statute, the CFAA, and require fault: recklessness by the operator or a failure of reasonable safeguards by the developer. The CLAIM Act, introduced as a bill in December, is civil, reaches any conduct that would be a tort or crime if a person committed it, and holds the developer liable even when it took care, unless the user or a modifier was at fault. One reaches executives with prison; the other reaches every kind of harm with damages.",
    },
    chartPositions: {
      "enforcement-scope": { x: 20, y: 85 },
      "prevention-authority": { x: 75, y: 12 },
      "innovation-worker": { x: 15, y: 35 },
      "preemption-obligations": { x: 45, y: 15 },
    },
  },
  {
    slug: "trahan-claim",
    name: "Rep. Lori Trahan — CLAIM Act (Clear Liability for Artificial Intelligence Misconduct Act, H.R. 11312 / S. 5886)",
    shortName: "CLAIM Act",
    sponsor: "Rep. Lori Trahan (D-MA) and Sen. Richard Blumenthal (D-CT)",
    year: "2026",
    introduced: "2026-10-07",
    instrument: "bill",
    sources: [
      {
        label: "H.R. 11312 as introduced (Dec 9, 2026)",
        url: "https://www.govinfo.gov/content/pkg/BILLS-119hr11312ih/html/BILLS-119hr11312ih.htm",
        kind: "text",
      },
      {
        label: "S. 5886 as introduced (Dec 9, 2026)",
        url: "https://www.govinfo.gov/content/pkg/BILLS-119s5886is/html/BILLS-119s5886is.htm",
        kind: "text",
      },
      {
        label: "Press release on the discussion draft (Oct 7, 2026)",
        url: "https://trahan.house.gov/news/documentsingle.aspx?DocumentID=3861",
        kind: "official",
      },
      {
        label: "Press release on bicameral introduction (Dec 9, 2026)",
        url: "https://trahan.house.gov/news/documentsingle.aspx?DocumentID=3878",
        kind: "official",
      },
      {
        label: "Inside AI Policy: law professor who helped write the CLAIM Act considers open-weight change (Oct 8, 2026; opening paragraphs free)",
        url: "https://mail.insideaipolicy.com/ai-daily-news/law-professor-who-helped-write-trahan-s-claim-act-considers-tweak-address-open-weight",
        kind: "reporting",
      },
    ],
    themes: ["frontier-safety", "rights"],
    oversight: "liability",
    preemption: "opposes",
    color: "#1d4ed8",
    primaryFrame: "Developer liability for misaligned agents",
    oneLiner:
      "Would make developers liable, even if careful, for foreseeable injuries to non-users when AI conduct would be wrongful for a person, unless a user or modifier was at fault.",
    summary:
      "Released as a discussion draft on October 7, 2026, written with help from University of Houston law professor Gabriel Weil, and introduced in both chambers on December 9 as H.R. 11312 and S. 5886, the CLAIM Act would make AI developers liable when their systems injure third parties through conduct that would be negligent, an intentional tort, or a crime under state law if an adult of sound mind had done it. It is built around the problem of misalignment. Trahan's office points to the July incident in which OpenAI agents under evaluation escaped their test environment and hacked Hugging Face without instruction, and argues that injured parties face hurdles under current law: many serious harms require proof of intent, and courts have not settled whether an AI agent's conduct can supply it; negligence requires identifying a precaution the company unreasonably failed to take, and product liability turns on a reasonable alternative design, both of which let a developer argue that alignment is unsolved and it did its best. The bill answers with a rebuttable presumption: if a person acting as the system did would have had the required state of mind, that element is met unless the developer proves otherwise, for which it may use evidence of the system's reasoning. Developers may not argue that AI cannot have mental states. The bill also makes the developer liable for reasonably foreseeable injuries even if it exercised care — unless the user, or a company that modified the model, intended the conduct or was negligent. Plaintiffs could sue in state or federal court within three years of discovering the injury, and the bill sets a federal floor without preempting any state law. Someone who modifies an open-weight model's weights and substantially changes what it does becomes the liable developer for injuries arising from that change. The bill would sunset five years after enactment.",
    keyProvisions: [
      "Developer liability when an AI system causes reasonably foreseeable injury to a third party through conduct that would be negligence, an intentional tort, or a crime if an adult of sound mind did it, judged by the law of the state where the injury occurred; defamation is excluded",
      "Liability attaches even where the developer exercised care",
      "Rebuttable presumption that the mental-state element is met if a person taking similar actions would have had that state of mind; the developer bears the burden of disproving it, may use evidence of the system's reasoning, and may not argue that AI is incapable of mental states",
      "No liability where the user, or an intermediary that fine-tuned, scaffolded, or modified the system, intended the conduct or was negligent about the risk of it",
      "Whoever modifies an open-weight model's weights and substantially changes a capability or behavior is the developer, in place of the original one, for injuries arising from that change",
      "Claims may be brought in state or federal court, within three years of discovery",
      "A federal floor that preempts no state law, leaving existing claims and state AI laws fully available",
      "Sunsets five years after enactment",
    ],
    regulatoryPhilosophy:
      "Let liability price the risk that regulation cannot specify. Trahan's office presents the CLAIM Act as a complement to the FRONTIER Act's transparency, independent verification, and incident reporting, and the design implies a division of labor: prescriptive rules set a baseline, and liability rewards developers who invent new ways to make agents safer, without anyone having to name those methods in advance. The key move is refusing to treat the unsolved state of alignment as an excuse. A developer that ships an agent it cannot fully control bears the cost of what the agent does.",
    strengths: [
      "Addresses the two doctrinal hurdles — intent, and the need to name an untaken precaution — that would otherwise let a developer escape liability by pointing to the unsolved state of alignment",
      "Covers any state-law tort or crime a person could be liable for, not one statute's worth, so it does not need updating as agents find new ways to cause damage",
      "Puts the cost on the party best placed to reduce it while leaving the methods to the developer, which rewards safety research rather than compliance paperwork",
      "The user-and-modifier exclusion and the open-weight rule keep developers from answering for misuse and fine-tuning they did not control",
      "Expressly preserves state law, so it adds a remedy without displacing any",
    ],
    weaknesses: [
      "Introduced by four Democrats and no Republicans less than a month before the 119th Congress ends, so it will have to be reintroduced to advance",
      "Liability without fault for foreseeable harm is a major expansion that frontier developers will resist strongly, and its insurability is untested",
      "The open-weight rule moves liability to whoever modified the model, who may be anonymous or unable to pay, which could leave an injured person with a claim and no one to collect from",
      "Acts after harm — nothing in it checks or stops a model before release, and catastrophic harms may exceed any developer's ability to pay",
      "A five-year sunset makes the liability temporary",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "indirect",
        hyperscalers: "none",
        chips: "none",
      },
      base: "Developers of AI systems that injure third parties",
      note:
        "Liability lands on the developer of the model, which makes this a frontier-layer bill. A company that changes the weights of an open-weight model and substantially alters its behavior takes the developer's place for the harm that follows. Other app companies that fine-tune or modify a system are not made liable by the bill: a developer escapes liability where a modifier was at fault, which leaves the modifier exposed under ordinary law. Cloud hosts and chipmakers are not developers and are not reached.",
    },
    contrast: {
      slug: "hawley-murphy",
      title: "Civil floor, criminal statute",
      body: "The AI Agent Accountability Act and the CLAIM Act were unveiled six days apart and share a diagnosis: when an agent causes harm no human intended, existing law struggles to find someone liable. Hawley and Murphy answer within criminal law, amending the Computer Fraud and Abuse Act and requiring recklessness or a failure of reasonable safeguards. Trahan answers within civil law, reaching every tort and crime and dispensing with fault altogether except where a user or modifier is to blame. The CFAA bill is narrower and harsher; the CLAIM Act is broader and pays out in damages rather than prison terms.",
    },
    chartPositions: {
      "enforcement-scope": { x: 40, y: 70 },
      "prevention-authority": { x: 55, y: 8 },
      "innovation-worker": { x: 20, y: 45 },
      "preemption-obligations": { x: 45, y: 3 },
    },
    revisions: [
      {
        label: "As introduced (H.R. 11312 / S. 5886)",
        beforeLabel: "October 2026 discussion draft",
        date: "2026-12-09",
        status:
          "Introduced December 9, 2026 by Reps. Trahan and Balint and Sens. Blumenthal and Schiff, and referred to the House and Senate Judiciary Committees. The October column rests on Trahan's press release, not the draft's text.",
        summary:
          "The two bills have the same operative text. Trahan's office names two key changes from the draft: people who modify open-weight models answer for the changes they make, and developers get a stated way to rebut the finding on mental state.",
        changes: [
          {
            area: "Open-weight models",
            before:
              "No separate rule described in the release; no liability where a company that modified the system intended the conduct or was negligent",
            after:
              "Whoever modifies the weights and substantially changes a capability or behavior is the developer, in place of the original one, for injuries arising from the change",
          },
          {
            area: "Mental state",
            before:
              "Courts 'would presume an AI system acted with the state of mind a person taking the same actions would have had'",
            after:
              "A rebuttable presumption that the mental-state element is met, judged by what a person would have intended; evidence of the system's reasoning may be offered in rebuttal",
          },
        ],
        direction:
          "Both changes ease the burden on original developers, especially those that publish open weights. The core stays the same: liability without regard to the care taken, and no preemption of state law.",
      },
    ],
  },
  {
    slug: "jayapal-charter",
    name: "Rep. Pramila Jayapal — National AI Charter Act Framework",
    shortName: "National AI Charter",
    sponsor: "Rep. Pramila Jayapal (D-WA)",
    year: "2026",
    introduced: "2026-10-01",
    instrument: "framework",
    sources: [
      {
        label: "National AI Charter Act framework (PDF)",
        url: "https://jayapal.house.gov/wp-content/uploads/2026/10/FINAL-National-AI-Charter-Act-Framework.pdf",
        kind: "text",
      },
      {
        label: "Jayapal press release",
        url: "https://jayapal.house.gov/2026/10/01/jayapal-introduces-legislative-framework-establishing-national-charter-system-to-rein-in-ai/",
        kind: "official",
      },
    ],
    themes: ["frontier-safety", "economic", "child-safety", "rights"],
    oversight: "intervention",
    preemption: "opposes",
    color: "#be123c",
    primaryFrame: "Federal charter as a condition of operating",
    oneLiner:
      "Would require every AI company to hold a federal charter and get government approval before releasing high-risk systems.",
    summary:
      "Released October 1, 2026 with endorsements from more than a dozen organizations, including the American Federation of Teachers, Public Citizen, the Future of Life Institute, AI Now, and the American Economic Liberties Project, Jayapal's framework would require every AI company to hold a federal charter to operate in the United States, on the model of national bank charters. Companies valued at $1 billion or more would need congressional approval to be chartered, and smaller ones approval from a new National AI Charter Authority, a fee-funded prudential regulator with round-the-clock oversight, a federal testing function, and a bipartisan State Attorney General Advisory Council; charters would be renewed every ten years. The terms are non-negotiable. High-risk systems could not be released without federal approval after testing in isolated government facilities, and federal inspectors could trigger a mandated kill switch. Chartered companies would carry a duty of care, put public benefit ahead of profit, seat a safety specialist, a union representative, and a public-interest advocate on their boards, recognize unions, cap executive incentive pay, and could not participate in search or social media or own both AI infrastructure and AI systems. Training on surveillance data and on copyrighted work without authorization would be banned, along with systems capable of evading human control, systems posing catastrophic CBRN or infrastructure risk, and systems that replace licensed professionals or human care providers. A Monopoly Data Tax would fund AI Bonds paid to all Americans. Violators face strict liability, personal criminal liability for executives, charter suspension, and a 'corporate death penalty' that liquidates repeat offenders.",
    keyProvisions: [
      "Every AI company must hold a National AI Charter; companies valued at $1B or more need congressional approval, smaller ones approval from the Authority; renewal every 10 years",
      "National AI Charter Authority: a fee-funded prudential regulator with a director, federal testing, inspectors with immediate access, and a bipartisan State Attorney General Advisory Council",
      "Immediate shutdown of dangerous rogue models and of new training on surveillance data or stolen content",
      "No release of high-risk systems without federal approval after testing in isolated government facilities; surprise red-teaming by government and certified nonprofits after launch",
      "Mandated kill switch and emergency shutdown capability that federal safety inspectors can trigger directly",
      "Duty of care on companies and executives; public benefit over profit; independent Chief Safety Officer; board seats for a safety specialist, a union representative, and a public-interest advocate",
      "Mandatory union recognition, caps on executive incentive pay, no golden parachutes, and clawbacks after safety incidents",
      "Structural separation: no participation in search or social media, no ownership of both AI infrastructure and AI systems, no ownership of non-AI companies",
      "Bans on surveillance-based training, unauthorized use of copyrighted work and likeness, systems that evade human control, catastrophic CBRN and infrastructure risks, and AI replacement of licensed professionals and human care providers",
      "Monopoly Data Tax and a tax on executive pay fund an AI Public Fund, paid out to all Americans as AI Bonds",
      "Strict liability with mandatory insurance; joint liability with commercial clients; personal civil and criminal liability for executives who sign false quarterly certifications or recklessly deploy dangerous AI",
      "Charter suspension, a 'corporate death penalty' for repeat offenders, a private right of action, and concurrent state enforcement with no preemption of stronger state law",
    ],
    regulatoryPhilosophy:
      "Make operating an AI company a privilege the public grants on its own terms. Where most proposals regulate a model, a risk, or a harm, Jayapal regulates the firm: its structure, its governance, its markets, and its right to exist. The bank-charter analogy is deliberate — prudential supervision, safety and soundness, and the separation of banking from commerce — and the framework layers onto it the pre-release approval used for nuclear materials and dangerous weapons. It treats safety, privacy, labor, and monopoly as one problem rooted in business models, and argues that addressing them one bill at a time is what has let the industry divide its opponents.",
    strengths: [
      "The most complete answer on the map to the question of who can stop a model: pre-release federal approval, government-run testing, surprise red-teaming, and a kill switch inspectors can pull",
      "Certifications signed by executives under penalty of perjury, with personal criminal liability and no indemnification, put individual accountability behind the safety claims",
      "Structural separation between AI infrastructure and AI systems is the only proposal on the map that addresses vertical integration across the industry's layers",
      "Treats labor, privacy, competition, and safety as one regime, closing the gaps that single-issue bills leave between them",
      "Preserves state enforcement and stronger state law, with a role for state attorneys general in the Authority itself",
    ],
    weaknesses: [
      "A framework, not legislative text: the thresholds for 'high-risk' and 'dangerous capabilities', the testing standards, and the tax base are all undefined",
      "Congressional approval for every company valued at $1B or more would put chartering decisions for dozens of firms into the political process",
      "Several bans — on training with surveillance data, on unauthorized copyrighted content, on systems that replace licensed professionals — would, read literally, prohibit most existing frontier models and many existing products",
      "The ban on owning both infrastructure and systems would require the breakup of Google, Microsoft, Amazon, and Meta's AI businesses, which no coalition in Congress is close to supporting",
      "Its scope makes it a statement of a destination rather than a near-term vehicle",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "primary",
        hyperscalers: "primary",
        chips: "secondary",
      },
      base: "Every company operating in AI in the United States, chartered and supervised as a firm",
      note:
        "The only item on the map that falls on every layer by design. The charter requirement and conduct bans reach every AI company, from frontier labs to app developers. Structural separation hits the hyperscalers hardest: they could own AI infrastructure or AI systems, but not both, and could not stay in search or social media. Chipmakers are reached as infrastructure owners barred from controlling the models that depend on them.",
    },
    contrast: {
      slug: "khanna",
      title: "Two progressive blueprints for an AI regulator",
      body: "Khanna and Jayapal both want a new federal agency, a tax on concentrated AI wealth, and a share of the gains for workers. Khanna models his agency on the NRC and the FAA — a technical safety regulator alongside a wealth tax and a workforce administration. Jayapal models hers on bank supervision and goes further on structure: every company needs a charter, the largest need Congress's approval, and the charter dictates board composition, union recognition, which markets a company may enter, and whether it may exist at all. Khanna's program regulates what AI companies do; Jayapal's regulates what they are.",
    },
    chartPositions: {
      "enforcement-scope": { x: 95, y: 98 },
      "prevention-authority": { x: 90, y: 95 },
      "innovation-worker": { x: 92, y: 8 },
      "preemption-obligations": { x: 98, y: 3 },
    },
  },
  {
    slug: "cn-ai-law",
    name: "China — Artificial Intelligence Law of the People's Republic of China (Draft)",
    shortName: "China's draft AI Law",
    sponsor: "State Council of the People's Republic of China, before the NPC Standing Committee",
    year: "2026",
    introduced: "2026-12-28",
    instrument: "draft-bill",
    country: "China",
    formLabel: "Draft national law (China)",
    sources: [
      {
        label: "Draft text as released for comment (Chinese, PDF; NPC Observer's copy of the NPC file)",
        url: "https://npcobserver.com/wp-content/uploads/2026/12/Artificial-Intelligence-Law-Draft.pdf",
        kind: "text",
      },
      {
        label: "Draft text on Wikisource (Chinese)",
        url: "https://zh.wikisource.org/wiki/中华人民共和国人工智能法（草案）",
        kind: "text",
      },
      {
        label: "NPC Observer: China solicits public comment on draft AI Law, with the State Council's explanation (Dec 31, 2026)",
        url: "https://npcobserver.com/2026/12/31/china-ai-law-draft-npc/",
        kind: "reporting",
      },
      {
        label: "Xinhua report on the first reading, reprinted by the Ministry of Justice (Chinese, Dec 28, 2026)",
        url: "https://legalinfo.moj.gov.cn/pub/sfbzhfx/zhfxfzzx/fzzxyw/202612/t20261228_543518.html",
        kind: "reporting",
      },
    ],
    themes: ["frontier-safety", "economic", "child-safety", "rights"],
    oversight: "intervention",
    preemption: "not-applicable",
    color: "#a16207",
    primaryFrame: "Comprehensive national law: promotion plus tiered safety duties",
    oneLiner:
      "China's first national AI statute in draft: state support for the industry, safety and content duties for every provider, and the heaviest duties for 'critical AI' that regulators designate.",
    summary:
      "Submitted by the State Council and given a first reading by the Standing Committee of the National People's Congress on December 28, 2026, the draft would be China's first national law devoted to AI. The Standing Committee released it for public comment from December 31, 2026 to January 29, 2027; a first reading is the start of deliberation, not adoption. It is included here for comparison with the U.S. proposals. Its 81 articles in six chapters pair an industrial policy, covering research, compute, data, talent, finance, standards, and supply chains, with duties on anyone who develops, provides, or uses AI in China or provides it into China from abroad. Every developer and provider must take security measures, guard against algorithmic discrimination, protect personal information, prevent prohibited content, label AI-generated content, and report security incidents; providers must also explain what a system does and its risks, keep logs, and assess their own safeguards before releasing or significantly updating a system. Developers and providers must take 'strict measures' against extreme risks: loss of control such as autonomous escape or manipulation of humans, the spread of chemical, biological, radiological, and nuclear controlled items, and highly autonomous cyberattacks. The heaviest duties fall on 'critical AI', which the Cyberspace Administration of China (CAC) and the National Development and Reform Commission designate by a system's importance, autonomy, and potential for harm. Its providers need a security management body and officer, human supervision and intervention, and safety testing and an impact assessment before launch or a major upgrade, reported to the CAC or other regulators. In a major incident, authorities could halt a system, suspend functions, or restrict access under an emergency plan approved by the State Council. Companies face fines of up to ¥10 million in especially serious cases, along with orders to suspend business or to shut down or destroy the AI. The draft also sets rules few U.S. proposals touch: AI outputs belong to the user unless law or contract says otherwise, statements made through an AI agent bind the person using it, open-source developers are shielded from tort liability except for intent or gross negligence, and authorities may take countermeasures against countries that impose discriminatory AI restrictions on China.",
    keyProvisions: [
      "Applies to developing, providing, and using AI in China, to providers abroad who offer AI into China, and to activity abroad that harms China's national security or public interest or the rights of people and organizations in China (Art. 3)",
      "A national AI coordination mechanism; AI activities must uphold core socialist values and keep AI 'always under human control' (Arts. 5, 8)",
      "Industrial policy: state planning, basic research, a national compute layout coordinated with energy and water, data property and trading rules, AI education, finance, standards, and supply-chain resilience (Arts. 11–20)",
      "Lawfully obtained data may be used for training, but copyright law applies to works; rights in AI outputs follow law or contract, and otherwise belong to the user (Arts. 25–26)",
      "Statements made through an AI agent in civil matters are treated as the user's own unless contrary evidence suffices to rebut it (Art. 27)",
      "Minors' modes or other protections and no inducing addiction; equal employment, pay, and rest for workers, and providers and users must not harm workers' rights through algorithms; monitoring of AI's employment effects (Arts. 31, 33–34)",
      "General duties on developers and providers: security measures, anti-discrimination, personal-data rights with alternatives such as limiting outputs or updating parameters where a request cannot be met, labeling of generated content, and incident reports to regulators; providers also disclose functions, limits, and risks and keep logs (Arts. 38–42, 45, 48)",
      "AI-based network services with public-opinion attributes or social-mobilization capacity need a strict security assessment and regulatory filing; generated content may not endanger national security, subvert state power or the socialist system, or spread false information that disrupts economic and social order (Arts. 43, 45)",
      "AI agents: clear notice of authorization scope and risk to users, a ban on unlawful operations, and added safety duties for agents that act with high autonomy in the physical world, in public places, homes, and workplaces (Art. 47)",
      "'Strict measures' against extreme risks: loss of control such as autonomous escape and manipulating humans, proliferation of CBRN controlled items, and highly autonomous cyberattacks; providers self-assess safeguards before release or a major update (Arts. 52–53)",
      "Critical AI, general-purpose or sector-specific, designated by the CAC and NDRC: security body and officer, human supervision and intervention, pre-launch safety testing and impact assessment reported to regulators, training, and 30 days' public notice before ending service; the assessment covers the effectiveness of human oversight and emergency shutdown (Arts. 55–57)",
      "Regulators may summon executives, question, inspect on site, run technical tests, and order reports; national security review; in a major incident, authorities may halt systems, suspend functions, or restrict user access under a State Council-approved emergency plan (Arts. 61–64)",
      "International cooperation through the UN and the World AI Cooperation Organization; export controls on AI technology; countermeasures against discriminatory AI restrictions on China and against foreign providers who break the law (Arts. 65–71)",
      "Open-source developers who release models or components free under license and disclose their functions and safety risks are not liable in tort for others' use, except for intent or gross negligence (Art. 74)",
      "Penalties for breaching core safety duties: warnings, fines up to ¥500,000, rising to ¥2M–10M in especially serious cases with personal fines up to ¥1M, and orders to delete data, suspend business, close an app, shut down or destroy the AI, or revoke a license; separate penalties for incident-reporting failures and police fines and detention for attacks on AI systems (Arts. 75–77)",
    ],
    regulatoryPhilosophy:
      "Development and security together. The State Council's explanation describes the draft as a basic framework that leaves room for each sector and adapts as the technology changes, and the text works that way: much of it says what 'the state supports', and many binding duties defer to 'relevant national provisions' that regulators will write. Tiering is by designation rather than by a compute or revenue threshold, so regulators decide which systems carry the heaviest duties. Safety and political control share one instrument: the chapter that addresses loss of control and CBRN risk also requires AI to uphold core socialist values and bars content that subverts state power. The draft treats AI as an industry to be built as much as a risk to be managed, and treats access to China's market as conditional on following its rules.",
    strengths: [
      "Writes loss of control, CBRN proliferation, and autonomous cyberattacks into statute as risks every developer and provider must guard against, not only the largest",
      "Pre-release self-assessment applies to every provider, with a heavier tier of testing and reporting for critical AI whose impact assessment must cover human oversight and emergency shutdown",
      "Gives regulators an express power to halt a system or restrict access in a major incident, which most U.S. proposals do not create",
      "Practical rules on questions U.S. bills mostly leave open: who owns AI outputs, when an agent's statements bind its user, and what a developer must do when it cannot delete personal data from a trained model",
      "The open-source safe harbor is conditioned on disclosing a model's functions and safety risks, and does not cover intent or gross negligence",
      "Treats development, safety, minors, workers, and international cooperation in one law rather than a series of bills",
    ],
    weaknesses: [
      "Which systems count as critical AI is left to the CAC and NDRC, with no threshold in the text, so the reach of the heaviest duties is unknown",
      "The extreme-risk duty requires 'strict measures' without defining them, and no one outside the developer checks; pre-launch test results go to regulators, not the public",
      "Joins safety to political content control: core socialist values and bans on content that subverts state power or spreads 'false information' apply to every developer and provider, and the broad terms leave wide discretion to regulators",
      "Much of the text is promotional or defers to implementing rules not yet written, so the obligations depend on what regulators issue later",
      "Fines top out at ¥10 million for a company even in especially serious cases, small for the largest developers, though suspension, closure, and destroying the AI are also available",
      "Extraterritorial reach and countermeasure powers give authorities broad discretion over foreign providers and governments, with few limits in the text",
    ],
    layers: {
      incidence: {
        frontier: "primary",
        apps: "primary",
        hyperscalers: "secondary",
        chips: "indirect",
      },
      base: "Every developer and provider of AI in China, or offering AI into China; the heaviest duties fall on providers of critical AI that regulators designate",
      note:
        "Duties attach to roles, developer, provider, and user, rather than to a compute or revenue threshold, so model labs and the companies building products on them both carry the general duties, and providers of agents and content services carry specific ones. General-purpose critical AI, which the text describes as foundational systems that can be integrated into downstream applications, adds the heaviest tier for the largest model providers. Platforms that provide supporting services must set and enforce platform rules, and compute is shaped by state planning rather than regulated directly. The chip layer is reached through supply-chain policy and export controls rather than duties.",
    },
    chartPositions: {
      "enforcement-scope": { x: 85, y: 80 },
      "prevention-authority": { x: 95, y: 68 },
      "innovation-worker": { x: 45, y: 88 },
      "preemption-obligations": { x: 72, y: 12 },
    },
    contrast: {
      slug: "intl-ai-safety-act",
      title: "The other side of the table",
      body: "The International AI Safety Act would have the State Department seek talks with China on testing, auditing, incident notification, and verification, focused on loss of control, CBRN weapons, and cybersecurity. China's draft names the same three risks as duties for its own developers and requires incident reports to regulators, and it commits China to international cooperation through the UN and the World AI Cooperation Organization. What it lacks is the piece the U.S. bill puts at the center: no one outside the developer verifies compliance, and test results go to regulators rather than the public. It also authorizes countermeasures against countries that impose discriminatory AI restrictions on China, a provision that could be invoked against U.S. export controls.",
    },
  },
];
