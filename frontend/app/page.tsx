import {
  ArrowDownRight,
  ArrowRight,
  Award,
  BookOpenCheck,
  CalendarDays,
  Check,
  Globe2,
  GraduationCap,
  HeartPulse,
  SearchCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  const categories = [
    { name: "PhD positions", query: "PhD Positions", icon: GraduationCap },
    { name: "Research internships", query: "Research Internships", icon: SearchCheck },
    { name: "Scholarships", query: "Scholarships", icon: Award },
    { name: "Research assistantships", query: "Research Assistantships", icon: BookOpenCheck },
    { name: "Academic collaborations", query: "Academic Collaborations", icon: Globe2 },
  ];
  const features = [
    { icon: Sparkles, title: "Discovery that starts with you", copy: "Recommendations use your interests, experience and next-step goals—not just a keyword." },
    { icon: Globe2, title: "A world beyond one job board", copy: "Explore research programmes and opportunities across institutions and countries." },
    { icon: SearchCheck, title: "Know what to check next", copy: "See requirement gaps and go straight to the original source before you apply." },
  ];
  return (
    <>
      <section className="hero-grid relative isolate overflow-hidden border-b border-[var(--line)]">
        <div aria-hidden className="pointer-events-none absolute -right-36 -top-32 -z-10 size-[520px] rounded-full border border-emerald-900/10 dark:border-emerald-300/10" />
        <div aria-hidden className="pointer-events-none absolute -right-12 -top-8 -z-10 size-[280px] rounded-full border border-emerald-900/10 dark:border-emerald-300/10" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:py-24 lg:min-h-[690px] lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-20">
          <div className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-800/15 bg-white/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.17em] text-emerald-800 dark:border-emerald-300/20 dark:bg-zinc-900/70 dark:text-emerald-300">
              <span className="size-1.5 rounded-full bg-emerald-500" /> Opportunity intelligence, with direction
            </div>
            <h1 className="font-heading max-w-[680px] text-[clamp(3.2rem,7vw,5.75rem)] leading-[.99] tracking-[-.045em]">
              Your next step is <span className="italic text-emerald-700 dark:text-emerald-400">out there.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8">
              Find research positions, funded study, internships and more—with discovery shaped around your field and where you want to go.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/browse" className="group inline-flex items-center justify-center gap-2 rounded-md bg-emerald-800 px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-emerald-700 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400">
                Explore opportunities <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/profile" className="inline-flex items-center justify-center gap-2 rounded-md border border-[var(--line)] bg-[var(--background)]/70 px-5 py-3.5 text-sm font-bold transition-colors hover:border-emerald-700/40">
                Build my profile <ArrowDownRight className="size-4" />
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-2 text-xs text-[var(--muted)]">
              <Check className="size-4 text-emerald-700 dark:text-emerald-400" />
              Free to explore <span className="text-[var(--line)]">·</span> No application decision is made by AI
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[530px] lg:ml-auto">
            <div aria-hidden className="absolute -left-8 top-12 size-20 rounded-2xl bg-emerald-100/80 dark:bg-emerald-950/60" />
            <div aria-hidden className="absolute -bottom-7 -right-6 size-36 rounded-full bg-amber-100/70 dark:bg-amber-900/20" />
            <div className="relative rounded-2xl border border-white/80 bg-white/90 p-5 shadow-[0_30px_90px_-40px_rgba(18,68,48,.35)] backdrop-blur sm:p-7 dark:border-zinc-700 dark:bg-zinc-900/90">
              <div className="flex items-start justify-between border-b border-zinc-100 pb-5 dark:border-zinc-800">
                <div><p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-800 dark:text-emerald-400">A more personal search</p><p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">A glimpse of your discovery workspace</p></div>
                <div className="grid size-10 place-items-center rounded-xl bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"><Sparkles className="size-5" /></div>
              </div>
              <div className="mt-5 rounded-xl bg-[#f4f7f2] p-4 dark:bg-zinc-800/70">
                <p className="text-[10px] font-bold uppercase tracking-[.14em] text-zinc-500 dark:text-zinc-400">Your research direction</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Machine learning", "Health", "Research"].map(tag => <span key={tag} className="rounded-full border border-emerald-900/10 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">{tag}</span>)}
                </div>
              </div>
              <div className="my-4 flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[.14em] text-zinc-400"><span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-700" /><Sparkles className="size-3 text-emerald-600" /> tailored discovery <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-700" /></div>
              <div className="space-y-3">
                <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
                  <div className="flex items-start gap-3">
                    <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#edf4ee] text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300"><HeartPulse className="size-5" /></div>
                    <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center justify-between gap-2"><p className="text-sm font-bold">Biomedical AI research</p><span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Example match</span></div><p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">Research opportunities connected to your interests</p></div>
                  </div>
                  <div className="mt-4 flex items-center gap-2 border-t border-zinc-100 pt-3 text-xs text-zinc-600 dark:border-zinc-800 dark:text-zinc-300"><Check className="size-3.5 text-emerald-700 dark:text-emerald-400" /> See why it fits—and what to verify</div>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-dashed border-zinc-300 px-4 py-3 dark:border-zinc-700">
                  <div className="grid size-8 place-items-center rounded-lg bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"><CalendarDays className="size-4" /></div>
                  <div><p className="text-xs font-bold">Keep deadlines in view</p><p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">Save roles and track your next actions</p></div>
                </div>
              </div>
              <p className="mt-4 text-center text-[10px] text-zinc-400">Illustrative interface preview · Matches are estimates, not admissions outcomes</p>
            </div>
          </div>
        </div>
      </section>
      <section className="border-b border-[var(--line)] bg-white/60 py-7 dark:bg-zinc-900/30">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="mb-4 text-center text-[10px] font-bold uppercase tracking-[.18em] text-[var(--muted)]">Explore by opportunity type</p>
          <div className="flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center">
            {categories.map(({ name, query, icon: Icon }) => <Link key={name} href={`/browse?category=${encodeURIComponent(query)}`} className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--background)] px-4 py-2.5 text-xs font-semibold transition-colors hover:border-emerald-700/40 hover:text-emerald-800 dark:hover:text-emerald-300"><Icon className="size-4 text-emerald-700 dark:text-emerald-400" />{name}</Link>)}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-20 sm:py-28 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-emerald-800 dark:text-emerald-400">Less searching. More direction.</p><h2 className="font-heading mt-4 text-4xl leading-tight tracking-tight sm:text-5xl">Find the signal in your next step.</h2></div>
          <p className="max-w-xl text-sm leading-7 text-[var(--muted)] lg:justify-self-end">A useful opportunity search should help you make sense of what you find—not just give you another list to scroll through.</p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {features.map(({ icon: Icon, title, copy }, i) => (
            <article key={title} className="group rounded-xl border border-[var(--line)] bg-white p-6 transition-all hover:-translate-y-1 hover:border-emerald-800/30 hover:shadow-[0_16px_40px_-30px_rgba(18,68,48,.45)] dark:bg-zinc-900">
              <div className="flex items-start justify-between"><div className="grid size-11 place-items-center rounded-xl bg-[#edf4ee] text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300"><Icon className="size-5" /></div><span className="font-mono text-xs text-zinc-400">0{i + 1}</span></div>
              <h3 className="mt-8 text-lg font-bold">{title}</h3><p className="mt-3 text-sm leading-6 text-[var(--muted)]">{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="how-it-works" className="border-y border-[var(--line)] bg-[#f2f5f0] dark:bg-zinc-900/60">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:py-24 lg:grid-cols-[.75fr_1.25fr] lg:px-8">
          <div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-emerald-800 dark:text-emerald-400">A clear path, step by step</p><h2 className="font-heading mt-4 text-4xl leading-tight sm:text-5xl">From curious to ready.</h2><p className="mt-5 text-sm leading-7 text-[var(--muted)]">Get organized around what matters to you, then move forward at your own pace.</p><Link href="/profile" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-400">Start with your profile <ArrowRight className="size-4" /></Link></div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["01", "Tell us about you", "Add your education, skills and research interests."],
              ["02", "Set your direction", "Choose fields, countries and opportunities you care about."],
              ["03", "Explore your matches", "Understand what connects your profile to a listing."],
              ["04", "Take your next step", "Check the source, track deadlines and plan applications."],
            ].map(([number, title, copy]) => (
              <div key={number} className="rounded-xl border border-white bg-white/80 p-5 dark:border-zinc-700 dark:bg-zinc-900">
                <span className="font-mono text-xs text-emerald-800 dark:text-emerald-400">{number}</span><h3 className="mt-4 text-sm font-bold">{title}</h3><p className="mt-2 text-xs leading-5 text-[var(--muted)]">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-16 sm:py-20 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-[#163d30] px-6 py-12 text-white sm:px-12 sm:py-14">
          <div aria-hidden className="absolute -right-16 -top-28 size-80 rounded-full border border-white/10" /><div aria-hidden className="absolute -right-2 -top-14 size-52 rounded-full border border-white/10" />
          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-emerald-300">Your field. Your next move.</p><h2 className="font-heading mt-3 max-w-xl text-4xl leading-tight sm:text-5xl">Make room for what comes next.</h2><p className="mt-4 max-w-lg text-sm leading-6 text-emerald-50/75">Start exploring, or build a profile to make your search more personal.</p></div>
            <Link href="/browse" className="inline-flex shrink-0 items-center gap-2 rounded-md bg-white px-5 py-3.5 text-sm font-bold text-[#163d30] transition-colors hover:bg-emerald-50">Discover opportunities <ArrowRight className="size-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
