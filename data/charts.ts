import type { Chart2x2 } from "@/lib/types";

export const charts: Chart2x2[] = [
  {
    slug: "enforcement-scope",
    title: "Enforcement Mechanism vs. Regulatory Scope",
    xAxisLabel: "Regulatory Scope",
    yAxisLabel: "Enforcement Mechanism",
    xLow: "Narrow Scope (AI-specific)",
    xHigh: "Broad Scope (Economy-wide)",
    yLow: "Voluntary / Industry-led",
    yHigh: "Mandatory / Government-enforced",
    readingNote:
      "Most of the map sits on the left: the frontier-safety bills and state laws are narrow in scope but mandatory, clustering in the upper-left, from SB 53, RAISE, and California's AB 1 and SB 27 to the FRONTIER Act, the SAFE AI Act, Kelly's examiner package, the Banks–Kim visibility bill, the Kill Switch Act, and the TRACE Act, with the Sanders–Casar superintelligence ban at the top. The December frameworks from New Jersey's governor and from five governors jointly sit there too, on what they would require rather than on anything yet in force, and Virginia's agenda sits further right because it also covers wages, prices, and gambling. The upper-right holds proposals that are both mandatory and economy-wide: Blackburn's 17-title draft, Warner's agenda, Cantwell's framework, Kelly's AI taxes, and the economic programs of Sanders, Khanna, Casar, Gallego, and CHT, with Jayapal's charter at the extreme. The lower-left is the voluntary, narrow corner: the White House framework, executive order, and accord, and OpenAI's December 2025 Lehane post, one of whose paths rested on voluntary testing. The International AI Safety Act is there for a different reason: it directs the State Department to seek talks and requires nothing of developers. Bores's AI Dividend sits lower-right: broad economic scope, but proposed rather than legislated. OpenAI's Industrial Policy document lands near the center — economy-wide in scope, with mostly exploratory mechanisms. China's draft AI Law, included for comparison, sits in the upper-right: a single statute that covers industrial policy, safety, content, minors, and workers, with mandatory duties for every provider, though much of its development chapter is promotional.",
  },
  {
    slug: "prevention-authority",
    title: "Prevention vs. Liability & Regulatory Authority",
    xAxisLabel: "Regulatory Authority",
    yAxisLabel: "Intervention Timing",
    xLow: "State-led Authority",
    xHigh: "Federal-led Authority",
    yLow: "Liability / Post-hoc",
    yHigh: "Prevention / Pre-deployment",
    readingNote:
      "Federal and prevention-first (upper-right) is now the crowded quadrant. Most federal frontier proposals — the FRONTIER Act, the SAFE AI Act, Kelly's examiner package, the Banks–Kim visibility bill, the Senate draft, Warner's S. 5576, ARI's blueprint, and the industry blueprints — pair federal authority with pre-deployment tools, with Cantwell's audit gate, Jayapal's federal approval, and the Sanders–Casar development pause at the top. The International AI Safety Act is there as well, though it seeks prevention through an agreement with China rather than a domestic gate. Sanders sits there too, because his moratorium lasts until federal pre-release approval of AI products is law. The upper-left holds state-led prevention: California's executive order, plan, and AB 1, which would give the state an emergency brake, with AB 1 also holding every release until a state-assigned evaluator has tested the model, and SB 27, which would cap the share of compute the largest labs spend on capabilities research, the frameworks from New Jersey and the five governors, which call for testing before release, Virginia's agenda, which would let the governor restrict compute in an emergency, and the data center measures of Pennsylvania, Texas, Virginia, and Khanna's resolution, which act before construction or connection. The lower-right is federal but after the fact: the White House framework and executive order, the liability bills (CLAIM, Hawley–Murphy), the tax-and-jobs proposals, the RSI Safety Act's reporting, the Kill Switch Act, whose emergency orders follow a covered incident, and the TRACE Act, whose download registry identifies users for investigators after the fact. The signed state laws (SB 53, RAISE, SB 315) sit lower-left: state-led, relying on disclosure and incident reporting rather than pre-deployment gates. China's draft AI Law sits at the national end with prevention tools, self-assessment before release, pre-launch testing reported to regulators for critical AI, and power to halt a system in a major incident; China has no state-federal split, so the axis measures only that authority is national.",
  },
  {
    slug: "innovation-worker",
    title: "Innovation Priority vs. Worker Protection",
    xAxisLabel: "Worker / Distributional Priority",
    yAxisLabel: "Innovation Priority",
    xLow: "Low Worker Priority",
    xHigh: "High Worker Priority",
    yLow: "Low Innovation Priority",
    yHigh: "High Innovation Priority",
    readingNote:
      "The upper-left — high innovation priority, little distributional focus — is where most of the map sits: the White House documents, OpenAI's Lehane post and Blueprint, and nearly every frontier-safety bill, which say little or nothing about workers. The upper-right holds proposals that treat AI as an opportunity requiring redistribution: Kelly's Horizon Fund, Warner's agenda, OpenAI's Industrial Policy document, GAAIA's workforce title, and Bores's AI Dividend. The lower-right is where innovation concerns are subordinated to workers and communities: Sanders, Khanna, Casar, Gallego, CHT, Jayapal's charter, and Khanna's Data Center Bill of Rights. The lower-left holds narrow security and liability bills — Warner's S. 5576, Hawley–Murphy, the CLAIM Act, and the TRACE Act — that take no strong position on either, along with the New Jersey and five-governor frameworks. Virginia's agenda and its data center order sit nearer the middle, with some provisions for workers. The Sanders–Casar superintelligence ban sits at the bottom of that corner for the opposite reason: it subordinates innovation entirely to safety and says nothing about workers. China's draft AI Law sits high on innovation, since its development chapter, a third of the text, is about building the industry, and in the middle on workers, with equal-employment protections, a duty not to harm workers through algorithms, and employment monitoring but no funds or taxes.",
  },
  {
    slug: "preemption-obligations",
    title: "Pre-deployment Obligations vs. Federal Preemption",
    xAxisLabel: "Strength of New Obligations",
    yAxisLabel: "Federal Preemption Stance",
    xLow: "Weak Obligations",
    xHigh: "Strong Obligations",
    yLow: "Weak Preemption",
    yHigh: "Strong Preemption",
    readingNote:
      "Most proposals sit in the lower-right: strong new obligations without preemption. That includes the state laws, California's plan, AB 1, and SB 27, the SAFE AI Act and ARI's blueprint (which preserve stronger state law), Kelly's examiner package, the Banks–Kim visibility bill, the Sanders–Casar superintelligence ban, Cantwell, Warner, the economic programs, and the proposals of Virginia's and New Jersey's governors and the five governors jointly. The upper-right is the bargain the earlier federal frontier texts struck — strong obligations in exchange for displacing state frontier-safety rules: the FRONTIER Act as introduced, the Thune–Klobuchar draft, Anthropic's framework and draft bill, and OpenAI's Blueprint. The FRONTIER Act's 2.0 draft has since abandoned that trade for a floor. The upper-left (strong preemption, weak obligations) is the White House framework, with OpenAI's Lehane post below it. Blackburn's draft shows that a bill can be heavy on obligations and light on preemption: it preserves generally applicable state law and preempts only conflicts. The lower-left holds measures that do little of either, such as the White House executive orders, the Texas and Virginia data center measures, the RSI Safety Act's reporting regime, the TRACE Act's download registry, and the International AI Safety Act, which puts no obligations on developers. China's draft AI Law sits low with the state measures because U.S. preemption does not apply to it; its obligations are strong on paper, though many depend on implementing rules.",
  },
];
