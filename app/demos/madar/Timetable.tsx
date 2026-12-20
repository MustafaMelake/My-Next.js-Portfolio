"use client";

import { useEffect, useRef, useState } from "react";
import { COURSES, GROUPS, TUTOR, type CourseId, type Group } from "./data";
import { saveRequest } from "./requests";
import s from "./madar.module.css";

const courseName = (id: CourseId) => COURSES.find((c) => c.id === id)!.name;

/** Seats left, drawn as a row of dots: filled ones are taken. */
function Seats({ g }: { g: Group }) {
  return (
    <span className="flex items-center gap-1" aria-hidden>
      {Array.from({ length: g.of }, (_, i) => (
        <span key={i} className={`size-2.5 rounded-full ${i < g.of - g.seats ? "bg-[var(--accent)]" : "ring-1 ring-inset ring-[var(--ink)]/50"}`} />
      ))}
    </span>
  );
}

/**
 * The timetable, filtered by course, and the request form it fills in.
 * Nothing is sent anywhere: the demo shows the confirmation a parent would see.
 * A group is optional, so the form always sends; without one, Clara suggests a group.
 */
export function Timetable() {
  const [course, setCourse] = useState<CourseId | "all">("all");
  const [picked, setPicked] = useState<Group | null>(null);
  const [form, setForm] = useState({ name: "", email: "", note: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  // After sending, bring the confirmation into view (on a phone the form can be far down).
  useEffect(() => {
    if (sent) formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [sent]);

  const groups = GROUPS.filter((g) => course === "all" || g.course === course);

  const pick = (g: Group) => {
    setPicked(g);
    setSent(false);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 450);
  };

  const field =
    "mt-1.5 w-full rounded-sm border border-[var(--rule)] bg-[var(--paper)] px-4 py-3 text-[var(--ink)] placeholder:text-[var(--muted)]/60 focus:border-[var(--ink)] focus:outline-none";

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
      <div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by course">
          {([["all", "All courses"], ...COURSES.map((c) => [c.id, c.name])] as [CourseId | "all", string][]).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={course === id}
              onClick={() => setCourse(id)}
              className={`rounded-sm px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)] ${
                course === id ? "bg-[var(--ink)] text-[var(--paper)]" : "ring-1 ring-[var(--ink)]/30 hover:ring-[var(--ink)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <ul className="mt-6 divide-y divide-[var(--rule)] border-y-2 border-[var(--ink)]">
          {groups.map((g) => {
            const full = g.seats === 0;
            const on = picked?.id === g.id;
            return (
              <li key={g.id} className={`grid gap-3 py-5 sm:grid-cols-[8.5rem_1fr_auto] sm:items-center ${on ? "bg-[var(--gold)]/20" : ""}`}>
                <div className="sm:ps-3">
                  <p className={`${s.display} text-2xl`}>{g.day}</p>
                  <p className="tabular-nums text-[var(--muted)]">{g.time}</p>
                </div>
                <div>
                  <p className="font-semibold">{courseName(g.course)}</p>
                  <p className="mt-0.5 text-sm text-[var(--muted)]">{g.place}</p>
                  <p className="mt-2 flex items-center gap-2.5 text-sm">
                    <Seats g={g} />
                    <span className={full ? "font-semibold text-[var(--red)]" : ""}>
                      {full ? "Full" : g.course === "uni" ? `${g.seats} slots this week` : `${g.seats} of ${g.of} seats left`}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => pick(g)}
                  className={`justify-self-start rounded-sm px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)] sm:me-3 ${
                    full ? "ring-1 ring-inset ring-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)]" : "bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)]"
                  }`}
                >
                  {full ? "Join waiting list" : on ? "Selected" : "Request a place"}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div ref={formRef} className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-sm bg-[#f6efdf] p-6 shadow-[0_24px_50px_-28px_rgba(60,40,20,0.55)] ring-1 ring-[var(--rule)] md:p-8">
          {sent ? (
            <div role="status">
              <svg viewBox="0 0 64 64" className="size-14" aria-hidden>
                <circle cx="32" cy="32" r="30" fill="var(--accent)" />
                <path d="M19 33l9 9 17-19" fill="none" stroke="var(--paper)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <h3 className={`${s.display} mt-5 text-3xl`}>Request sent</h3>
              <p className="mt-2 leading-relaxed text-[var(--muted)]">
                {!picked
                  ? `${TUTOR.short} will email ${form.email} within a day to suggest a group and confirm ${form.name}'s free first session.`
                  : picked.seats === 0
                    ? `You're on the waiting list for ${picked.day}, ${picked.time}. ${TUTOR.short} will email ${form.email} as soon as a seat opens.`
                    : `${TUTOR.short} will email ${form.email} within a day to confirm ${form.name}'s free first session: ${picked.day}, ${picked.time}, ${picked.place}.`}
              </p>
              <button type="button" onClick={() => { setSent(false); setPicked(null); setForm({ name: "", email: "", note: "" }); }} className="mt-6 font-bold underline underline-offset-4">
                Request another group
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (sending) return;
                setSending(true);
                saveRequest({
                  name: form.name,
                  email: form.email,
                  note: form.note,
                  group: picked ? `${courseName(picked.course)}, ${picked.day} ${picked.time}${picked.seats === 0 ? " (waiting list)" : ""}` : "No group yet: suggest one",
                });
                window.setTimeout(() => {
                  setSending(false);
                  setSent(true);
                }, 600);
              }}
              className="grid gap-4"
            >
              <h3 className={`${s.display} text-3xl`}>Book a free first session</h3>
              {picked ? (
                <p className="rounded-xl bg-[var(--paper)] px-4 py-3 text-sm">
                  <span className="font-bold">{courseName(picked.course)}</span>
                  <br />
                  {picked.day}, {picked.time}, {picked.place}
                  {picked.seats === 0 && <span className="block font-semibold text-[var(--red)]">This group is full, so you&apos;ll go on the waiting list.</span>}
                  <button type="button" onClick={() => setPicked(null)} className="mt-1 block font-semibold underline underline-offset-4">
                    Change group
                  </button>
                </p>
              ) : (
                <label className="text-sm font-semibold">
                  Group
                  <select
                    value=""
                    onChange={(e) => setPicked(GROUPS.find((g) => g.id === e.target.value) ?? null)}
                    className={field}
                  >
                    <option value="">Not sure yet: Clara will suggest one</option>
                    {GROUPS.map((g) => (
                      <option key={g.id} value={g.id}>
                        {courseName(g.course)}, {g.day} {g.time}
                        {g.seats === 0 ? " (waiting list)" : ""}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <label className="text-sm font-semibold">
                Student&apos;s name
                <input ref={nameRef} required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} autoComplete="name" placeholder="Freja Nielsen" />
              </label>
              <label className="text-sm font-semibold">
                Email for the confirmation
                <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={field} autoComplete="email" placeholder="name@example.com" />
              </label>
              <label className="text-sm font-semibold">
                Anything Clara should know <span className="font-normal text-[var(--muted)]">(optional)</span>
                <textarea rows={3} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} className={field} placeholder="Exam board, current grade, the topic that hurts most" />
              </label>
              <button
                type="submit"
                disabled={sending}
                aria-busy={sending}
                className="rounded-sm bg-[var(--accent)] py-3.5 text-lg font-semibold text-[var(--paper)] transition-transform enabled:hover:-translate-y-0.5 disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
              >
                {sending ? "Sending…" : picked?.seats === 0 ? "Join the waiting list" : "Send request"}
              </button>
              <p className="text-xs text-[var(--muted)]">The first session is free. You only pay if you stay.</p>
              <p className="text-xs text-[var(--muted)]">
                Demo: nothing is emailed. Your request shows in the tutor dashboard opened in this same browser.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
