import { getCurrentUser } from "@/server/auth";
import { AppShell } from "@/components/layout/app-shell";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";
export default async function AdminPage() {
  const user = await getCurrentUser(); if (!user) return null;
  if (user.role !== "ADMIN") redirect("/dashboard");
  return (
    <AppShell user={user}>
      <div className="space-y-6">
        <div>
          <p className="text-sm text-[#9aa3b5]">Administration</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">Admin panel</h1>
          <p className="mt-2 text-[#a7b0c2]">Manage users, problems, assessments, and content. (Admin tools will be expanded.)</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#12141a]/60 p-6">
          <p className="text-sm text-[#d7dce7]">Admin access confirmed for <span className="text-white">{user.email}</span>.</p>
          <p className="mt-2 text-sm text-[#8f98aa]">Use Prisma Studio (<code className="rounded bg-black/20 px-1.5 py-0.5">npm run db:studio</code>) for full data management in local/dev for now.</p>
        </div>
      </div>
    </AppShell>
  );
}
