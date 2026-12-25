import Link from "next/link";
import { proposals } from "@/data/proposals";
import { compareColumns } from "@/data/compare";
import { CompareMatrix } from "@/components/compare-matrix";
import { SectionHeading } from "@/components/section-heading";

export const metadata = {
  title: "Compare | AI Policy Landscape",
  description:
    "Every proposal on the map, side by side: which ones limit recursive self-improvement, require testing before release, give someone a kill switch, check the labs, protect children, preempt the states, and help workers.",
};

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <div className="max-w-3xl">
        <h1 className="font-serif text-4xl font-bold text-stone-900">
          Compare
        </h1>
        <p className="mt-2 text-lg text-[#78716c]">
          {proposals.length} proposals, {compareColumns.length} questions
        </p>
        <div className="mt-8 space-y-4 leading-relaxed text-stone-700">
          <p>
            Each proposal is graded on what it would do as written, whether or
            not it has passed. A full mark means it does the thing with a
            mechanism to back it. A hollow mark means it does so only
            voluntarily, only in an advisory way, only as one option among
            several, or without saying how. Filter by status to separate what is
            law today from what is only proposed.
          </p>
        </div>
      </div>

      <div className="mt-10">
        <CompareMatrix />
      </div>

      <div className="mt-14">
        <SectionHeading title="The Questions" />
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {compareColumns.map((c) => (
            <div
              key={c.key}
              className="rounded-lg border border-[#e7e5e4] bg-white p-5"
            >
              <dt className="font-serif text-base font-semibold text-stone-900">
                {c.label}
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-stone-600">
                {c.question}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
        <Link href="/self-improvement" className="text-[#1a56db] hover:underline">
          Recursive self-improvement in detail &rarr;
        </Link>
        <Link href="/verification" className="text-[#1a56db] hover:underline">
          Who checks the labs &rarr;
        </Link>
        <Link href="/datacenters" className="text-[#1a56db] hover:underline">
          Data centers &rarr;
        </Link>
      </div>
    </div>
  );
}
