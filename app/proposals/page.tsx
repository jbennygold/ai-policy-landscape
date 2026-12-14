import { proposals } from "@/data/proposals";
import { ProposalCard } from "@/components/proposal-card";
import { SectionHeading } from "@/components/section-heading";
import { monthValue } from "@/data/trends";

/** Most recent first; ties keep their order in the data file. */
const byRecent = [...proposals].sort(
  (a, b) => monthValue(b.introduced) - monthValue(a.introduced),
);

export default function ProposalsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <SectionHeading
        title="All Proposals"
        subtitle={`${proposals.length} approaches to governing AI in the United States`}
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {byRecent.map((p) => (
          <ProposalCard key={p.slug} proposal={p} />
        ))}
      </div>
    </div>
  );
}
