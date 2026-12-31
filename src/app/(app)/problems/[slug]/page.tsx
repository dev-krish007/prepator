import { getCurrentUser } from "@/server/auth";
import { AppShell } from "@/components/layout/app-shell";
import { prisma } from "@/lib/db";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

function diffClass(d: string) {
  if (d === "EASY") return "bg-[#86e8ad]/10 text-[#9ef0bc]";
  if (d === "MEDIUM") return "bg-[#f0c27a]/10 text-[#f3d49a]";
  return "bg-[#ff7b8a]/10 text-[#ffb3bc]";
}

type ProblemDetail = {
  title: string; slug: string; difficulty: "EASY"|"MEDIUM"|"HARD"; statement: string;
  constraints: string | null; inputFormat: string | null; outputFormat: string | null;
  hints: string[]; editorial: string | null; starterCode: string | null;
  topics: { topic: { name: string; slug: string } }[];
  testCases: { id: string; input: string; expectedOutput: string }[];
};

export default async function ProblemDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const user = await getCurrentUser();
  if (!user) return null;
  const { slug } = await params;

  let problem: ProblemDetail | null = null;
  let dbOk = true;
  try {
    problem = await prisma.problem.findUnique({
      where: { slug },
      include: { topics: { include: { topic: true } }, testCases: { where: { isSample: true }, orderBy: { order: "asc" } } },
    }) as ProblemDetail | null;
  } catch {
    dbOk = false;
  }

  if (!dbOk) {
    return (
      <AppShell user={user}>
        <div className="rounded-2xl border border-[#f0c27a]/20 bg-[#f0c27a]/[0.06] p-6 text-sm text-[#f3d9a6]">
          Database not connected. Configure DATABASE_URL and seed data to view problems.
        </div>
      </AppShell>
    );
  }
  if (!problem) notFound();

  const starter = (() => { try { return JSON.parse(problem.starterCode || "{}") as { cpp?: string }; } catch { return {} as { cpp?: string }; } })();

  return (
    <AppShell user={user}>
      <div className="space-y-6">
        <div className="flex items-center gap-2 text-sm text-[#8f98aa]">
          <Link href="/problems" className="hover:text-white">Problems</Link>
          <span>/</span>
          <span className="text-[#cfd5e2]">{problem.title}</span>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="rounded-2xl border border-white/10 bg-[#12141a]/60 p-6">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-semibold text-white">{problem.title}</h1>
                <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${diffClass(problem.difficulty)}`}>{problem.difficulty}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {problem.topics.map((t) => (
                  <span key={t.topic.slug} className="rounded-full bg-white/[0.05] px-2.5 py-1 text-[11px] text-[#c7ceda]">{t.topic.name}</span>
                ))}
              </div>
              <div className="mt-6 whitespace-pre-wrap text-sm leading-7 text-[#d7dce7]">{problem.statement}</div>

              {problem.constraints && (
                <div className="mt-6">
                  <h2 className="text-sm font-semibold text-white">Constraints</h2>
                  <pre className="mt-2 whitespace-pre-wrap text-sm text-[#b8c0cf]">{problem.constraints}</pre>
                </div>
              )}
              {(problem.inputFormat || problem.outputFormat) && (
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {problem.inputFormat && <div><h2 className="text-sm font-semibold text-white">Input format</h2><pre className="mt-2 whitespace-pre-wrap text-sm text-[#b8c0cf]">{problem.inputFormat}</pre></div>}
                  {problem.outputFormat && <div><h2 className="text-sm font-semibold text-white">Output format</h2><pre className="mt-2 whitespace-pre-wrap text-sm text-[#b8c0cf]">{problem.outputFormat}</pre></div>}
                </div>
              )}
              {problem.testCases?.length > 0 && (
                <div className="mt-6">
                  <h2 className="text-sm font-semibold text-white">Sample cases</h2>
                  <div className="mt-3 space-y-3">
                    {problem.testCases.map((tc, i) => (
                      <div key={tc.id} className="rounded-xl border border-white/8 bg-black/20 p-4">
                        <p className="text-xs text-[#8f98aa]">Example {i + 1}</p>
                        <div className="mt-2 grid gap-3 sm:grid-cols-2">
                          <div><p className="text-[11px] uppercase tracking-wider text-[#8f98aa]">Input</p><pre className="mt-1 whitespace-pre-wrap text-sm text-[#e7eaf1]">{tc.input}</pre></div>
                          <div><p className="text-[11px] uppercase tracking-wider text-[#8f98aa]">Expected output</p><pre className="mt-1 whitespace-pre-wrap text-sm text-[#e7eaf1]">{tc.expectedOutput}</pre></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {problem.hints?.length > 0 && (
              <div className="rounded-2xl border border-white/10 bg-[#12141a]/60 p-6">
                <h2 className="text-sm font-semibold text-white">Hints</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[#b8c0cf]">
                  {problem.hints.map((h, i) => <li key={i}>{h}</li>)}
                </ul>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-white/10 bg-[#12141a]/60 p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-white">Coding workspace</h2>
                <span className="rounded-full border border-[#f0c27a]/20 bg-[#f0c27a]/10 px-2.5 py-1 text-[11px] text-[#f3d49a]">Run/Submit wiring next</span>
              </div>
              <p className="mt-2 text-sm text-[#a7b0c2]">Monaco editor + isolated execution adapter is included in the codebase. Full run/submit UI wiring is the next implementation step (requires DB + execution provider config).</p>
              <div className="mt-4">
                <p className="text-xs text-[#8f98aa] mb-2">Starter code (C++)</p>
                <pre className="overflow-auto rounded-xl border border-white/8 bg-[#0b0d12] p-4 text-xs leading-6 text-[#d7dce7]"><code>{starter.cpp || "// Starter code will appear here after seeding/config."}</code></pre>
              </div>
              <div className="mt-4 rounded-xl border border-white/8 bg-black/20 p-4 text-sm text-[#a7b0c2]">
                <p className="font-medium text-[#e7eaf1]">To enable execution</p>
                <p className="mt-1">Set <code className="rounded bg-white/5 px-1">CODE_EXECUTION_PROVIDER=piston</code> and a reachable <code className="rounded bg-white/5 px-1">PISTON_API_URL</code> in <code className="rounded bg-white/5 px-1">.env</code>.</p>
              </div>
            </div>

            {problem.editorial && (
              <details className="rounded-2xl border border-white/10 bg-[#12141a]/60 p-6">
                <summary className="cursor-pointer text-sm font-semibold text-white">Editorial</summary>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-[#b8c0cf]">{problem.editorial}</p>
              </details>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
