"use client";

import type { MouseEvent, ReactNode } from "react";
import { useRouter } from "next/navigation";

/**
 * A table row that opens `href` wherever it is clicked. Keep a real link in the
 * row's first cell: it is what keyboard and screen reader users get.
 */
export function RowLink({
  href,
  className = "",
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const router = useRouter();

  const onClick = (e: MouseEvent<HTMLTableRowElement>) => {
    if ((e.target as Element).closest("a, button")) return;
    // Dragging to select text in a cell also ends in a click.
    if (window.getSelection()?.toString()) return;
    if (e.metaKey || e.ctrlKey) window.open(href, "_blank", "noopener");
    else router.push(href);
  };

  return (
    <tr
      onClick={onClick}
      className={`group cursor-pointer hover:bg-stone-50 ${className}`}
    >
      {children}
    </tr>
  );
}
