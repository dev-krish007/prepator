export type ExecResult = {
  stdout: string;
  stderr: string;
  code: number | null;
  signal: string | null;
  timeMs?: number;
  memoryKb?: number;
  status: "OK" | "TLE" | "MLE" | "RE" | "CE" | "INTERNAL_ERROR";
  message?: string;
};

const PISTON_URL = process.env.PISTON_API_URL || "https://emkc.org/api/v2/piston";

const langMap: Record<string, { language: string; version: string; filename: string; compile?: string; run: string }> = {
  cpp: { language: "c++", version: "10.2.0", filename: "main.cpp", compile: "g++ -O2 -std=c++17 main.cpp -o main", run: "./main" },
  python: { language: "python", version: "3.10.0", filename: "main.py", run: "python3 main.py" },
  java: { language: "java", version: "15.0.2", filename: "Main.java", compile: "javac Main.java", run: "java Main" },
};

type PistonResponse = {
  compile?: { stdout?: string; stderr?: string; output?: string; code?: number | null; signal?: string | null };
  run?: { stdout?: string; stderr?: string; output?: string; code?: number | null; signal?: string | null };
};

export async function executeCode(opts: { language: "cpp" | "python" | "java"; code: string; stdin: string; timeLimitMs?: number }): Promise<ExecResult> {
  const provider = (process.env.CODE_EXECUTION_PROVIDER || "piston").toLowerCase();
  if (provider !== "piston") {
    return { stdout: "", stderr: "", code: null, signal: null, status: "INTERNAL_ERROR", message: `Code execution provider '${provider}' is not configured in this build. Set CODE_EXECUTION_PROVIDER=piston or implement the provider.` };
  }
  const cfg = langMap[opts.language];
  if (!cfg) return { stdout: "", stderr: "", code: null, signal: null, status: "INTERNAL_ERROR", message: "Unsupported language." };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), Math.max(5000, (opts.timeLimitMs || 2000) + 3000));
  try {
    const res = await fetch(`${PISTON_URL}/execute`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        language: cfg.language,
        version: cfg.version,
        files: [{ name: cfg.filename, content: opts.code }],
        stdin: opts.stdin || "",
        run_timeout: opts.timeLimitMs || 2000,
        compile_timeout: 10000,
        run_memory_limit: 256000000,
      }),
      signal: controller.signal,
      cache: "no-store",
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      return { stdout: "", stderr: text.slice(0, 2000), code: null, signal: null, status: "INTERNAL_ERROR", message: `Execution provider error (${res.status}).` };
    }
    const data = (await res.json()) as PistonResponse;
    const compile = data.compile;
    if (compile && compile.code !== 0 && (compile.stderr || compile.stdout || compile.output)) {
      return { stdout: compile.stdout || "", stderr: compile.stderr || compile.output || "", code: compile.code ?? null, signal: compile.signal ?? null, status: "CE" };
    }
    const run = data.run || {};
    const stdout = (run.stdout || "").toString();
    const stderr = (run.stderr || "").toString();
    const timedOut = run.signal === "SIGKILL" || /timed out|time limit/i.test(stderr) || (run.code === null && !!run.signal);
    if (timedOut) {
      return { stdout, stderr, code: run.code ?? null, signal: run.signal ?? null, status: "TLE", message: "Time limit exceeded." };
    }
    if (run.code !== 0) {
      return { stdout, stderr, code: run.code ?? null, signal: run.signal ?? null, status: "RE" };
    }
    return { stdout, stderr, code: 0, signal: null, status: "OK" };
  } catch (e: unknown) {
    const err = e as { name?: string; message?: string };
    if (err?.name === "AbortError") return { stdout: "", stderr: "", code: null, signal: null, status: "TLE", message: "Execution timed out." };
    return { stdout: "", stderr: err?.message || "Unknown error", code: null, signal: null, status: "INTERNAL_ERROR", message: "Code execution provider unavailable." };
  } finally {
    clearTimeout(timeout);
  }
}

export function normalizeOutput(s: string) {
  return s.replace(/\r\n/g, "\n").trimEnd();
}
