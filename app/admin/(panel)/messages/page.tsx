import { Mail, Trash2 } from "lucide-react";
import { connectToDatabase } from "@/lib/mongodb";
import Message from "@/lib/models/Message";
import { deleteMessage, toggleMessageRead } from "@/lib/admin/actions";
import { cn } from "@/lib/utils";
import { DbError } from "../DbError";

type MessageRow = {
  _id: unknown;
  name: string;
  email: string;
  subject: string;
  message: string;
  read?: boolean;
  createdAt: Date;
};

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Africa/Cairo",
});

export default async function MessagesPage() {
  let messages: MessageRow[];
  try {
    await connectToDatabase();
    messages = await Message.find().sort({ createdAt: -1 }).limit(200).lean<MessageRow[]>();
  } catch {
    return <DbError />;
  }

  const unread = messages.filter((m) => !m.read).length;

  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">Messages</h1>
      <p className="mb-8 mt-1 text-sm text-slate-600">
        From the contact form on your site.{" "}
        {messages.length ? `${unread} unread.` : null}
      </p>

      {messages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center">
          <p className="font-medium">No messages yet</p>
          <p className="mt-1 text-sm text-slate-600">
            When someone sends the contact form, it shows up here and in your email.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {messages.map((m) => {
            const id = String(m._id);
            return (
              <li
                key={id}
                className={cn(
                  "rounded-2xl border bg-white p-5",
                  m.read ? "border-slate-200" : "border-primary/40 shadow-sm"
                )}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold">
                      {!m.read ? <span className="sr-only">Unread: </span> : null}
                      {m.subject}
                    </p>
                    <p className="mt-0.5 text-sm text-slate-600">
                      {m.name} ·{" "}
                      <a href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject}`)}`} className="underline-offset-2 hover:underline">
                        {m.email}
                      </a>
                    </p>
                  </div>
                  <time dateTime={new Date(m.createdAt).toISOString()} className="shrink-0 text-xs text-slate-500">
                    {dateFormat.format(new Date(m.createdAt))}
                  </time>
                </div>
                <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-slate-800">{m.message}</p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject}`)}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-1.5 text-sm font-medium text-white hover:bg-slate-700"
                  >
                    <Mail size={14} aria-hidden />
                    Reply
                  </a>
                  <form action={toggleMessageRead.bind(null, id)}>
                    <button type="submit" className="rounded-full px-3.5 py-1.5 text-sm text-slate-700 hover:bg-slate-100">
                      {m.read ? "Mark as unread" : "Mark as read"}
                    </button>
                  </form>
                  <form action={deleteMessage.bind(null, id)} className="ml-auto">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm text-red-700 hover:bg-red-50"
                      aria-label={`Delete message from ${m.name}`}
                    >
                      <Trash2 size={14} aria-hidden />
                      Delete
                    </button>
                  </form>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
