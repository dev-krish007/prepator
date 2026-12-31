import Link from "next/link";
import { Terminal, LayoutDashboard, Code2, Timer, Brain, FileText, BarChart3, User, LogOut, Shield } from "lucide-react";
import { logoutAction } from "@/app/(auth)/actions";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/problems", label: "DSA Problems", icon: Code2 },
  { href: "/assessments", label: "Assessments", icon: Timer },
  { href: "/interview", label: "Interview Prep", icon: Brain },
  { href: "/career", label: "Career Tools", icon: FileText },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/profile", label: "Profile", icon: User },
];

export function AppShell({ children, user }: { children: React.ReactNode; user: { name: string; email: string; role: string } }) {
  return (
    <div className="min-h-screen bg-[#0a0b0f] text-white">
      <div className="mx-auto flex max-w-[1600px]">
        <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 border-r border-white/8 bg-[#0d0f14] px-4 py-5 lg:flex lg:flex-col">
          <Link href="/dashboard" className="flex items-center gap-3 px-2 py-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#7c8cff]/15 ring-1 ring-[#7c8cff]/30"><Terminal className="h-4 w-4 text-[#aab4ff]" /></div>
            <span className="text-lg font-semibold tracking-tight">PREPATOR</span>
          </Link>
          <nav className="mt-8 space-y-1">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#b8c0cf] transition hover:bg-white/[0.04] hover:text-white">
                <item.icon className="h-4 w-4" /> {item.label}
              </Link>
            ))}
            {user.role === "ADMIN" && (
              <Link href="/admin" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#b8c0cf] transition hover:bg-white/[0.04] hover:text-white">
                <Shield className="h-4 w-4" /> Admin
              </Link>
            )}
          </nav>
          <div className="mt-auto border-t border-white/8 pt-4">
            <div className="px-2">
              <p className="truncate text-sm font-medium text-white">{user.name}</p>
              <p className="truncate text-xs text-[#8f98aa]">{user.email}</p>
            </div>
            <form action={logoutAction} className="mt-3">
              <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#b8c0cf] transition hover:bg-white/[0.04] hover:text-white">
                <LogOut className="h-4 w-4" /> Log out
              </button>
            </form>
          </div>
        </aside>
        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/8 bg-[#0a0b0f]/80 px-5 py-4 backdrop-blur-xl sm:px-8 lg:hidden">
            <Link href="/dashboard" className="flex items-center gap-2 font-semibold"><Terminal className="h-4 w-4 text-[#aab4ff]" /> PREPATOR</Link>
            <form action={logoutAction}><button className="text-sm text-[#b8c0cf]">Log out</button></form>
          </header>
          <main className="px-5 py-6 sm:px-8 sm:py-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
