"use server";

import { prisma } from "@/lib/db";
import { registerSchema, loginSchema } from "@/lib/validators";
import { hashPassword, verifyPassword, signInUser, signOutUser } from "@/server/auth";
import { zodFieldErrors, type ActionState } from "@/lib/actions";
import { redirect } from "next/navigation";

function dbErrorMessage(e: unknown) {
  const msg = e instanceof Error ? e.message : String(e);
  if (
    msg.includes("Can't reach database server") ||
    msg.includes("P1001") ||
    msg.includes("PrismaClientInitializationError") ||
    msg.includes("Environment variable not found") ||
    msg.includes("Invalid `prisma")
  ) {
    return "Database not connected. Set a valid PostgreSQL DATABASE_URL in .env, then run: npm run db:push && npm run db:seed.";
  }
  if (msg.includes("P2021") || msg.includes("does not exist")) {
    return "Database tables are missing. Run: npm run db:push && npm run db:seed.";
  }
  return "Something went wrong. Please try again.";
}

export async function registerAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return { ok: false, message: "Please fix the highlighted fields.", fieldErrors: zodFieldErrors(parsed.error) };

  const email = parsed.data.email.toLowerCase();
  try {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return { ok: false, message: "An account with this email already exists." };

    const passwordHash = await hashPassword(parsed.data.password);
    const user = await prisma.user.create({
      data: { name: parsed.data.name.trim(), email, passwordHash, role: "STUDENT" },
      select: { id: true, email: true, name: true, role: true },
    });

    await signInUser(user);
  } catch (e) {
    return { ok: false, message: dbErrorMessage(e) };
  }
  redirect("/dashboard");
}

export async function loginAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return { ok: false, message: "Please fix the highlighted fields.", fieldErrors: zodFieldErrors(parsed.error) };

  const email = parsed.data.email.toLowerCase();
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return { ok: false, message: "Invalid email or password." };

    const ok = await verifyPassword(parsed.data.password, user.passwordHash);
    if (!ok) return { ok: false, message: "Invalid email or password." };

    await signInUser({ id: user.id, email: user.email, name: user.name, role: user.role });
  } catch (e) {
    return { ok: false, message: dbErrorMessage(e) };
  }
  redirect("/dashboard");
}

export async function logoutAction() {
  await signOutUser();
  redirect("/");
}
