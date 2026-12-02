"use client";

import { useEffect, useState } from "react";
import { api, Opportunity } from "@/lib/api";

export default function EligibilityPage() {
  const [items,setItems]=useState<Opportunity[]>([]); const [selected,setSelected]=useState(""); const [result,setResult]=useState<any>(null);
  useEffect(()=>{api.get("/api/opportunities").then(({data})=>setItems(data.items)).catch(()=>{})},[]);
  async function analyze(){if(!selected)return;try{const {data}=await api.post(`/api/eligibility/${selected}`);setResult(data)}catch{setResult({status:"Sign in required",explanation:["Create an account and complete your profile before running the check"],disclaimer:"No eligibility decision has been made."})}}
  return <div className="mx-auto max-w-3xl px-5 py-12 lg:px-8"><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-600">Eligibility analysis</p><h1 className="font-heading mt-2 text-4xl sm:text-5xl">Check your likely fit</h1><div className="mt-8 rounded-xl border border-[var(--line)] p-5"><label className="block text-sm font-bold">Select an opportunity<select value={selected} onChange={e=>setSelected(e.target.value)} className="mt-2 h-11 w-full rounded-md border border-[var(--line)] bg-[var(--background)] px-3"><option value="">Choose opportunity</option>{items.map(i=> <option key={i.id} value={i.id}>{i.title}</option>)}</select></label><button onClick={analyze} className="mt-4 h-11 rounded-md bg-zinc-950 px-5 text-sm font-bold text-white dark:bg-white dark:text-zinc-950">Analyze eligibility</button></div>{result&&<div className="mt-5 rounded-xl border border-emerald-200 p-5 dark:border-emerald-900"><p className="font-bold text-emerald-600">{result.status}</p><ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[var(--muted)]">{result.explanation.map((x:string)=><li key={x}>{x}</li>)}</ul><p className="mt-4 text-xs text-[var(--muted)]">{result.disclaimer}</p></div>}</div>;
}
