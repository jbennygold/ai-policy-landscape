"use client";

import { useState } from "react";
import type { Proposal } from "@/lib/types";
import { statusOf, type CompareStatus } from "@/data/compare";
import { ProposalCard } from "@/components/proposal-card";
import { StatusFilter } from "@/components/status-filter";

export function ProposalList({ proposals }: { proposals: Proposal[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<CompareStatus | "all">("all");

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const visible = proposals.filter((p) => {
    if (status !== "all" && statusOf[p.instrument] !== status) return false;
    const text =
      `${p.name} ${p.shortName} ${p.sponsor} ${p.oneLiner}`.toLowerCase();
    return words.every((w) => text.includes(w));
  });

  return (
    <div>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search proposals"
        placeholder="Search by name, sponsor, or topic"
        className="mb-3 w-full max-w-md rounded-md border border-stone-300 bg-white px-3 py-2 text-base text-stone-900 placeholder:text-stone-500 sm:text-sm"
      />
      <StatusFilter value={status} onChange={setStatus} />
      <p role="status" className="mt-4 text-sm text-[#78716c]">
        {visible.length === 0
          ? "No proposals match."
          : `${visible.length} ${visible.length === 1 ? "proposal" : "proposals"}, newest first`}
      </p>
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        {visible.map((p) => (
          <ProposalCard key={p.slug} proposal={p} />
        ))}
      </div>
    </div>
  );
}
