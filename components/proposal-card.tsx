import Link from "next/link";
import type { Proposal } from "@/lib/types";
import { formatIntroduced, instrumentMeta } from "@/data/trends";

export function ProposalCard({ proposal }: { proposal: Proposal }) {
  return (
    <Link
      href={`/proposals/${proposal.slug}`}
      className="block rounded-lg border border-[#e7e5e4] bg-white p-5 transition-shadow hover:shadow-md"
    >
      <h3
        className="text-lg font-semibold leading-snug text-stone-900"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        {proposal.name}
      </h3>
      <p className="mt-1 text-xs leading-relaxed text-[#78716c]">
        {proposal.formLabel ?? instrumentMeta[proposal.instrument].label} ·{" "}
        {formatIntroduced(proposal.introduced)} · {proposal.sponsor}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-stone-600">
        {proposal.oneLiner}
      </p>
    </Link>
  );
}
