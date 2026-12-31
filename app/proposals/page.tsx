import { proposals } from "@/data/proposals";
import { ProposalList } from "@/components/proposal-list";
import { SectionHeading } from "@/components/section-heading";
import { monthValue } from "@/data/trends";

/** Most recent first; ties keep their order in the data file. */
const byRecent = [...proposals].sort(
  (a, b) => monthValue(b.introduced) - monthValue(a.introduced),
);

const usCount = proposals.filter((p) => !p.country).length;

export default function ProposalsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <SectionHeading
        title="All Proposals"
        subtitle={`${usCount} approaches to governing AI in the United States, and China’s draft AI Law for comparison`}
      />
      <ProposalList proposals={byRecent} />
    </div>
  );
}
