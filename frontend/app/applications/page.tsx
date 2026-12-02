"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function ApplicationsPage(){const [items,setItems]=useState<any[]>([]);useEffect(()=>{api.get("/api/applications").then(({data})=>setItems(data.items)).catch(()=>{})},[]);return <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8"><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-600">Application tracker</p><h1 className="font-heading mt-2 text-4xl">My applications</h1>{items.length?<div className="mt-8 space-y-3">{items.map(i=> <div key={i.id} className="rounded-xl border border-[var(--line)] p-5"><div className="flex justify-between"><p className="font-bold">{i.title}</p><span className="text-xs font-semibold text-emerald-600">{i.status}</span></div></div>)}</div>:<div className="mt-8 rounded-xl border border-[var(--line)] py-16 text-center"><p className="font-bold">No applications tracked</p><p className="mt-2 text-sm text-[var(--muted)]">Add opportunities from their detail pages to begin tracking.</p></div>}</div>}
