import RegisterForm from "./register-form";
export const metadata = { title: "Create account" };
export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-[#0a0b0f] bg-grid">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-5 py-16 sm:px-8">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#12141a]/80 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur">
          <RegisterForm />
        </div>
      </div>
    </main>
  );
}
