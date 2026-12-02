"use client";

import { FormEvent, useEffect, useState } from "react";
import { api } from "@/lib/api";
import { toast } from "sonner";

export default function ProfilePage() {
  const [profile, setProfile] = useState<any>({});
  useEffect(() => { api.get("/api/users/profile").then(({data}) => setProfile(data)).catch(() => {}); }, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = new FormData(e.currentTarget);
    const payload = { full_name: form.get("full_name"), country: form.get("country"), current_location: form.get("current_location"), degree: form.get("degree"), university: form.get("university"), department: form.get("department"), cgpa: form.get("cgpa"),
      skills: String(form.get("skills") || "").split(",").map(v => v.trim()).filter(Boolean),
      research_interests: String(form.get("research_interests") || "").split(",").map(v => v.trim()).filter(Boolean),
      career_goals: String(form.get("career_goals") || "").split(",").map(v => v.trim()).filter(Boolean),
      preferred_countries: String(form.get("preferred_countries") || "").split(",").map(v => v.trim()).filter(Boolean) };
    try { await api.put("/api/users/profile", payload); toast.success("Profile saved"); } catch { toast.error("Sign in before saving a profile"); }
  }
  const field = (name:string, label:string, placeholder="") => <label className="block text-sm font-semibold">{label}<input key={profile[name] || ""} name={name} defaultValue={profile[name] || ""} placeholder={placeholder} className="mt-2 h-11 w-full rounded-md border border-[var(--line)] bg-transparent px-3 outline-none focus:border-emerald-500" /></label>;
  return (
    <div className="mx-auto max-w-4xl px-5 py-12 lg:px-8"><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-600">Academic profile</p><h1 className="font-heading mt-2 text-4xl">Build your match profile</h1>
      <div className="mt-8 h-2 overflow-hidden rounded-full bg-zinc-100"><div className="h-full w-[68%] bg-emerald-500" /></div><p className="mt-2 text-right text-xs text-[var(--muted)]">Profile progress</p>
      <form onSubmit={submit} className="mt-8 space-y-8">
        <section><h2 className="mb-5 text-lg font-bold">Basic information</h2><div className="grid gap-4 sm:grid-cols-2">{field("full_name","Full name","Alex Morgan")}{field("country","Country","United Kingdom")}{field("current_location","Current location","London")}</div></section>
        <section className="border-t border-[var(--line)] pt-8"><h2 className="mb-5 text-lg font-bold">Academic background</h2><div className="grid gap-4 sm:grid-cols-2">{field("degree","Current degree","M.Tech Computer Science")}{field("university","University","University of Oxford")}{field("department","Department","Computer Science")}{field("cgpa","CGPA / grading","3.8 / 4.0")}</div></section>
        <section className="border-t border-[var(--line)] pt-8"><h2 className="mb-5 text-lg font-bold">Skills and interests</h2><div className="grid gap-4">{field("skills","Skills (comma separated)","Python, Machine Learning, PyTorch")}{field("research_interests","Research interests (comma separated)","Artificial Intelligence, Healthcare AI")}{field("career_goals","Career goals (comma separated)","PhD, Research Assistantship")}{field("preferred_countries","Preferred countries (comma separated)","United Kingdom, Germany")}</div></section>
        <button className="h-11 rounded-md bg-zinc-950 px-6 text-sm font-bold text-white dark:bg-white dark:text-zinc-950">Save profile</button>
      </form>
    </div>
  );
}
