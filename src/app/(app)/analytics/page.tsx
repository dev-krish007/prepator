import { getCurrentUser } from "@/server/auth";
import { AppShell } from "@/components/layout/app-shell";

export const dynamic = "force-dynamic";
export default async function AnalyticsPage() {
  const user = await getCurrentUser(); if (!user) return null;
  return (
    <AppShell user={user}>
      <div className="space-y-6">
        <div>
          <p className="text-sm text-[#9aa3b5]">Analytics</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">Performance analytics</h1>
          <p className="mt-2 text-[#a7b0c2]">Real metrics from your practice: solved count, accuracy, topic strength, and activity.</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#12141a]/60 p-8">
          <p className="text-[#d7dce7]">Analytics will populate from real submission and assessment data once the database is connected and you start practicing.</p>
          <p className="mt-3 text-sm text-[#8f98aa]">No fake charts. When data exists, you&apos;ll see topic-wise and difficulty-wise breakdowns here.</p>
        </div>
      </div>
    </AppShell>
  );
}
