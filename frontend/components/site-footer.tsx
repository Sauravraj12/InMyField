import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "./logo";

const groups = [
  {
    title: "Discover",
    links: [
      ["Explore opportunities", "/browse"],
      ["AI discovery", "/ai-discovery"],
      ["Pricing", "/pricing"],
    ],
  },
  {
    title: "Your workspace",
    links: [
      ["Dashboard", "/dashboard"],
      ["Saved opportunities", "/saved"],
      ["Applications", "/applications"],
    ],
  },
  {
    title: "About",
    links: [
      ["How it works", "/#how-it-works"],
      ["Our story", "/about"],
      ["Contact", "/contact"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#163d30] text-white">
      <div aria-hidden className="pointer-events-none absolute -right-28 -top-40 size-96 rounded-full border border-white/[.07]" />
      <div aria-hidden className="pointer-events-none absolute -right-4 -top-16 size-48 rounded-full border border-white/[.07]" />

      <div className="relative mx-auto max-w-7xl px-5 pb-8 pt-12 sm:pt-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div className="max-w-sm">
            <Logo light />
            <p className="mt-5 text-sm leading-6 text-emerald-50/70">
              A clearer way to find the research, study and career opportunities
              made for your field.
            </p>
            <Link
              href="/browse"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-200 transition-colors hover:text-white"
            >
              Start exploring <ArrowUpRight className="size-4" />
            </Link>
          </div>

          {groups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="mb-4 text-[11px] font-bold uppercase tracking-[.16em] text-emerald-200/80">
                {group.title}
              </h2>
              <ul className="space-y-3">
                {group.links.map(([label, href]) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 InMyField AI</span>
          <span className="font-medium tracking-wide">Discover. Verify. Grow.</span>
        </div>
      </div>
    </footer>
  );
}
