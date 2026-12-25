import type { Metadata } from "next";
import { RsiComparison } from "@/components/rsi-comparison";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Self-Improvement | AI Policy Landscape",
  description:
    "How each proposal would measure, check, stop, or limit AI that builds AI.",
};

export default function SelfImprovementPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <SectionHeading
        title="Regulating Recursive Self-Improvement"
        subtitle="How each proposal would measure, check, stop, or limit AI that builds AI"
      />
      <RsiComparison />
    </div>
  );
}
