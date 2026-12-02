"use client";

import { useEffect, useState } from "react";
import { api, Opportunity } from "@/lib/api";
import { OpportunityCard } from "@/components/opportunity-card";

export default function AIDiscoveryPage() {
  const [items, setItems] = useState<Opportunity[]>([]);
  const [error, setError] = useState("");
  useEffect(() => { api.get("/api/recommendations").then(({data}) => setItems(data.items)).catch(() => setError("Sign in and complete your profile to receive personalized recommendations.")); }, []);
  return <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8"><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-600">Personalized AI discovery</p><h1 className="font-heading mt-2 text-4xl sm:text-5xl">Opportunities matched to your profile</h1><p className="mt-4 max-w-2xl text-sm leading-6 text-[var(--muted)]">Match scores are transparent estimates based on profile keywords and stated requirements, not admissions predictions.</p>{error ? <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-800">{error}</div> : <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{items.map(item => <OpportunityCard key={item.id} item={item} />)}</div>}</div>;
}
