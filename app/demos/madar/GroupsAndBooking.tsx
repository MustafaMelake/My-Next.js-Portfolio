"use client";

import { useRef, useState } from "react";
import { GRADES, GROUPS, type Group } from "./data";

/** Group timetable by grade, and a sign-up form that the timetable fills in. */
export function GroupsAndBooking() {
  const [grade, setGrade] = useState<string>(GRADES[2]);
  const [picked, setPicked] = useState<Group | null>(null);
  const [f, setF] = useState({ name: "", phone: "", parent: "", school: "" });
  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  const groups = GROUPS.filter((g) => g.grade === grade);
  const ready = picked && f.name.trim() && f.phone.trim() && f.parent.trim();

  const pick = (g: Group) => {
    setPicked(g);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 400);
  };

  const message = picked
    ? [
        "حجز جديد من موقع مدار — أ. يوسف سالم",
        `الصف: ${picked.grade}`,
        `المجموعة: ${picked.place}، ${picked.days} ${picked.time}`,
        `اسم الطالب: ${f.name}`,
        `موبايل الطالب: ${f.phone}`,
        `موبايل ولي الأمر: ${f.parent}`,
        f.school ? `المدرسة: ${f.school}` : "",
      ]
        .filter(Boolean)
        .join("\n")
    : "";

  const field =
    "mt-1.5 w-full rounded-xl border-2 border-[#DADAE0] bg-white px-4 py-3 text-[#0B0B0F] focus:border-[var(--accent)] focus:outline-none";

  return (
    <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
      <div id="groups" className="scroll-mt-20">
        <h2 className="text-5xl font-black leading-[1.2] md:text-6xl">المجموعات والمواعيد</h2>
        <p className="mt-3 text-lg text-[#5C5C66]">اختار صفك، وبعدين المجموعة اللي تناسبك.</p>

        <div role="tablist" aria-label="الصف الدراسي" className="mt-8 inline-flex rounded-full bg-[#F1F1F4] p-1">
          {GRADES.map((g) => (
            <button
              key={g}
              role="tab"
              aria-selected={grade === g}
              onClick={() => setGrade(g)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition-colors sm:px-5 ${
                grade === g ? "bg-[#0B0B0F] text-white" : "text-[#0B0B0F] hover:bg-white"
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <ul className="mt-6 space-y-3" role="tabpanel">
          {groups.map((g) => {
            const left = g.seats - g.taken;
            const pct = Math.round((g.taken / g.seats) * 100);
            const almost = left <= 10;
            return (
              <li
                key={g.id}
                className={`grid grid-cols-1 items-center gap-4 rounded-2xl border-2 p-5 sm:grid-cols-[1fr_auto] ${
                  picked?.id === g.id ? "border-[var(--accent)] bg-[#F4F5FF]" : "border-[#EDEDF0] bg-white"
                }`}
              >
                <div>
                  <p className="text-lg font-extrabold">{g.place}</p>
                  <p className="mt-1 text-[#5C5C66]">
                    {g.days} · {g.time}
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="h-2 w-40 overflow-hidden rounded-full bg-[#EDEDF0]" aria-hidden>
                      <div className={`h-full ${almost ? "bg-[var(--accent)]" : "bg-[#0B0B0F]"}`} style={{ width: `${pct}%` }} />
                    </div>
                    <p className={`text-sm font-bold ${almost ? "text-[var(--accent)]" : "text-[#5C5C66]"}`}>
                      {almost ? `فاضل ${left} أماكن بس` : `فاضل ${left} مكان`}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => pick(g)}
                  className="rounded-full bg-[var(--accent)] px-6 py-3 font-extrabold text-white transition-transform hover:-translate-y-0.5"
                >
                  {picked?.id === g.id ? "اخترتها" : "احجز المجموعة دي"}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <form
        id="book"
        ref={formRef}
        onSubmit={(e) => {
          e.preventDefault();
          if (ready) window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank", "noopener");
        }}
        className="h-fit scroll-mt-20 rounded-[2rem] border-2 border-[#0B0B0F] bg-white p-6 md:p-8 lg:sticky lg:top-24"
      >
        <h2 className="text-3xl font-black">احجز مكانك</h2>
        <p className="mt-2 text-[#5C5C66]">
          {picked ? `${picked.grade} · ${picked.place} · ${picked.days} ${picked.time}` : "اختار مجموعة من الجدول الأول."}
        </p>
        <div className="mt-6 space-y-4 [&_label]:block [&_label]:text-sm [&_label]:font-bold">
          <label>
            اسم الطالب
            <input ref={nameRef} required className={field} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" />
          </label>
          <label>
            موبايل الطالب
            <input required className={field} value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} inputMode="tel" dir="ltr" />
          </label>
          <label>
            موبايل ولي الأمر
            <input required className={field} value={f.parent} onChange={(e) => setF({ ...f, parent: e.target.value })} inputMode="tel" dir="ltr" />
          </label>
          <label>
            المدرسة <span className="font-normal text-[#5C5C66]">(اختياري)</span>
            <input className={field} value={f.school} onChange={(e) => setF({ ...f, school: e.target.value })} />
          </label>
        </div>
        <button
          type="submit"
          disabled={!ready}
          className="mt-6 w-full rounded-full bg-[var(--accent)] py-4 text-lg font-extrabold text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          ابعت الحجز على واتساب
        </button>
        <p className="mt-3 text-center text-xs text-[#8A8A94]">في الديمو الرسالة بتتبعت لأي رقم تختاره. في الموقع الحقيقي بتوصل للمدرّس على طول.</p>
      </form>
    </div>
  );
}
