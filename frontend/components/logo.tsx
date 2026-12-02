import Link from "next/link";

export function Logo({ compact = false, light = false }: { compact?: boolean; light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="InMyField AI home">
      <span className="grid size-9 grid-cols-2 gap-1 rounded-lg border border-zinc-300 p-1.5 dark:border-zinc-700">
        <span className="rounded-sm bg-emerald-500" />
        <span className="rounded-sm border border-zinc-400" />
        <span className="rounded-sm border border-zinc-400" />
        <span className="rounded-sm bg-zinc-900 dark:bg-white" />
      </span>
      {!compact && <span className="text-[15px] font-bold tracking-tight">InMyField <span className={light ? "text-emerald-300" : "text-emerald-600"}>AI</span></span>}
    </Link>
  );
}
