import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth/guard";
import { adminConfigured } from "@/lib/auth/session";
import { LoginForm } from "./LoginForm";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");

  return (
    <main className="flex min-h-dvh items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <p className="text-xl font-bold tracking-tighter">
          MUSTAFA<span className="text-primary">.dev</span>
        </p>
        <h1 className="mt-6 text-2xl font-bold tracking-tight">Sign in to your dashboard</h1>
        <p className="mt-2 text-sm text-slate-600">
          Manage the projects on your site and read messages from the contact form.
        </p>
        {adminConfigured() ? (
          <LoginForm />
        ) : (
          <p className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            The dashboard is switched off. Add an <code>ADMIN_PASSWORD</code> environment
            variable (in <code>.env.local</code> or on Vercel) and restart the site.
          </p>
        )}
      </div>
    </main>
  );
}
