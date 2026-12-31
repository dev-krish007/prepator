"use client";
import { useActionState } from "react";
import { registerAction } from "../actions";
import Link from "next/link";
import { Terminal } from "lucide-react";

const initial = { ok: false, message: "" };

export default function RegisterForm() {
  const [state, action, pending] = useActionState(registerAction, initial);
  return (
    <div className="w-full max-w-md">
      <Link href="/" className="mb-8 inline-flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#7c8cff]/15 ring-1 ring-[#7c8cff]/30"><Terminal className="h-4 w-4 text-[#aab4ff]" /></div>
        <span className="text-lg font-semibold tracking-tight text-white">PREPATOR</span>
      </Link>
      <h1 className="mt-6 text-3xl font-semibold tracking-tight text-white">Create your account</h1>
      <p className="mt-2 text-sm text-[#a7b0c2]">Start preparing with a real, trackable plan.</p>
      <form action={action} className="mt-8 space-y-4">
        <div>
          <label className="mb-1.5 block text-sm text-[#d7dce7]">Full name</label>
          <input name="name" required className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none ring-[#7c8cff]/40 transition focus:border-[#7c8cff]/50 focus:ring-4" placeholder="Your name" />
          {state.fieldErrors?.name && <p className="mt-1 text-xs text-[#ff9aa8]">{state.fieldErrors.name[0]}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-sm text-[#d7dce7]">Email</label>
          <input name="email" type="email" required className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none ring-[#7c8cff]/40 transition focus:border-[#7c8cff]/50 focus:ring-4" placeholder="you@example.com" />
          {state.fieldErrors?.email && <p className="mt-1 text-xs text-[#ff9aa8]">{state.fieldErrors.email[0]}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-sm text-[#d7dce7]">Password</label>
          <input name="password" type="password" required minLength={8} className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none ring-[#7c8cff]/40 transition focus:border-[#7c8cff]/50 focus:ring-4" placeholder="At least 8 characters" />
          {state.fieldErrors?.password && <p className="mt-1 text-xs text-[#ff9aa8]">{state.fieldErrors.password[0]}</p>}
        </div>
        {state.message && !state.ok && <div className="rounded-xl border border-[#ff7b8a]/20 bg-[#ff7b8a]/10 px-4 py-3 text-sm text-[#ffb3bc]">{state.message}</div>}
        <button disabled={pending} className="w-full rounded-xl bg-[#7c8cff] px-4 py-3 text-sm font-semibold text-[#0a0b0f] transition hover:bg-[#93a0ff] disabled:opacity-60">{pending ? "Creating account..." : "Create account"}</button>
      </form>
      <p className="mt-6 text-sm text-[#9aa3b5]">Already have an account? <Link href="/login" className="text-[#aab4ff] hover:text-white">Log in</Link></p>
    </div>
  );
}
