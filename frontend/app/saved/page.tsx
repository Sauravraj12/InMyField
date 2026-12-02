"use client";

import { useEffect, useState } from "react";
import { api, Opportunity } from "@/lib/api";
import { OpportunityCard } from "@/components/opportunity-card";

export default function SavedPage(){const [items,setItems]=useState<Opportunity[]>([]);useEffect(()=>{api.get("/api/saved").then(({data})=>setItems(data.items)).catch(()=>{})},[]);return <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8"><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-600">Personal workspace</p><h1 className="font-heading mt-2 text-4xl">Saved opportunities</h1>{items.length?<div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{items.map(i=><OpportunityCard key={i.id} item={i}/>)}</div>:<div className="mt-8 rounded-xl border border-[var(--line)] py-16 text-center"><p className="font-bold">No saved opportunities yet</p><p className="mt-2 text-sm text-[var(--muted)]">Browse opportunities and use the bookmark button to save one.</p></div>}</div>}
