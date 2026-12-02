"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function DashboardPage() {
  const [name,setName]=useState("Researcher");
  useEffect(()=>{try{const u=JSON.parse(localStorage.getItem("inmyfield_user")||"{}");if(u.name)setName(u.name)}catch{}},[]);
  return <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8"><p className="text-sm text-[var(--muted)]">Welcome back,</p><h1 className="font-heading mt-1 text-4xl">{name}</h1><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[["Matching opportunities","5","/ai-discovery"],["Saved opportunities","0","/saved"],["Applications in progress","0","/applications"],["Upcoming deadlines","3","/browse"]].map(([label,value,href])=> <Link key={label} href={href} className="rounded-xl border border-[var(--line)] p-5"><p className="text-xs font-semibold text-[var(--muted)]">{label}</p><p className="mt-3 text-3xl font-bold">{value}</p></Link>)}</div><div className="mt-8 grid gap-4 lg:grid-cols-2"><section className="rounded-xl border border-[var(--line)] p-6"><h2 className="font-bold">Recommended for you</h2><p className="mt-3 text-sm text-[var(--muted)]">Run AI Discovery to rank opportunities against your profile.</p><Link href="/ai-discovery" className="mt-5 inline-block text-sm font-bold text-emerald-600">Open AI Discovery →</Link></section><section className="rounded-xl border border-[var(--line)] p-6"><h2 className="font-bold">Suggested actions</h2><ul className="mt-4 space-y-3 text-sm text-[var(--muted)]"><li>Complete your academic profile</li><li>Review upcoming application deadlines</li><li>Add research interests and technical skills</li></ul></section></div></div>;
}
