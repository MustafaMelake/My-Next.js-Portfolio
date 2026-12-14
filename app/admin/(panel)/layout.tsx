import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import { requireAdmin } from "@/lib/auth/guard";
import { logout } from "@/lib/admin/actions";
import { connectToDatabase } from "@/lib/mongodb";
import Message from "@/lib/models/Message";
import { AdminNav } from "./AdminNav";

async function unreadCount(): Promise<number | null> {
  try {
    await connectToDatabase();
    return await Message.countDocuments({ read: { $ne: true } });
  } catch {
    return null;
  }
}

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const unread = await unreadCount();

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-6 py-3">
          <Link href="/admin" className="text-lg font-bold tracking-tighter">
            MUSTAFA<span className="text-primary">.dev</span>
          </Link>
          <AdminNav unread={unread ?? 0} />
          <div className="ml-auto flex items-center gap-1">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              <ExternalLink size={14} aria-hidden />
              View site
            </Link>
            <form action={logout}>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              >
                <LogOut size={14} aria-hidden />
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
    </>
  );
}
