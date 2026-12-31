import { getCurrentUser } from "@/server/auth";
import { AppShell } from "@/components/layout/app-shell";

export const dynamic = "force-dynamic";
export default async function CareerPage() {
  const user = await getCurrentUser(); if (!user) return null;
  const tools = [
    ["Resume Builder","Create a structured resume with live preview and PDF export."],
    ["Resume Upload & Feedback","Upload your resume securely and get actionable feedback."],
    ["Skills Tracker","Track your technical and soft skills with levels."],
    ["Project Portfolio","Showcase projects with stack, links, and outcomes."],
    ["Placement Checklist","Follow a practical checklist from fundamentals to interview day."],
    ["Company Prep Resources","Organize company-specific preparation notes and resources."],
  ];
  return (
    <AppShell user={user}>
      <div className="space-y-6">
        <div>
          <p className="text-sm text-[#9aa3b5]">Career Tools</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">Career toolkit</h1>
          <p className="mt-2 text-[#a7b0c2]">Build your profile, resume, and portfolio alongside technical prep.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {tools.map(([t,d]) => (
            <div key={t} className="rounded-2xl border border-white/10 bg-[#12141a]/60 p-6">
              <h2 className="text-lg font-semibold text-white">{t}</h2>
              <p className="mt-2 text-sm leading-7 text-[#a7b0c2]">{d}</p>
              <p className="mt-4 inline-flex rounded-full border border-[#7c8cff]/20 bg-[#7c8cff]/10 px-3 py-1 text-xs text-[#c7d0ff]">Planned module</p>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
