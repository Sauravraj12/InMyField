"use client";

import { useEffect, useState } from "react";
import { Bookmark, CalendarDays, CheckCircle2, ExternalLink, MapPin, Scale } from "lucide-react";
import { api, Opportunity } from "@/lib/api";
import { toast } from "sonner";

export default function OpportunityDetailPage() {
  const [id, setId] = useState("");
  const [item, setItem] = useState<Opportunity | null>(null);
  const [eligibility, setEligibility] = useState<any>(null);
  useEffect(() => {
    const currentId = window.location.pathname.split("/").filter(Boolean).pop() || "";
    setId(currentId);
  }, []);
  useEffect(() => { if (id) api.get(`/api/opportunities/${id}`).then(({ data }) => setItem(data)).catch(() => setItem(null)); }, [id]);
  async function save() { try { await api.post(`/api/opportunities/${id}/save`); toast.success("Saved to your opportunities"); } catch { toast.error("Sign in to save this opportunity"); } }
  async function analyze() { try { const { data } = await api.post(`/api/eligibility/${id}`); setEligibility(data); } catch { toast.error("Create a profile and sign in to analyze eligibility"); } }
  if (!item) return <div className="mx-auto max-w-5xl px-5 py-20"><p>Loading opportunity details…</p></div>;
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <article>
          <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">{item.category}</span>
          <h1 className="font-heading mt-5 text-4xl leading-tight sm:text-5xl">{item.title}</h1>
          <p className="mt-4 text-lg font-semibold">{item.institution}</p>
          <div className="mt-5 flex flex-wrap gap-5 text-sm text-[var(--muted)]"><span className="flex items-center gap-2"><MapPin className="size-4" />{item.country}</span><span className="flex items-center gap-2"><CalendarDays className="size-4" />{item.deadline || "Not specified"}</span></div>
          <div className="mt-10 border-t border-[var(--line)] py-8"><h2 className="text-xl font-bold">About this opportunity</h2><p className="mt-4 leading-7 text-[var(--muted)]">{item.description}</p></div>
          <div className="border-t border-[var(--line)] py-8"><h2 className="text-xl font-bold">Eligibility and requirements</h2><p className="mt-4 leading-7 text-[var(--muted)]">{item.requirements}</p></div>
        </article>
        <aside className="h-fit rounded-xl border border-[var(--line)] p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Funding</p><p className="mt-2 font-bold">{item.funding_type}</p>
          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[var(--line)] pt-5"><div><p className="text-xs text-[var(--muted)]">Stipend</p><p className="mt-1 text-sm font-semibold">{item.stipend}</p></div><div><p className="text-xs text-[var(--muted)]">Tuition</p><p className="mt-1 text-sm font-semibold">{item.tuition}</p></div></div>
          <a href={item.official_url} target="_blank" rel="noreferrer" className="mt-6 flex h-11 items-center justify-center gap-2 rounded-md bg-zinc-950 text-sm font-bold text-white dark:bg-white dark:text-zinc-950">Apply on official source <ExternalLink className="size-4" /></a>
          <button onClick={save} className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-md border border-[var(--line)] text-sm font-bold"><Bookmark className="size-4" />Save</button>
          <button onClick={analyze} className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-md border border-[var(--line)] text-sm font-bold"><Scale className="size-4" />Check eligibility</button>
          {eligibility && <div className="mt-5 rounded-lg bg-emerald-50 p-4 dark:bg-emerald-950/30"><p className="flex items-center gap-2 text-sm font-bold text-emerald-700"><CheckCircle2 className="size-4" />{eligibility.status}</p><p className="mt-2 text-xs leading-5 text-[var(--muted)]">{eligibility.disclaimer}</p></div>}
          <div className="mt-6 border-t border-[var(--line)] pt-5"><p className="text-xs font-bold">Source status</p><p className="mt-2 text-sm text-[var(--muted)]">{item.source_status}</p><a href={item.source_url} target="_blank" rel="noreferrer" className="mt-2 block text-xs font-semibold text-emerald-600 underline">View original source</a></div>
        </aside>
      </div>
    </div>
  );
}
