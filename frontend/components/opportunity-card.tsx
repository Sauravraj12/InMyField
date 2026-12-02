"use client";

import Link from "next/link";
import { Bookmark, MapPin, CalendarDays, ExternalLink } from "lucide-react";
import { api, Opportunity } from "@/lib/api";
import { toast } from "sonner";

export function OpportunityCard({ item }: { item: Opportunity }) {
  async function save() {
    try { await api.post(`/api/opportunities/${item.id}/save`); toast.success("Opportunity saved"); }
    catch { toast.error("Sign in to save opportunities"); }
  }
  return (
    <article className="rounded-xl border border-[var(--line)] bg-[var(--background)] p-5 transition-colors hover:border-emerald-500/60">
      <div className="flex items-start justify-between gap-4">
        <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">{item.category}</span>
        {item.match_score && <span className="font-mono text-sm font-bold text-emerald-600">{item.match_score}% match</span>}
      </div>
      <h2 className="mt-4 text-lg font-bold leading-snug"><Link href={`/opportunity/${item.id}`} className="hover:text-emerald-600">{item.title}</Link></h2>
      <p className="mt-2 text-sm font-medium">{item.institution}</p>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[var(--muted)]">
        <span className="flex items-center gap-1.5"><MapPin className="size-3.5" />{item.country}</span>
        <span className="flex items-center gap-1.5"><CalendarDays className="size-3.5" />{item.deadline || "Deadline not specified"}</span>
      </div>
      <p className="mt-4 text-sm leading-6 text-[var(--muted)]">{item.description}</p>
      <div className="mt-5 flex items-center justify-between border-t border-[var(--line)] pt-4">
        <span className="text-xs font-semibold">{item.funding_type}</span>
        <div className="flex gap-2">
          <button onClick={save} aria-label="Save opportunity" className="grid size-9 place-items-center rounded-md border border-[var(--line)] hover:border-emerald-500"><Bookmark className="size-4" /></button>
          <Link href={`/opportunity/${item.id}`} className="grid size-9 place-items-center rounded-md bg-zinc-950 text-white dark:bg-white dark:text-zinc-950" aria-label="View details"><ExternalLink className="size-4" /></Link>
        </div>
      </div>
    </article>
  );
}
