import type { GapTopic } from "@/lib/types";

export const gaps: GapTopic[] = [
  {
    title: "Open-source AI governance",
    description:
      "Most proposals focus on large commercial developers. Open-weight models get only scattered treatment — Cantwell calls for open-source standards, the SAFE AI Act sets release thresholds and a longer notice period for irreversible weight releases, Casar's tax reaches companies that modify open-weight models, California's plan applies verification but not shutdown duties to them, and Virginia's agenda would make it a crime to strip a model's safeguards to further a criminal or terrorist plot. The TRACE Act is the first bill aimed at the distribution of open weights itself, requiring identity registration to download them, but only for models from foreign adversaries, and the Banks–Kim visibility bill expressly leaves open-weight models outside its reach. No proposal works through the different risk profile and enforcement problem they present; the Open Weights page compares how each one treats them.",
  },
  {
    title: "International coordination",
    description:
      "Most proposals reference international cooperation without building it. Two take it further. Cantwell's framework calls for allied standards alignment, leadership in ISO/IEC standards bodies, allied incident sharing, and a crisis channel with China. The International AI Safety Act would direct the State Department to seek talks with China on verifiable safety standards and a hotline, and fund work on common testing methods, but it cannot require an agreement and does not say how compliance would be verified. GAAIA would build international coalitions that exclude China unless it meets its World Trade Organization commitments, and the Sanders–Casar bill makes preventing superintelligence anywhere in the world U.S. policy, through agreements and export controls, without saying how. No proposal establishes a mechanism for aligning U.S. AI governance with the EU, UK, or multilateral regimes. China's draft AI Law, included here for comparison, shows what the other side brings: a chapter on international cooperation through the UN and the World AI Cooperation Organization, and a power to take countermeasures against countries that impose discriminatory AI restrictions on China.",
  },
  {
    title: "Algorithmic accountability in government",
    description:
      "The Blackburn draft's Title XVI addresses agency use of AI, Cantwell's framework calls for human oversight and recourse in consequential decisions, and the White House framework preserves states' authority over their own use of AI. The specific governance of AI in law enforcement, benefits administration, and other high-stakes government contexts remains underdeveloped.",
  },
  {
    title: "Environmental impact",
    description:
      "Environmental costs are addressed almost entirely at the data center, and mostly through disclosure. Warner's agenda, Kelly's roadmap, Sanders' moratorium bill, and the Pennsylvania order require or call for reporting on energy and water use; Virginia's order starts work on noise and cooling-water rules and a review of the combined emissions of backup generators; Khanna's resolution and Sanders' bill would condition new facilities on clean energy and environmental protection. Only Sanders would halt the buildout outright. The White House framework addresses energy through the lens of ratepayer protection but not environmental sustainability, and no proposal addresses the emissions or water use of training and inference as such.",
  },
  {
    title: "Training compute and the chip layer",
    description:
      "No proposal taxes training compute specifically, which is the one instrument that would fall on the frontier layer alone. Little reaches the chip layer: export controls, framed as national security rather than revenue, and indirect effects from capital taxation, structural separation, or a halt to the buildout. The largest single concentration of AI wealth is taxed by no economic proposal in circulation.",
  },
  {
    title: "Concentration and competition",
    description:
      "Jayapal would bar one company from owning both AI infrastructure and AI systems, Sanders has said OpenAI should be broken up, CHT calls for upgraded antitrust enforcement, and Warner's AI AGENT Act addresses platform gatekeeping of AI agents. The frontier-safety bills, which would govern the handful of firms that control compute, data, and talent, say nothing about the competitive dynamics their own thresholds help entrench.",
  },
];
