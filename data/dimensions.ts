import type { Dimension } from "@/lib/types";

export const dimensions: Dimension[] = [
  {
    slug: "governance-structure",
    title: "Governance Structure",
    subtitle:
      "Who regulates AI, through what institutions, and with what enforcement tools",
    content: `The proposals diverge sharply on who should regulate AI and through what mechanisms. The White House framework rejects any new federal rulemaking body. The Blackburn draft relies on existing agencies (FTC, NIST, DOL) plus a mandatory evaluation program at the Department of Energy. The frontier bills build new offices inside Commerce: an Under Secretary for AI Security in the FRONTIER Act, a Safety Board in Warner's S. 5576, and in the SAFE AI Act a rebuilt CAISI with resident examiners at every developer, and in Kelly's Examiner Act a permanent examination team from the Bureau of Industry and Security at every developer above 10^26 operations. Khanna, Jayapal, and Sanders and Casar go furthest: Khanna proposes a new federal AI agency, Jayapal a chartering authority, and Sanders and Casar a cabinet-level Department of Artificial Intelligence that charters developers and approves every advanced model before release. Kelly's Horizon Fund is a funding mechanism rather than a regulator, and New York's RAISE Act is the one state law that creates a standing oversight office.

The White House leans voluntary with targeted mandates, mostly on child safety. Blackburn, despite deregulatory framing, creates substantial mandatory obligations. OpenAI moved from federal testing as an alternative to state law toward calling for mandatory national regulation. State laws (CA, NY, IL) create mandatory disclosure and incident reporting, and the governors of Virginia and New Jersey have proposed going further, with emergency powers over dangerous models. Sanders, Khanna, Casar, and Gallego all call for mandatory economic mechanisms.

Enforcement density now peaks in the federal frontier texts: the SAFE AI Act's tiered daily penalties, adequacy halts, and emergency orders; the FRONTIER Act's $10 million-a-day emergency-order penalties and criminal sanctions; and Jayapal's corporate death penalty. Blackburn layers FTC, state AG, and private enforcement. California's SB 53 and New York's RAISE Act both rely on Attorney General civil penalties, capped at $1 million per violation, or $3 million for repeat violations in New York.`,
    keyQuestions: [
      "Should the U.S. create a new federal AI regulatory body, or distribute authority across existing agencies?",
      "What role should state attorneys general play in enforcement when federal preemption is on the table?",
      "Can voluntary commitments and transparency requirements substitute for mandatory compliance regimes?",
    ],
  },
  {
    slug: "scope-and-application",
    title: "Scope and Application",
    subtitle:
      "What gets regulated, how thresholds are defined, and when intervention occurs",
    content: `The proposals that regulate AI models focus on "frontier" or advanced systems, but define the threshold differently. California, New York, and Illinois cover developers that trained a model above 10^26 operations and reserve their heaviest duties for those above $500M in revenue; California's AB 1 would move the state to 10^25 operations or a dangerous capability at any compute, with its heaviest duties above $100M in frontier R&D spending, and SB 27 would also lower the threshold to 10^25 while adding a top tier above $1B in frontier R&D spending. The federal texts have moved toward compute and spending tests: 10^25 operations in Anthropic's draft, the RSI Safety Act, and FRONTIER 2.0; $100M in training spend in the SAFE AI Act, ARI's blueprint, and the RSI Safety Act. The Blackburn draft uses FTC thresholds ($500M revenue or data on more than 1M people) for its chatbot rules and 10^26 operations for its evaluation program. Other proposals regulate something other than models: Sanders' moratorium and the governors' orders apply to data centers, and the tax proposals to AI revenue, tokens, or profits.

The pre-deployment vs. post-deployment question is one of the sharpest divides. California's SB 1047 attempted pre-deployment rules but was vetoed; SB 53 retreated to transparency and incident reporting. Since then, pre-deployment tools have returned at the federal level: Blackburn bars deployment by developers that skip its DOE evaluation program, Cantwell would bar release until an independent audit passes, Jayapal would require federal approval after government testing, and SAFE imposes notice periods during which CAISI evaluates. California's AB 1 would bring pre-deployment rules back to the state that vetoed SB 1047: no frontier model could be used or released until a state-assigned evaluator had tested it. Sanders' moratorium stops the infrastructure itself, and his bill with Casar stops all training above 10^25 operations until a new department can approve models before release. The White House framework leans post-deployment (enforcement of existing laws).

Most proposals are horizontal, applying across sectors. Kelly's later NDAA amendment requiring human responsibility for AI in uses of force is a notable sector-specific exception, and his December 2026 Defense AI Accountability Act goes further, barring the Pentagon from fielding AI in high-risk missions without an approved safety case. The Blackburn bill includes sector-specific provisions for children's platforms alongside horizontal obligations.`,
    keyQuestions: [
      "Is a revenue-based threshold (like $500M) the right way to identify which AI systems require governance, or does it miss important risks?",
      "Should regulation focus on pre-deployment prevention or post-deployment accountability?",
    ],
  },
  {
    slug: "political-positioning",
    title: "Political Positioning",
    subtitle:
      "Partisan dynamics, coalition possibilities, and competing theories of the problem",
    content: `The White House and OpenAI positions are explicitly innovation-friendly, though both support some safety requirements. Among the economic proposals, Sanders is the most precautionary, and Jayapal's charter would subject AI companies to the most direct federal control. Khanna occupies a middle ground, and Kelly tilts toward managed innovation with redistribution. OpenAI's position is the most explicit industry voice, while the White House framework aligns closely with industry preferences on preemption and light regulation. Sanders and Khanna represent civil-society and labor perspectives. Kelly bridges these, proposing industry-funded mechanisms.

The deepest divide is on preemption scope. The White House wants states barred from regulating AI development. Blackburn's draft, despite its billing, preempts only conflicting state law. OpenAI and Anthropic support preemption only in exchange for a strong federal framework. The newest frontier texts — the SAFE AI Act, FRONTIER 2.0, and California's plan — set a federal floor instead. California, New York, and Illinois are asserting state authority while signaling willingness to defer to equivalent federal standards, and in December 2026 five Democratic governors called for coordinated state action if Washington does not lead. Khanna and Jayapal oppose federal preemption outright, and CHT criticizes industry's push for it.

Despite sharp disagreements, areas of convergence exist across the political spectrum. Most frontier-safety proposals start from the same skeleton of frameworks, release reports, and incident reporting. Child safety is the area of greatest bipartisan alignment and the most likely candidate for near-term legislation. Transparency and disclosure have value across even the lightest-touch proposals. The proposals that address the economy agree that workforce disruption needs a response, though they disagree on mechanism: reporting vs. redistribution vs. public jobs vs. structural intervention. Democrats' capture of both chambers in November 2026 shifts which of these coalitions controls the agenda in 2027.`,
    keyQuestions: [
      "Can a bipartisan coalition form around child safety and transparency while deferring harder questions about preemption and liability?",
      "Does the Blackburn bill's combination of deregulatory branding and regulatory density represent a viable political template?",
      "Is industry-funded redistribution (Kelly's Horizon Fund model) a politically feasible alternative to both laissez-faire and structural intervention?",
    ],
  },
  {
    slug: "industry-layers",
    title: "Industry Layers",
    subtitle:
      "Which layer of the AI industry actually bears the cost of each proposal",
    content: `Washington processes AI as one industry with one set of asks. It isn't one industry. There are at least four — the frontier that sells capability, the apps that sell workflow and buy inference, the hyperscalers that sell capacity, and the chips that sell the silicon underneath all of it. Their interests are diverging fast, and every policy on the table picks among them whether or not anyone says so.

The method is to place a company by where its revenue comes from, not by what it says it is building. The gap between the two is often large. xAI presents as a frontier lab and is understood in Washington as a peer to OpenAI and Anthropic, but its disclosed revenue comes substantially from renting Colossus capacity to Anthropic — a competitor's frontier lab as its anchor tenant. Google's capital is visibly moving from capability toward capacity, with third-party AI cloud revenue and TPU sales projected far above Gemini's. When these companies lobby, the income statement is talking, not the mission statement.

Once the layers are visible, positions that read as philosophy resolve into positioning. An argument that closed frontier leads are dangerous tends to come from a company without one. An argument that copying frontier models is dangerous tends to come from a company with one. Both risks are real; each happens to be the risk that would damage the arguer's employer. The same pattern runs through open weights, distillation, export controls, and datacenter siting, where identical patriotic vocabulary is used by layers in direct opposition — the chip layer's China argument opposes the export controls that the frontier layer's China argument demands.

Taxation is where the layer differences stop being rhetorical. Nearly every economic proposal on the map agrees on the spending side: money should reach displaced workers. The disagreement is almost entirely about the tax base, and the base is the whole policy. A tax on tokens consumed sounds like a tax on AI companies but is a tax on AI buyers, landing on the app layer and its enterprise customers while leaving frontier training compute untouched — a tax on diffusion, which sits awkwardly against the argument that diffusion is where the economic gains come from. A change to capital treatment lands on whoever owns the machines, which means the hyperscalers. Claims on enterprise value, such as Bores's warrants and Sanders's public equity stake, are the most direct instruments aimed at the frontier, alongside Kelly's excess-profits tax. Kelly's 2025 roadmap named a payer without naming a base; his 2026 bill answers by taxing three bases at once, spreading the bill across layers.

Two absences are as informative as anything on the matrix. No proposal taxes training compute specifically, which is the one instrument that would fall on the frontier layer alone. And little reaches the chip layer: export controls, framed as national security rather than revenue, and indirect effects from capital taxation, structural separation, or a halt to the buildout. No proposal taxes it. The largest single concentration of AI wealth is the least exposed to every economic proposal in circulation.

The sharpest coalition line is not open versus closed. It is whether a company sells capability or sells capacity, because those two want opposite things from time. Capability wants speed. Capacity wants predictability and a contract long enough to underwrite the build. Chips want volume and are agnostic about who supplies it, which makes them a free agent in every fight.`,
    keyQuestions: [
      "What is the base? For any proposal that assesses the AI industry, the answer names the layer being asked to pay — and the sponsor may not have decided yet.",
      "Does the sponsor's understanding of a company match its revenue mix, or its mission statement? xAI and Google show how fast those diverge.",
      "If the gains from AI should flow to every American, which layer is the transfer drawn from — and why is the chip layer, the largest concentration of AI wealth, taxed by none of it?",
      "Is a token tax a tax on AI companies or a tax on AI adoption, given that its incidence lands on buyers rather than developers?",
    ],
  },
];
