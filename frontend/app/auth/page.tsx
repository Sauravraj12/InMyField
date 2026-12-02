"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import axios from "axios";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { Logo } from "@/components/logo";

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState("login");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setMode(new URLSearchParams(window.location.search).get("mode") === "register" ? "register" : "login");
  }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const form = new FormData(event.currentTarget);
    const payload = { name: String(form.get("name") || ""), email: String(form.get("email")), password: String(form.get("password")) };
    try {
      const { data } = await api.post(`/api/auth/${mode}`, mode === "register" ? payload : { email: payload.email, password: payload.password });
      localStorage.setItem("inmyfield_token", data.access_token);
      localStorage.setItem("inmyfield_user", JSON.stringify(data.user));
      toast.success(mode === "register" ? "Account created" : "Welcome back");
      router.push("/dashboard");
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const detail = error.response?.data?.detail;
        toast.error(
          detail ||
            (error.response
              ? "Authentication failed. Check your details and try again."
              : "Cannot reach the API. Start the backend and MongoDB, then try again."),
        );
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    }
    finally { setLoading(false); }
  }
  return (
    <div className="grid min-h-[calc(100vh-64px)] lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-zinc-950 p-12 text-white lg:flex"><Logo /><div><p className="font-heading max-w-md text-5xl leading-tight">Build a clearer path to your next opportunity.</p><p className="mt-5 max-w-md text-sm leading-6 text-zinc-400">Create a profile, assess your fit and manage applications in one workspace.</p></div><p className="text-xs text-zinc-500">Discover. Verify. Grow.</p></div>
      <div className="flex items-center justify-center px-5 py-16"><div className="w-full max-w-md"><h1 className="font-heading text-4xl">{mode === "login" ? "Welcome back" : "Create your account"}</h1><p className="mt-3 text-sm text-[var(--muted)]">{mode === "login" ? "Sign in to continue" : "Start building your academic profile"}</p>
        <form onSubmit={submit} className="mt-8 space-y-4">
          {mode === "register" && <label className="block text-sm font-semibold">Full name<input name="name" required minLength={2} className="mt-2 h-11 w-full rounded-md border border-[var(--line)] bg-transparent px-3 outline-none focus:border-emerald-500" /></label>}
          <label className="block text-sm font-semibold">Email<input name="email" type="email" required className="mt-2 h-11 w-full rounded-md border border-[var(--line)] bg-transparent px-3 outline-none focus:border-emerald-500" /></label>
          <label className="block text-sm font-semibold">Password<input name="password" type="password" required minLength={8} className="mt-2 h-11 w-full rounded-md border border-[var(--line)] bg-transparent px-3 outline-none focus:border-emerald-500" /></label>
          <button disabled={loading} className="h-11 w-full rounded-md bg-zinc-950 text-sm font-bold text-white disabled:opacity-60 dark:bg-white dark:text-zinc-950">{loading ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}</button>
        </form>
        <button onClick={() => setMode(mode === "login" ? "register" : "login")} className="mt-6 w-full text-sm text-[var(--muted)]">{mode === "login" ? "New to InMyField? Create an account" : "Already have an account? Sign in"}</button>
      </div></div>
    </div>
  );
}
