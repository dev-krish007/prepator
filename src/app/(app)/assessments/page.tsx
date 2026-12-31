import { getCurrentUser } from "@/server/auth";
import { AppShell } from "@/components/layout/app-shell";

export const dynamic = "force-dynamic";
function Card({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#12141a]/60 p-6">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      <p className="mt-2 text-sm leading-7 text-[#a7b0c2]">{desc}</p>
      <p className="mt-4 inline-flex rounded-full border border-[#7c8cff]/20 bg-[#7c8cff]/10 px-3 py-1 text-xs text-[#c7d0ff]">In progress / being wired</p>
    </div>
  );
}

export default async function AssessmentsPage() {
  const user = await getCurrentUser(); if (!user) return null;
  return (
    <AppShell user={user}>
      <div className="space-y-6">
        <div>
          <p className="text-sm text-[#9aa3b5]">Mock Assessments</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">Assessments</h1>
          <p className="mt-2 text-[#a7b0c2]">Timed tests for aptitude, core CS, and coding. Results are saved to your account.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {["Quantitative Aptitude","Logical Reasoning","Verbal Ability","DBMS","Operating Systems","Computer Networks","OOP","Programming","Coding Assessments"].map(t => (
            <Card key={t} title={t} desc="Timed questions, navigation, mark-for-review, autosave, and detailed result review." />
          ))}
        </div>
      </div>
    </AppShell>
  );
}
