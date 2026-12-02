"use client";

import { useEffect, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { api, Opportunity } from "@/lib/api";
import { OpportunityCard } from "@/components/opportunity-card";

export default function BrowsePage() {
  const [items, setItems] = useState<Opportunity[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [country, setCountry] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setCategory(params.get("category") || "");
    setSearch(params.get("search") || "");
  }, []);

  useEffect(() => {
    setLoading(true);
    api.get("/api/opportunities", { params: { search: search || undefined, category: category || undefined, country: country || undefined } })
      .then(({ data }) => setItems(data.items))
      .catch(() => setError("Could not connect to the opportunity service. Make sure the API is running."))
      .finally(() => setLoading(false));
  }, [search, category, country]);

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <div className="mb-8"><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-600">Opportunity discovery</p><h1 className="font-heading mt-2 text-4xl sm:text-5xl">Explore opportunities</h1></div>
      <div className="mb-8 grid gap-3 rounded-xl border border-[var(--line)] p-3 md:grid-cols-[1fr_220px_220px_auto]">
        <label className="flex items-center gap-2 px-3"><Search className="size-4 text-[var(--muted)]" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search title, institution or field" className="h-10 w-full bg-transparent text-sm outline-none" /></label>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="h-10 rounded-md border border-[var(--line)] bg-[var(--background)] px-3 text-sm"><option value="">All categories</option>{["PhD Positions","Research Internships","Scholarships","Research Assistantships","Academic Collaborations"].map(v => <option key={v} value={v}>{v}</option>)}</select>
        <select value={country} onChange={(e) => setCountry(e.target.value)} className="h-10 rounded-md border border-[var(--line)] bg-[var(--background)] px-3 text-sm"><option value="">All countries</option>{["United Kingdom","Switzerland","Germany","Singapore","Canada"].map(v => <option key={v}>{v}</option>)}</select>
        <button onClick={() => { setSearch(""); setCategory(""); setCountry(""); }} className="h-10 rounded-md border border-[var(--line)] px-4 text-sm font-semibold"><SlidersHorizontal className="mr-2 inline size-4" />Reset</button>
      </div>
      {loading ? <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{[1,2,3].map(i => <div key={i} className="h-72 animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-900" />)}</div> :
       error ? <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">{error}</div> :
       items.length ? <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{items.map(item => <OpportunityCard key={item.id} item={item} />)}</div> :
       <div className="rounded-xl border border-[var(--line)] py-20 text-center"><p className="font-bold">No opportunities found</p><p className="mt-2 text-sm text-[var(--muted)]">Try changing your search or filters.</p></div>}
    </div>
  );
}
