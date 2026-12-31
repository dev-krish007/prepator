import { getCurrentUser } from "@/server/auth";
import { AppShell } from "@/components/layout/app-shell";

export const dynamic = "force-dynamic";
export default async function ProfilePage() {
  const user = await getCurrentUser(); if (!user) return null;
  return (
    <AppShell user={user}>
      <div className="space-y-6 max-w-3xl">
        <div>
          <p className="text-sm text-[#9aa3b5]">Account</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">Profile</h1>
          <p className="mt-2 text-[#a7b0c2]">Your account details. Profile editing and password reset will be expanded next.</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#12141a]/60 p-6 space-y-4">
          <div><p className="text-xs text-[#8f98aa] uppercase tracking-wider">Name</p><p className="mt-1 text-white">{user.name}</p></div>
          <div><p className="text-xs text-[#8f98aa] uppercase tracking-wider">Email</p><p className="mt-1 text-white">{user.email}</p></div>
          <div><p className="text-xs text-[#8f98aa] uppercase tracking-wider">Role</p><p className="mt-1 text-white">{user.role}</p></div>
        </div>
      </div>
    </AppShell>
  );
}
