"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/proposals", label: "Proposals" },
  { href: "/compare", label: "Compare" },
  { href: "/explorer", label: "Charts" },
  { href: "/trends", label: "Trends" },
];

const topics = [
  { href: "/self-improvement", label: "Self-Improvement" },
  { href: "/families/frontier", label: "Frontier Bills" },
  { href: "/verification", label: "Who Checks the Labs" },
  { href: "/open-weights", label: "Open Weights" },
  { href: "/datacenters", label: "Data Centers" },
  { href: "/gaps", label: "What's Missing" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);
  const topicActive = topics.some((t) => isActive(t.href));
  const color = (active: boolean) =>
    active ? "font-medium text-stone-900" : "text-[#78716c] hover:text-stone-900";

  const menuLink = (link: { href: string; label: string }) => (
    <Link
      key={link.href}
      href={link.href}
      onClick={() => setOpen(false)}
      aria-current={isActive(link.href) ? "page" : undefined}
      className={`block px-4 py-2.5 text-sm transition-colors hover:bg-stone-50 sm:py-2 ${color(isActive(link.href))}`}
    >
      {link.label}
    </Link>
  );

  return (
    <nav className="border-b border-[#e7e5e4] bg-white/80 backdrop-blur-sm sticky top-0 z-40">
      <div className="mx-auto max-w-5xl flex items-center justify-between gap-x-6 px-6 py-1.5">
        <Link
          href="/"
          className="font-mono text-sm font-semibold tracking-tight text-stone-900"
        >
          AI Policy Landscape
        </Link>
        <div className="flex items-center gap-x-5">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`hidden py-2 text-sm transition-colors sm:block ${color(isActive(link.href))}`}
            >
              {link.label}
            </Link>
          ))}
          <div
            ref={menuRef}
            className="relative"
            onBlur={(e) => {
              if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
                setOpen(false);
            }}
          >
            <button
              ref={buttonRef}
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="nav-menu"
              className={`-mr-3 cursor-pointer px-3 py-2 text-sm transition-colors ${color(topicActive)}`}
            >
              <span className="sm:hidden">Menu</span>
              <span className="hidden sm:inline">Topics</span>{" "}
              <span aria-hidden="true">▾</span>
            </button>
            <div
              id="nav-menu"
              hidden={!open}
              className="absolute -right-3 top-full mt-1 w-52 rounded-lg border border-[#e7e5e4] bg-white py-1 shadow-md"
            >
              <div className="border-b border-[#e7e5e4] pb-1 mb-1 sm:hidden">
                {links.map(menuLink)}
              </div>
              {topics.map(menuLink)}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
