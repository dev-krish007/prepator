import Link from "next/link";
import { ArrowRight, Code2, BarChart3, Brain, Shield, Timer, Sparkles, CheckCircle2, Terminal, FileText, ChevronRight } from "lucide-react";

const features = [
  { icon: Code2, title: "DSA Workspace", desc: "Practice curated data structures and algorithms with a real coding environment, test cases, and instant verdicts." },
  { icon: Timer, title: "Mock Assessments", desc: "Timed aptitude, CS fundamentals, and coding tests that simulate real placement assessments." },
  { icon: BarChart3, title: "Performance Analytics", desc: "Track accuracy, topic strength, activity, and progress with clear, data-backed insights." },
  { icon: Brain, title: "Interview Prep", desc: "Structured technical and HR question banks with explanations, bookmarks, and progress tracking." },
  { icon: FileText, title: "Career Tools", desc: "Build resumes, track skills, manage projects, and follow a focused placement checklist." },
  { icon: Shield, title: "Built for Serious Prep", desc: "Secure accounts, real progress tracking, and a clean workflow designed for daily practice." },
];

const steps = [
  { n: "01", title: "Pick a goal", desc: "Choose DSA, core subjects, aptitude, or interview prep based on your target roles." },
  { n: "02", title: "Practice with intent", desc: "Solve problems, take timed tests, and review mistakes with actionable feedback." },
  { n: "03", title: "Track and improve", desc: "Use analytics to find weak areas and build a consistent placement-ready routine." },
];

const faqs = [
  { q: "Who is PREPATOR for?", a: "Engineering students, CSE/IT students, placement aspirants, and freshers preparing for coding interviews and company assessments." },
  { q: "Does PREPATOR track real progress?", a: "Yes. Solved problems, submissions, assessment attempts, and activity are stored in your account and used to power your dashboard and analytics." },
  { q: "Can I run code on the platform?", a: "Yes. PREPATOR includes a Monaco-based coding workspace. Code execution runs through a configurable isolated execution provider (set via environment variables) so submissions are evaluated safely." },
  { q: "Is this a guarantee of placement?", a: "No. PREPATOR helps you prepare with structure and practice, but placement outcomes depend on many factors beyond the platform." },
];

function PreviewCard({ title, label, children }: { title: string; label: string; children: React.ReactNode }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#12141a]/80 p-5 shadow-[0_10px_40px_rgba(0,0,0,0.25)] transition duration-300 hover:-translate-y-1 hover:border-[#7c8cff]/40">
      <div className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100" style={{background:"radial-gradient(500px circle at 20% 0%, rgba(124,140,255,0.12), transparent 40%)"}} />
      <div className="relative">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#9aa3b5] uppercase">{label}</p>
            <h3 className="mt-1 text-lg font-semibold text-white">{title}</h3>
          </div>
          <div className="h-2 w-2 rounded-full bg-[#7c8cff] shadow-[0_0_0_6px_rgba(124,140,255,0.12)]" />
        </div>
        {children}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0b0f] text-white">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-white/8 bg-[#0a0b0f]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#7c8cff]/15 ring-1 ring-[#7c8cff]/30">
              <Terminal className="h-4.5 w-4.5 text-[#aab4ff]" />
            </div>
            <span className="text-lg font-semibold tracking-tight">PREPATOR</span>
          </Link>
          <nav className="hidden items-center gap-7 text-sm text-[#b7bfce] md:flex">
            <a href="#features" className="transition hover:text-white">Features</a>
            <a href="#workspace" className="transition hover:text-white">Workspace</a>
            <a href="#how" className="transition hover:text-white">How it works</a>
            <a href="#faq" className="transition hover:text-white">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="hidden rounded-full px-4 py-2 text-sm text-[#c7ceda] transition hover:bg-white/5 hover:text-white sm:inline-flex">Log in</Link>
            <Link href="/register" className="inline-flex items-center gap-2 rounded-full bg-[#7c8cff] px-4 py-2 text-sm font-medium text-[#0a0b0f] transition hover:bg-[#93a0ff]">
              Get started <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/8">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute left-1/2 top-[-120px] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[#7c8cff]/18 blur-3xl" />
        <div className="absolute right-[10%] top-[20%] h-[260px] w-[260px] rounded-full bg-[#9ae6b4]/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-28">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-[#c5ccda]">
              <Sparkles className="h-3.5 w-3.5 text-[#9fb0ff]" />
              Placement prep, built like a real product
            </div>
            <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Prepare smarter.
              <span className="block text-[#aab4ff]">Perform better.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#aeb7c8]">
              PREPATOR brings DSA practice, mock assessments, interview prep, career tools, and real analytics into one focused platform—so you know exactly what to do next.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/register" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0a0b0f] transition hover:bg-[#e9ecf2]">
                Start preparing <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#features" className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.02] px-6 py-3 text-sm font-medium text-white transition hover:bg-white/[0.06]">
                Explore features
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#9aa3b5]">
              {["Real progress tracking", "Timed mock tests", "Secure & private"].map((t) => (
                <span key={t} className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#86e8ad]" />{t}</span>
              ))}
            </div>
          </div>

          {/* Product preview */}
          <div className="relative">
            <div className="rounded-2xl border border-white/10 bg-[#111318]/90 p-3 shadow-[0_20px_80px_rgba(0,0,0,0.45)]">
              <div className="flex items-center gap-2 border-b border-white/8 px-3 pb-3">
                <div className="flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-white/15"/><span className="h-2.5 w-2.5 rounded-full bg-white/15"/><span className="h-2.5 w-2.5 rounded-full bg-white/15"/></div>
                <div className="ml-3 rounded-md bg-white/[0.04] px-3 py-1 text-[11px] text-[#8f98aa]">prepator.app/dashboard</div>
              </div>
              <div className="grid gap-3 p-3 sm:grid-cols-2">
                <div className="rounded-xl border border-white/8 bg-[#171a21] p-4">
                  <p className="text-xs text-[#97a1b4]">Weekly progress</p>
                  <p className="mt-2 text-2xl font-semibold">12 <span className="text-sm font-normal text-[#97a1b4]">problems</span></p>
                  <div className="mt-4 flex items-end gap-2 h-24">
                    {[35,55,40,75,60,90,70].map((h,i)=>(
                      <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-[#7c8cff]/30 to-[#9fb0ff]" style={{height:`${h}%`}} />
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-white/8 bg-[#171a21] p-4">
                  <p className="text-xs text-[#97a1b4]">Next up</p>
                  <div className="mt-3 space-y-3">
                    {[
                      {t:"Two Sum", m:"Arrays • Easy", c:"text-[#86e8ad]"},
                      {t:"Valid Parentheses", m:"Stacks • Easy", c:"text-[#86e8ad]"},
                      {t:"Binary Search", m:"Searching • Easy", c:"text-[#f0c27a]"},
                    ].map((x)=>(
                      <div key={x.t} className="flex items-center justify-between rounded-lg bg-white/[0.03] px-3 py-2">
                        <div><p className="text-sm text-[#edf0f6]">{x.t}</p><p className="text-[11px] text-[#8f98aa]">{x.m}</p></div>
                        <ChevronRight className={`h-4 w-4 ${x.c}`} />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-white/8 bg-[#171a21] p-4 sm:col-span-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-[#97a1b4]">Readiness snapshot</p>
                      <p className="mt-1 text-sm text-[#d7dce7]">Based on your real activity — not a placement guarantee.</p>
                    </div>
                    <div className="rounded-full border border-[#86e8ad]/20 bg-[#86e8ad]/10 px-3 py-1 text-xs text-[#9ef0bc]">On track</div>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {[{l:"DSA",v:68},{l:"Core CS",v:54},{l:"Aptitude",v:72}].map(s=>(
                      <div key={s.l}>
                        <div className="mb-1.5 flex justify-between text-[11px] text-[#9aa3b5]"><span>{s.l}</span><span>{s.v}%</span></div>
                        <div className="h-1.5 rounded-full bg-white/8"><div className="h-1.5 rounded-full bg-[#7c8cff]" style={{width:`${s.v}%`}}/></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-[0.16em] text-[#9fb0ff] uppercase">Everything in one place</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Built for the full placement journey.</h2>
          <p className="mt-4 text-lg leading-8 text-[#aeb7c8]">No scattered tabs. Practice, test, revise, and track—inside one calm, focused workspace.</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="group rounded-2xl border border-white/10 bg-[#12141a]/60 p-6 transition duration-300 hover:border-[#7c8cff]/35 hover:bg-[#141720]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#7c8cff]/12 text-[#aab4ff] ring-1 ring-[#7c8cff]/20">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-7 text-[#a7b0c2]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Workspace preview */}
      <section id="workspace" className="border-y border-white/8 bg-[#0d0f14]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <div>
              <p className="text-sm font-medium tracking-[0.16em] text-[#9fb0ff] uppercase">The workspace</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Practice feels real, not theoretical.</h2>
              <p className="mt-4 text-lg leading-8 text-[#aeb7c8]">A clean coding workspace, realistic mock tests, and analytics that actually reflect your work.</p>
              <div className="mt-8 space-y-4">
                {["Monaco-powered editor with run/submit flow","Sample + hidden test-case evaluation","Verdicts, history, and topic-wise progress"].map(t=>(
                  <div key={t} className="flex items-start gap-3 text-sm text-[#c9d1de]"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#86e8ad]" /><span>{t}</span></div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0f1117] shadow-[0_20px_80px_rgba(0,0,0,0.35)] overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-[#e7eaf1]">Two Sum</span>
                  <span className="rounded-full bg-[#86e8ad]/10 px-2.5 py-0.5 text-[11px] text-[#9ef0bc]">Easy</span>
                </div>
                <div className="flex gap-2">
                  <span className="rounded-md bg-white/[0.05] px-3 py-1.5 text-xs text-[#cfd5e2]">Run</span>
                  <span className="rounded-md bg-[#7c8cff] px-3 py-1.5 text-xs font-medium text-[#0a0b0f]">Submit</span>
                </div>
              </div>
              <div className="grid md:grid-cols-2">
                <div className="border-b border-white/8 p-4 font-mono text-[12px] leading-6 text-[#c9d2e3] md:border-b-0 md:border-r">
                  <div><span className="text-[#c792ea]">#include</span> <span className="text-[#c3e88d]">&lt;bits/stdc++.h&gt;</span></div>
                  <div><span className="text-[#c792ea]">using namespace</span> std;</div>
                  <div className="mt-2"><span className="text-[#82aaff]">vector</span>&lt;<span className="text-[#82aaff]">int</span>&gt; <span className="text-[#ffcb6b]">twoSum</span>(vector&lt;int&gt;&amp; nums, int target) {'{'}</div>
                  <div className="pl-4">unordered_map&lt;int,int&gt; mp;</div>
                  <div className="pl-4"><span className="text-[#c792ea]">for</span> (int i = 0; i &lt; nums.size(); i++) {'{'}</div>
                  <div className="pl-8">int need = target - nums[i];</div>
                  <div className="pl-8"><span className="text-[#c792ea]">if</span> (mp.count(need)) <span className="text-[#c792ea]">return</span> {'{'}mp[need], i{'}'};</div>
                  <div className="pl-8">mp[nums[i]] = i;</div>
                  <div className="pl-4">{'}'}</div>
                  <div className="pl-4"><span className="text-[#c792ea]">return</span> {'{}'};</div>
                  <div>{'}'}</div>
                </div>
                <div className="p-4">
                  <p className="text-xs font-medium text-[#97a1b4] uppercase tracking-wider">Test results</p>
                  <div className="mt-3 space-y-2">
                    {["Case 1","Case 2","Case 3"].map((c)=>(
                      <div key={c} className="flex items-center justify-between rounded-lg bg-white/[0.03] px-3 py-2 text-sm">
                        <span className="text-[#cfd5e2]">{c} <span className="text-[#7f8899]">• sample</span></span>
                        <span className="text-[#86e8ad]">Passed</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 rounded-lg border border-[#86e8ad]/20 bg-[#86e8ad]/[0.06] p-3">
                    <p className="text-sm font-medium text-[#a8f0c2]">Accepted</p>
                    <p className="mt-1 text-xs text-[#9fb8aa]">3/3 test cases passed • 12 ms</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3" id="previews">
            <PreviewCard label="Assessments" title="Timed, realistic tests">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm"><span className="text-[#cfd5e2]">Aptitude Mock #1</span><span className="text-[#f0c27a]">24:10 left</span></div>
                <div className="h-1.5 rounded-full bg-white/8"><div className="h-1.5 w-[62%] rounded-full bg-[#f0c27a]"/></div>
                <div className="grid grid-cols-5 gap-1.5 pt-1">{Array.from({length:10}).map((_,i)=>(<div key={i} className={`h-7 rounded ${i<4?'bg-[#7c8cff]/30 text-[#cdd4ff]':i===4?'bg-[#f0c27a]/20 ring-1 ring-[#f0c27a]/40':'bg-white/[0.04]'} flex items-center justify-center text-[10px]`}>{i+1}</div>))}</div>
              </div>
            </PreviewCard>
            <PreviewCard label="Analytics" title="See what to fix next">
              <div className="space-y-3">
                {[{t:"Arrays",v:82,c:"bg-[#86e8ad]"},{t:"DP",v:34,c:"bg-[#f0c27a]"},{t:"Graphs",v:48,c:"bg-[#7c8cff]"}].map(r=>(
                  <div key={r.t}><div className="mb-1 flex justify-between text-xs text-[#aab2c3]"><span>{r.t}</span><span>{r.v}%</span></div><div className="h-1.5 rounded-full bg-white/8"><div className={`h-1.5 rounded-full ${r.c}`} style={{width:`${r.v}%`}}/></div></div>
                ))}
                <p className="pt-1 text-[11px] text-[#8f98aa]">Calculated from your real submissions.</p>
              </div>
            </PreviewCard>
            <PreviewCard label="Interview prep" title="Answer with confidence">
              <div className="space-y-2.5">
                {["Explain DBMS normalization.","What is a deadlock in OS?","Tell me about yourself."].map((q,i)=>(
                  <div key={q} className="rounded-lg bg-white/[0.03] px-3 py-2.5 text-sm text-[#d4dae6] flex gap-2"><span className="text-[#7c8cff]">{i+1}.</span><span>{q}</span></div>
                ))}
              </div>
            </PreviewCard>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-[0.16em] text-[#9fb0ff] uppercase">How it works</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">A simple routine that compounds.</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="rounded-2xl border border-white/10 bg-[#12141a]/50 p-6">
              <p className="font-mono text-sm text-[#9fb0ff]">{s.n}</p>
              <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-7 text-[#a7b0c2]">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-white/8 bg-[#0d0f14]">
        <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="text-center">
            <p className="text-sm font-medium tracking-[0.16em] text-[#9fb0ff] uppercase">FAQ</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Clear answers. No hype.</h2>
          </div>
          <div className="mt-12 space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-white/10 bg-[#12141a]/50 p-5 open:border-[#7c8cff]/25">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-[#eef1f6]">
                  {f.q}
                  <span className="text-[#8f98aa] transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 pr-6 text-sm leading-7 text-[#a7b0c2]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#7c8cff]/20 bg-gradient-to-br from-[#141828] to-[#101218] px-8 py-14 text-center sm:px-14">
          <div className="absolute inset-0 bg-grid opacity-20" />
          <div className="relative">
            <p className="text-sm font-medium tracking-[0.16em] text-[#9fb0ff] uppercase">Ready when you are</p>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">Make your preparation measurable.</h2>
            <p className="mx-auto mt-4 max-w-xl text-[#aeb7c8]">Create your account, solve your first problem, and build momentum—one day at a time.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/register" className="inline-flex items-center gap-2 rounded-full bg-[#7c8cff] px-7 py-3 text-sm font-semibold text-[#0a0b0f] transition hover:bg-[#93a0ff]">Create free account <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/login" className="inline-flex items-center gap-2 rounded-full border border-white/12 px-7 py-3 text-sm font-medium text-white transition hover:bg-white/[0.05]">I have an account</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#7c8cff]/15 ring-1 ring-[#7c8cff]/30"><Terminal className="h-4 w-4 text-[#aab4ff]" /></div>
              <span className="font-semibold">PREPATOR</span>
            </div>
            <p className="mt-3 text-sm text-[#8f98aa]">Prepare Smarter. Perform Better. Get Placement Ready.</p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#a7b0c2]">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#workspace" className="hover:text-white">Workspace</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
            <Link href="/login" className="hover:text-white">Log in</Link>
            <Link href="/register" className="hover:text-white">Sign up</Link>
          </div>
        </div>
        <div className="border-t border-white/6 px-5 py-5 text-center text-xs text-[#7f8899] sm:px-8">
          © {new Date().getFullYear()} PREPATOR. Built for focused placement preparation.
        </div>
      </footer>
    </div>
  );
}
