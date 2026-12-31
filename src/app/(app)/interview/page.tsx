import { getCurrentUser } from "@/server/auth";
import { AppShell } from "@/components/layout/app-shell";

export const dynamic = "force-dynamic";
export default async function InterviewPage() {
  const user = await getCurrentUser(); if (!user) return null;
  const sections = ["DSA","DBMS","Operating Systems","Computer Networks","OOP","SQL","Programming Fundamentals","Company-wise Questions","HR Interview"];
  return (
    <AppShell user={user}>
      <div className="space-y-6">
        <div>
          <p className="text-sm text-[#9aa3b5]">Interview Preparation</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">Interview prep</h1>
          <p className="mt-2 text-[#a7b0c2]">Structured technical and HR questions with explanations, bookmarks, and progress tracking.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {sections.map(s => (
            <div key={s} className="rounded-2xl border border-white/10 bg-[#12141a]/60 p-6">
              <h2 className="text-lg font-semibold text-white">{s}</h2>
              <p className="mt-2 text-sm leading-7 text-[#a7b0c2]">Practice questions, save important ones, and mark confidence as you improve.</p>
              <p className="mt-4 inline-flex rounded-full border border-[#7c8cff]/20 bg-[#7c8cff]/10 px-3 py-1 text-xs text-[#c7d0ff]">Content seeding + tracking in progress</p>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
