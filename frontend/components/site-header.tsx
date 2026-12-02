"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { Menu, Moon, Sun } from "lucide-react";
import { Logo } from "./logo";
import { useState } from "react";

export function SiteHeader() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const nav = [
    ["Explore", "/browse"], ["AI Discovery", "/ai-discovery"],
    ["How it works", "/#how-it-works"], ["Pricing", "/pricing"],
  ];
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[color:var(--background)]/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 md:flex">
          {nav.map(([label, href]) => <Link key={label} href={href} className="text-sm font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white">{label}</Link>)}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <button aria-label="Toggle theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="grid size-9 place-items-center rounded-md border border-[var(--line)]">
            <Sun className="size-4 dark:hidden" /><Moon className="hidden size-4 dark:block" />
          </button>
          <Link href="/auth" className="px-3 py-2 text-sm font-semibold">Sign in</Link>
          <Link href="/auth?mode=register" className="rounded-md bg-emerald-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400">Get started</Link>
        </div>
        <button aria-label="Open menu" onClick={() => setOpen(!open)} className="grid size-9 place-items-center md:hidden"><Menu className="size-5" /></button>
      </div>
      {open && <nav className="border-t border-[var(--line)] px-5 py-4 md:hidden">
        {nav.map(([label, href]) => <Link key={label} href={href} onClick={() => setOpen(false)} className="block py-3 text-sm font-semibold">{label}</Link>)}
        <Link href="/auth" className="mt-2 block rounded-md bg-zinc-950 px-4 py-3 text-center text-sm font-semibold text-white">Sign in</Link>
      </nav>}
    </header>
  );
}
