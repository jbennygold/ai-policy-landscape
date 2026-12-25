"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import type { Proposal, Chart2x2 as Chart2x2Type, ChartSlug, ProposalSlug } from "@/lib/types";
import { ChartTooltip } from "./chart-tooltip";

/** The viewBox for each size, so text and dots stay legible once scaled. */
const SIZES = {
  default: { w: 600, h: 500, pad: 60 },
  wide: { w: 960, h: 640, pad: 50 },
  phone: { w: 390, h: 440, pad: 40 },
  /** For phones, with room for every label at a readable size. */
  tall: { w: 342, h: 740, pad: 36 },
};

interface PlacedLabel {
  x: number;
  y: number;
}

/**
 * Puts each label beside its dot where it covers no other label or dot.
 * A label with no free spot is left out, and shows when its dot is active.
 */
function placeLabels(
  dots: { key: string; cx: number; cy: number; text: string }[],
  r: number,
  fontSize: number,
  bounds: { left: number; top: number; right: number; bottom: number },
): Map<string, PlacedLabel> {
  const placed = new Map<string, PlacedLabel>();
  const boxes: { l: number; t: number; r: number; b: number }[] = [];
  const h = fontSize + 2;
  for (const d of dots) {
    const w = d.text.length * fontSize * 0.61;
    const gap = r + 3;
    const spots = [
      [0, -gap - h / 2],
      [0, gap + h / 2],
      [gap + w / 2, 0],
      [-gap - w / 2, 0],
      [r + w / 2, -gap - h / 4],
      [-r - w / 2, -gap - h / 4],
      [r + w / 2, gap + h / 4],
      [-r - w / 2, gap + h / 4],
    ];
    for (const [dx, dy] of spots) {
      const x = d.cx + dx;
      const y = d.cy + dy;
      const box = { l: x - w / 2, t: y - h / 2, r: x + w / 2, b: y + h / 2 };
      const free =
        box.l >= bounds.left &&
        box.r <= bounds.right &&
        box.t >= bounds.top &&
        box.b <= bounds.bottom &&
        boxes.every((o) => box.r + 3 < o.l || o.r + 3 < box.l || box.b < o.t || o.b < box.t) &&
        dots.every(
          (o) =>
            o.key === d.key ||
            o.cx + r < box.l || o.cx - r > box.r || o.cy + r < box.t || o.cy - r > box.b,
        );
      if (free) {
        boxes.push(box);
        placed.set(d.key, { x, y });
        break;
      }
    }
  }
  return placed;
}

/** A dot placed directly, for charts whose positions do not live on the proposal. */
export interface ChartPoint {
  key: string;
  proposal: Proposal;
  x: number;
  y: number;
  label?: string;
  fill?: string;
}

type ChartAxes = Pick<
  Chart2x2Type,
  "xAxisLabel" | "yAxisLabel" | "xLow" | "xHigh" | "yLow" | "yHigh"
> & { slug?: ChartSlug };

interface Chart2x2Props {
  chart: ChartAxes;
  proposals: Proposal[];
  points?: ChartPoint[];
  highlightedSlug?: ProposalSlug;
  compact?: boolean;
  size?: keyof typeof SIZES;
  /** Marks a dot from outside the chart, such as from a list of its proposals. */
  activeSlug?: ProposalSlug | null;
  /** Set when a list beside the chart has the same links, so Tab visits them once. */
  listed?: boolean;
}

export function Chart2x2({
  chart,
  proposals,
  points,
  highlightedSlug,
  compact = false,
  size = "default",
  activeSlug,
  listed = false,
}: Chart2x2Props) {
  const { w: W, h: H, pad: PAD } = SIZES[size];
  const right = W - PAD;
  const bottom = H - PAD;
  const midX = W / 2;
  const midY = H / 2;
  const dotR = compact ? 5 : 7;
  const fontSize = size === "wide" || size === "tall" ? 11 : 10;

  const dots = (
    points ??
    proposals.flatMap((p): ChartPoint[] => {
      const pos = chart.slug ? p.chartPositions[chart.slug] : undefined;
      return pos ? [{ key: p.slug, proposal: p, x: pos.x, y: pos.y }] : [];
    })
  ).map((d) => ({
    ...d,
    text: d.label ?? d.proposal.shortName,
    cx: PAD + (d.x / 100) * (W - PAD * 2),
    cy: PAD + ((100 - d.y) / 100) * (H - PAD * 2),
  }));
  const labels =
    compact || size === "phone"
      ? new Map<string, PlacedLabel>()
      : placeLabels(dots, dotR, fontSize, { left: PAD, top: PAD - 20, right: W - 2, bottom });

  const [pointed, setPointed] = useState<string | null>(null);
  const openOnTap = useRef(true);
  const tip = compact ? undefined : dots.find((d) => d.key === pointed);
  const active = tip ?? dots.find((d) => d.proposal.slug === activeSlug);
  const labelStyle = { fontFamily: "var(--font-mono)", fontSize };

  return (
    <div className="relative" style={{ maxWidth: compact ? 300 : W }}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role={compact || listed ? "img" : "group"}
        aria-label={`Chart: ${chart.yAxisLabel} against ${chart.xAxisLabel}`}
      >
        {/* Quadrant background */}
        <rect x={PAD} y={PAD} width={W - PAD * 2} height={H - PAD * 2} fill="#fafaf9" rx={4} />

        {/* Center cross */}
        <line x1={midX} y1={PAD} x2={midX} y2={bottom} stroke="#d6d3d1" strokeDasharray="4 4" />
        <line x1={PAD} y1={midY} x2={right} y2={midY} stroke="#d6d3d1" strokeDasharray="4 4" />

        {/* Border */}
        <rect x={PAD} y={PAD} width={W - PAD * 2} height={H - PAD * 2} fill="none" stroke="#d6d3d1" rx={4} />

        {!compact && (
          <>
            {/* X axis labels */}
            <text x={PAD} y={H - 6} className="fill-stone-500 text-[10px]">
              {chart.xLow}
            </text>
            <text x={right} y={H - 6} textAnchor="end" className="fill-stone-500 text-[10px]">
              {chart.xHigh}
            </text>

            {/* Y axis labels */}
            <text
              textAnchor="start"
              transform={`translate(10 ${bottom}) rotate(-90)`}
              className="fill-stone-500 text-[10px]"
            >
              {chart.yLow}
            </text>
            <text
              textAnchor="end"
              transform={`translate(10 ${PAD}) rotate(-90)`}
              className="fill-stone-500 text-[10px]"
            >
              {chart.yHigh}
            </text>

            {/* Axis titles */}
            <text x={midX} y={H - 22} textAnchor="middle" className="fill-stone-600 text-[11px] font-medium">
              {chart.xAxisLabel}
            </text>
            <text
              textAnchor="middle"
              transform={`translate(26 ${midY}) rotate(-90)`}
              className="fill-stone-600 text-[11px] font-medium"
            >
              {chart.yAxisLabel}
            </text>
          </>
        )}

        {/* Proposal dots */}
        {dots.map(({ key, proposal: p, cx, cy, text, fill }) => {
          const isHighlighted = p.slug === highlightedSlug;
          const isDimmed = highlightedSlug && !isHighlighted;
          const label = labels.get(key);

          return (
            <Link
              key={key}
              href={`/proposals/${p.slug}`}
              prefetch={false}
              aria-label={text}
              tabIndex={compact || listed ? -1 : undefined}
              className="outline-none"
              onMouseEnter={() => setPointed(key)}
              onMouseLeave={() => setPointed(null)}
              onFocus={() => setPointed(key)}
              onBlur={() => setPointed(null)}
              onPointerDown={(e) => {
                // A first tap shows the details that hovering would.
                openOnTap.current =
                  compact || e.pointerType !== "touch" || pointed === key;
              }}
              onKeyDown={() => {
                openOnTap.current = true;
              }}
              onClick={(e) => {
                if (openOnTap.current) return;
                e.preventDefault();
                setPointed(key);
              }}
            >
              <circle
                cx={cx}
                cy={cy}
                r={isHighlighted ? dotR + 3 : dotR}
                fill={fill ?? p.color}
                opacity={isDimmed ? 0.25 : 0.85}
              />
              {label && (
                <text
                  x={label.x}
                  y={label.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="fill-stone-700 font-medium"
                  style={labelStyle}
                >
                  {text}
                </text>
              )}
            </Link>
          );
        })}

        {/* The active dot again, above its neighbors */}
        {active && !compact && (
          <g className="pointer-events-none">
            <circle
              cx={active.cx}
              cy={active.cy}
              r={dotR + 3}
              fill={active.fill ?? active.proposal.color}
              stroke="#1c1917"
              strokeWidth={2}
            />
            {!labels.has(active.key) && !tip && (
              <text
                x={active.cx}
                y={active.cy - dotR - 9}
                textAnchor={active.x < 15 ? "start" : active.x > 85 ? "end" : "middle"}
                className="fill-stone-900 font-semibold"
                stroke="#fafaf9"
                strokeWidth={5}
                paintOrder="stroke"
                style={labelStyle}
              >
                {active.text}
              </text>
            )}
          </g>
        )}
      </svg>

      {tip && (
        <ChartTooltip
          proposal={tip.proposal}
          xPercent={(tip.cx / W) * 100}
          yPercent={(tip.cy / H) * 100}
        />
      )}
    </div>
  );
}
