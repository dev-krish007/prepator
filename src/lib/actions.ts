export type ActionState = { ok: boolean; message?: string; fieldErrors?: Record<string, string[]> };

export function zodFieldErrors(error: { flatten: () => { fieldErrors: Record<string, string[] | undefined> } }) {
  const flat = error.flatten().fieldErrors;
  const out: Record<string, string[]> = {};
  for (const [k, v] of Object.entries(flat)) if (v && v.length) out[k] = v;
  return out;
}
