"use client";

import { useId, useState } from "react";

/** A headed point in a list: always open on desktop, opened by its heading on phones. */
export function CollapsiblePoint({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <li className="border-t border-[#e7e5e4] first:border-t-0 md:border-t-0">
      <h4 className="font-semibold text-stone-900">
        <span className="hidden md:inline">{title}</span>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={id}
          className="flex w-full cursor-pointer items-center justify-between gap-4 py-3 text-left md:hidden"
        >
          {title}
          <span
            aria-hidden="true"
            className={`text-stone-500 transition-transform ${open ? "rotate-180" : ""}`}
          >
            ▾
          </span>
        </button>
      </h4>
      <p id={id} className={`pb-4 md:mt-1 md:block md:pb-0 ${open ? "" : "hidden"}`}>
        {children}
      </p>
    </li>
  );
}
