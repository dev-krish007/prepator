import { getCurrentUser } from "@/server/auth";
import { AppShell } from "@/components/layout/app-shell";
import { prisma } from "@/lib/db";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Clock, Target, Flame } from "lucide-react";

export const dynamic = "force-dynamic";

async function getDashboardData(userId: string) {
  try {
    const [solvedCount, submissions, attempts, bookmarks] = await Promise.all([
      prisma.solvedProblem.count({ where: { userId } }),
      prisma.submission.findMany({ where: { userId, isRun: false }, orderBy: { createdAt: "desc" }, take: 5, include: { problem: { select: { title: true, slug: true } } } }),
      prisma.assessmentAttempt.findMany({ where: { userId }, orderBy: { startedAt: "desc" }, take: 5, include: { assessment: { select: { title: true, category: true } } } }),
      prisma.bookmark.count({ where: { userId } }),
    ]);
    const totalProblems = await prisma.problem.count({ where: { isPublished: true } });
    return { solvedCount, submissions, attempts, bookmarks, totalProblems, dbOk: true };
  } catch {
    return { solvedCount: 0, submissions: [], attempts: [], bookmarks: 0, totalProblems: 0, dbOk: false };
  }
}

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) return null;
  const data = await getDashboardData(user.id);
  const firstName = user.name.split(" ")[0];

  return (
    <AppShell user={user}>
      <div className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-[#9aa3b5]">Dashboard</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">Welcome back, {firstName}.</h1>
            <p className="mt-2 text-[#a7b0c2]">Here&apos;s your real preparation snapshot. No fake stats—just your progress.</p>
          </div>
          <Link href="/problems" className="inline-flex items-center gap-2 rounded-full bg-[#7c8cff] px-5 py-2.5 text-sm font-semibold text-[#0a0b0f] hover:bg-[#93a0ff]">
            Practice DSA <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {!data.dbOk && (
          <div className="rounded-2xl border border-[#f0c27a]/20 bg-[#f0c27a]/[0.06] p-5 text-sm text-[#f3d9a6]">
            <p className="font-medium text-[#ffe7b8]">Database not connected yet.</p>
            <p className="mt-1 text-[#e7cf9b]">Set <code className="rounded bg-black/20 px-1.5 py-0.5">DATABASE_URL</code> in <code className="rounded bg-black/20 px-1.5 py-0.5">.env</code>, then run <code className="rounded bg-black/20 px-1.5 py-0.5">npm run db:push</code> and <code className="rounded bg-black/20 px-1.5 py-0.5">npm run db:seed</code>. The UI is ready; stats will appear once connected.</p>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Problems solved", value: data.solvedCount, sub: `out of ${data.totalProblems} published`, icon: CheckCircle2, color: "text-[#86e8ad]" },
            { label: "Submissions", value: data.submissions.length, sub: "recent tracked", icon: Clock, color: "text-[#aab4ff]" },
            { label: "Bookmarks", value: data.bookmarks, sub: "saved problems", icon: BookOpen, color: "text-[#f0c27a]" },
            { label: "Assessment attempts", value: data.attempts.length, sub: "recent tracked", icon: Target, color: "text-[#9ae6b4]" },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-white/10 bg-[#12141a]/70 p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#9aa3b5]">{s.label}</p>
                <s.icon className={`h-4 w-4 ${s.color}`} />
              </div>
              <p className="mt-3 text-3xl font-semibold text-white">{s.value}</p>
              <p className="mt-1 text-xs text-[#7f8899]">{s.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#12141a]/70 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Recent submissions</h2>
              <Link href="/problems" className="text-sm text-[#aab4ff] hover:text-white">View problems</Link>
            </div>
            <div className="mt-5 space-y-3">
              {data.submissions.length === 0 ? (
                <div className="rounded-xl border border-dashed border-white/10 px-4 py-8 text-center">
                  <p className="text-sm text-[#d7dce7]">No submissions yet</p>
                  <p className="mt-1 text-xs text-[#8f98aa]">Solve your first problem to see real activity here.</p>
                  <Link href="/problems" className="mt-4 inline-flex text-sm text-[#aab4ff] hover:text-white">Browse problems →</Link>
                </div>
              ) : data.submissions.map((s) => (
                <div key={s.id} className="flex items-center justify-between rounded-xl bg-white/[0.03] px-4 py-3">
                  <div>
                    <p className="text-sm text-[#eef1f6]">{s.problem.title}</p>
                    <p className="text-xs text-[#8f98aa]">{new Date(s.createdAt).toLocaleString("en-IN")}</p>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-[11px] ${s.status === "ACCEPTED" ? "bg-[#86e8ad]/10 text-[#9ef0bc]" : "bg-white/[0.06] text-[#c7ceda]"}`}>{s.status.replaceAll("_"," ")}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#12141a]/70 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Recent assessment attempts</h2>
              <Link href="/assessments" className="text-sm text-[#aab4ff] hover:text-white">View assessments</Link>
            </div>
            <div className="mt-5 space-y-3">
              {data.attempts.length === 0 ? (
                <div className="rounded-xl border border-dashed border-white/10 px-4 py-8 text-center">
                  <p className="text-sm text-[#d7dce7]">No assessment attempts yet</p>
                  <p className="mt-1 text-xs text-[#8f98aa]">Take a mock test to track your performance.</p>
                  <Link href="/assessments" className="mt-4 inline-flex text-sm text-[#aab4ff] hover:text-white">Explore assessments →</Link>
                </div>
              ) : data.attempts.map((a) => (
                <div key={a.id} className="flex items-center justify-between rounded-xl bg-white/[0.03] px-4 py-3">
                  <div>
                    <p className="text-sm text-[#eef1f6]">{a.assessment.title}</p>
                    <p className="text-xs text-[#8f98aa]">{a.assessment.category.replaceAll("_"," ")}</p>
                  </div>
                  <span className="text-sm text-[#cfd5e2]">{a.score}/{a.totalPoints}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#12141a]/50 p-6">
          <div className="flex items-start gap-3">
            <Flame className="mt-0.5 h-5 w-5 text-[#f0c27a]" />
            <div>
              <h2 className="font-semibold">Daily focus</h2>
              <p className="mt-1 text-sm text-[#a7b0c2]">Consistency beats intensity. Start with one DSA problem and one core-CS revision block today.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href="/problems" className="rounded-full border border-white/10 px-4 py-2 text-sm hover:bg-white/[0.04]">Solve a problem</Link>
                <Link href="/assessments" className="rounded-full border border-white/10 px-4 py-2 text-sm hover:bg-white/[0.04]">Take an assessment</Link>
                <Link href="/interview" className="rounded-full border border-white/10 px-4 py-2 text-sm hover:bg-white/[0.04]">Practice interview</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
