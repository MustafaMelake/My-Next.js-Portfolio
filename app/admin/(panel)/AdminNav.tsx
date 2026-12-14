"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function AdminNav({ unread }: { unread: number }) {
  const path = usePathname();
  const onMessages = path.startsWith("/admin/messages");

  const item = (active: boolean) =>
    cn(
      "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
      active ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    );

  return (
    <nav aria-label="Dashboard" className="flex items-center gap-1">
      <Link href="/admin" aria-current={!onMessages ? "page" : undefined} className={item(!onMessages)}>
        Projects
      </Link>
      <Link
        href="/admin/messages"
        aria-current={onMessages ? "page" : undefined}
        className={item(onMessages)}
      >
        Messages
        {unread > 0 ? (
          <span className="rounded-full bg-primary px-1.5 text-xs font-semibold text-primary-foreground">
            <span className="sr-only">, </span>
            {unread}
            <span className="sr-only"> unread</span>
          </span>
        ) : null}
      </Link>
    </nav>
  );
}
