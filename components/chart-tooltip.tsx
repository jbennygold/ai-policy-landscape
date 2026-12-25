import type { Proposal } from "@/lib/types";

interface ChartTooltipProps {
  proposal: Proposal;
  /** Where the dot sits, as a share of the chart's width and height. */
  xPercent: number;
  yPercent: number;
}

export function ChartTooltip({ proposal, xPercent, yPercent }: ChartTooltipProps) {
  return (
    <div
      className="pointer-events-none absolute z-50 w-64 rounded-lg border border-[#e7e5e4] bg-white p-3 shadow-lg"
      style={{
        left: `clamp(0px, calc(${xPercent}% + 8px), calc(100% - 16rem))`,
        top: `calc(${yPercent}% + 16px)`,
      }}
    >
      <div className="flex items-center gap-2">
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: proposal.color }}
        />
        <span className="text-sm font-semibold">{proposal.shortName}</span>
      </div>
      <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
        {proposal.oneLiner}
      </p>
      <p className="mt-1.5 text-xs font-medium text-[#78716c]">
        {proposal.primaryFrame}
      </p>
      <p className="mt-1.5 hidden text-xs text-stone-500 [@media(hover:none)]:block">
        Tap the dot again to open
      </p>
    </div>
  );
}
