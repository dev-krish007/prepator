import { getCurrentUser } from "@/server/auth";
import { AppShell } from "@/components/layout/app-shell";
import { prisma } from "@/lib/db";
import Link from "next/link";

export const dynamic = "force-dynamic";

function diffClass(d: string) {
  if (d === "EASY") return "bg-[#86e8ad]/10 text-[#9ef0bc]";
  if (d === "MEDIUM") return "bg-[#f0c27a]/10 text-[#f3d49a]";
  return "bg-[#ff7b8a]/10 text-[#ffb3bc]";
}

type TopicRow = { name: string; slug: string; order: number };
type ProblemRow = {
  id: string; title: string; slug: string; difficulty: "EASY" | "MEDIUM" | "HARD";
  topics: { topic: { name: string; slug: string } }[];
};

export default async function ProblemsPage({ searchParams }: { searchParams: Promise<{ q?: string; difficulty?: string; topic?: string }> }) {
  const user = await getCurrentUser();
  if (!user) return null;
  const sp = await searchParams;
  const q = (sp.q || "").trim();
  const difficulty = (sp.difficulty || "").trim();
  const topic = (sp.topic || "").trim();

  let problems: ProblemRow[] = [];
  let topics: TopicRow[] = [];
  let solvedIds = new Set<string>();
  let dbOk = true;
  try {
    topics = await prisma.topic.findMany({ orderBy: { order: "asc" }, select: { name: true, slug: true, order: true } });
    const where: Record<string, unknown> = { isPublished: true };
    if (q) where.title = { contains: q, mode: "insensitive" };
    if (difficulty === "EASY" || difficulty === "MEDIUM" || difficulty === "HARD") where.difficulty = difficulty;
    if (topic) where.topics = { some: { topic: { slug: topic } } };
    problems = await prisma.problem.findMany({
      where,
      orderBy: [{ difficulty: "asc" }, { title: "asc" }],
      select: { id: true, title: true, slug: true, difficulty: true, topics: { include: { topic: { select: { name: true, slug: true } } } } },
    }) as ProblemRow[];
    const solved = await prisma.solvedProblem.findMany({ where: { userId: user.id }, select: { problemId: true } });
    solvedIds = new Set(solved.map((s) => s.problemId));
  } catch {
    dbOk = false;
  }

  return (
    <AppShell user={user}>
      <div className="space-y-6">
        <div>
          <p className="text-sm text-[#9aa3b5]">DSA Practice</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">Problem library</h1>
          <p className="mt-2 text-[#a7b0c2]">Curated problems with real submissions, verdicts, and progress tracking.</p>
        </div>

        {!dbOk && (
          <div className="rounded-2xl border border-[#f0c27a]/20 bg-[#f0c27a]/[0.06] p-5 text-sm text-[#f3d9a6]">
            Database not connected. Configure <code className="rounded bg-black/20 px-1.5 py-0.5">DATABASE_URL</code>, run migrations/push, then seed to load problems.
          </div>
        )}

        <form className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#12141a]/60 p-4 md:flex-row">
          <input name="q" defaultValue={q} placeholder="Search problems..." className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white outline-none focus:border-[#7c8cff]/50" />
          <select name="difficulty" defaultValue={difficulty} className="rounded-xl border border-white/10 bg-[#12141a] px-4 py-2.5 text-sm text-white outline-none">
            <option value="">All difficulties</option>
            <option value="EASY">Easy</option>
            <option value="MEDIUM">Medium</option>
            <option value="HARD">Hard</option>
          </select>
          <select name="topic" defaultValue={topic} className="rounded-xl border border-white/10 bg-[#12141a] px-4 py-2.5 text-sm text-white outline-none">
            <option value="">All topics</option>
            {topics.map((t) => <option key={t.slug} value={t.slug}>{t.name}</option>)}
          </select>
          <button className="rounded-xl bg-[#7c8cff] px-5 py-2.5 text-sm font-semibold text-[#0a0b0f] hover:bg-[#93a0ff]">Filter</button>
        </form>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#12141a]/50">
          <div className="grid grid-cols-[auto_1fr_auto_auto] gap-4 border-b border-white/8 px-5 py-3 text-xs font-medium uppercase tracking-wider text-[#8f98aa]">
            <span className="w-10">Status</span><span>Problem</span><span className="hidden w-28 sm:block">Topic</span><span className="w-24 text-right">Difficulty</span>
          </div>
          {problems.length === 0 ? (
            <div className="px-5 py-14 text-center">
              <p className="text-sm text-[#d7dce7]">{dbOk ? "No problems found." : "Problems will appear after database setup + seed."}</p>
              <p className="mt-1 text-xs text-[#8f98aa]">{dbOk ? "Try clearing filters." : "Run: npm run db:push && npm run db:seed"}</p>
            </div>
          ) : problems.map((p) => (
            <Link key={p.id} href={`/problems/${p.slug}`} className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-4 border-b border-white/6 px-5 py-4 transition hover:bg-white/[0.02] last:border-b-0">
              <span className="w-10 text-sm">{solvedIds.has(p.id) ? <span className="text-[#86e8ad]">✓</span> : <span className="text-[#555d6d]">•</span>}</span>
              <div>
                <p className="text-sm font-medium text-[#eef1f6]">{p.title}</p>
                <p className="mt-0.5 text-xs text-[#8f98aa] sm:hidden">{p.topics.map((t) => t.topic.name).slice(0, 2).join(", ")}</p>
              </div>
              <span className="hidden w-28 truncate text-xs text-[#9aa3b5] sm:block">{p.topics.map((t) => t.topic.name).slice(0, 2).join(", ")}</span>
              <span className={`w-24 rounded-full px-2.5 py-1 text-center text-[11px] font-medium ${diffClass(p.difficulty)}`}>{p.difficulty}</span>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
