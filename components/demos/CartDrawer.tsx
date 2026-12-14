"use client";

import { useEffect, useRef, useState } from "react";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { orderMessage, useCart } from "./cart";
import { egp } from "./money";

/**
 * Cart + checkout for the demos. Colours come from CSS variables the demo
 * sets on its wrapper (--panel, --ink, --muted, --line, --accent,
 * --accent-ink, --soft), so each brand keeps its own look.
 */
export function CartDrawer({
  brand,
  branches,
  deliveryFee,
}: {
  brand: string;
  branches: string[];
  deliveryFee: number;
}) {
  const { items, total, setQty, open, setOpen, clear } = useCart();
  const [mode, setMode] = useState<"delivery" | "pickup">("delivery");
  const [branch, setBranch] = useState(branches[0]);
  const [form, setForm] = useState({ name: "", phone: "", address: "", notes: "" });
  const [sent, setSent] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, setOpen]);

  if (!open) return null;

  const fee = mode === "delivery" ? deliveryFee : 0;
  const message = orderMessage(items, { brand, branch, mode, deliveryFee, ...form });
  const ready = items.length > 0 && form.name.trim() && form.phone.trim() && (mode === "pickup" || form.address.trim());

  const field =
    "w-full rounded-xl border border-(--line) bg-(--soft) px-4 py-3 text-(--ink) placeholder:text-(--muted) focus:border-(--accent) focus:outline-none";

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-labelledby="cart-title">
      <button aria-label="اقفل السلة" className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
      <div className="absolute inset-y-0 start-0 flex w-full max-w-md flex-col bg-(--panel) text-(--ink) shadow-2xl">
        <div className="flex items-center justify-between border-b border-(--line) px-5 py-4">
          <h2 id="cart-title" className="text-xl font-bold">
            طلبك
          </h2>
          <button
            ref={closeRef}
            onClick={() => setOpen(false)}
            aria-label="اقفل"
            className="rounded-full p-2 hover:bg-(--soft) focus-visible:outline-2 focus-visible:outline-(--accent)"
          >
            <X size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center text-(--muted)">
            <ShoppingBag size={40} aria-hidden />
            <p>السلة فاضية. اختار من المنيو وهيظهر هنا.</p>
          </div>
        ) : sent ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <p className="text-2xl font-bold">الطلب اتجهز على واتساب</p>
            <p className="text-(--muted)">
              في الموقع الحقيقي الرسالة دي بتروح لواتساب الفرع على طول. هنا في الديمو تقدر تبعتها لنفسك وتشوف شكلها.
            </p>
            <button
              onClick={() => {
                clear();
                setSent(false);
                setOpen(false);
              }}
              className="mt-2 rounded-full bg-(--accent) px-6 py-3 font-bold text-(--accent-ink)"
            >
              تمام
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-5 py-4">
            <ul className="divide-y divide-(--line)">
              {items.map((i) => (
                <li key={i.id} className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-semibold">{i.name}</p>
                    <p className="text-sm text-(--muted)">
                      {i.unit ? `${i.unit} · ` : ""}
                      {egp(i.price)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setQty(i.id, i.qty - 1)}
                      aria-label={`قلّل ${i.name}`}
                      className="rounded-full border border-(--line) p-1.5 hover:border-(--accent)"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-6 text-center font-bold tabular-nums">{i.qty}</span>
                    <button
                      onClick={() => setQty(i.id, i.qty + 1)}
                      aria-label={`زوّد ${i.name}`}
                      className="rounded-full border border-(--line) p-1.5 hover:border-(--accent)"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <fieldset className="mt-5">
              <legend className="mb-2 text-sm font-semibold">طريقة الاستلام</legend>
              <div className="grid grid-cols-2 gap-2">
                {(["delivery", "pickup"] as const).map((m) => (
                  <label
                    key={m}
                    className={`cursor-pointer rounded-xl border px-4 py-3 text-center text-sm font-semibold ${
                      mode === m ? "border-(--accent) bg-(--accent) text-(--accent-ink)" : "border-(--line)"
                    }`}
                  >
                    <input type="radio" name="mode" value={m} checked={mode === m} onChange={() => setMode(m)} className="sr-only" />
                    {m === "delivery" ? "توصيل" : "استلام من الفرع"}
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="mt-4 block text-sm font-semibold">
              الفرع
              <select value={branch} onChange={(e) => setBranch(e.target.value)} className={`${field} mt-1.5`}>
                {branches.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </label>
            <label className="mt-4 block text-sm font-semibold">
              الاسم
              <input
                className={`${field} mt-1.5`}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                autoComplete="name"
              />
            </label>
            <label className="mt-4 block text-sm font-semibold">
              الموبايل
              <input
                className={`${field} mt-1.5`}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                inputMode="tel"
                autoComplete="tel"
                dir="ltr"
              />
            </label>
            {mode === "delivery" ? (
              <label className="mt-4 block text-sm font-semibold">
                العنوان
                <input
                  className={`${field} mt-1.5`}
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  autoComplete="street-address"
                />
              </label>
            ) : null}
            <label className="mt-4 block text-sm font-semibold">
              ملاحظات <span className="font-normal text-(--muted)">(اختياري)</span>
              <input className={`${field} mt-1.5`} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            </label>
          </div>
        )}

        {items.length > 0 && !sent ? (
          <div className="border-t border-(--line) px-5 py-4">
            <dl className="space-y-1 text-sm">
              <div className="flex justify-between">
                <dt className="text-(--muted)">الطلبات</dt>
                <dd className="tabular-nums">{egp(total)}</dd>
              </div>
              {fee ? (
                <div className="flex justify-between">
                  <dt className="text-(--muted)">التوصيل</dt>
                  <dd className="tabular-nums">{egp(fee)}</dd>
                </div>
              ) : null}
              <div className="flex justify-between pt-1 text-lg font-bold">
                <dt>الإجمالي</dt>
                <dd className="tabular-nums">{egp(total + fee)}</dd>
              </div>
            </dl>
            <a
              href={ready ? `https://wa.me/?text=${encodeURIComponent(message)}` : undefined}
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={!ready}
              onClick={(e) => {
                if (!ready) e.preventDefault();
                else setSent(true);
              }}
              className={`mt-4 block rounded-full px-6 py-4 text-center font-bold ${
                ready ? "bg-(--accent) text-(--accent-ink)" : "cursor-not-allowed bg-(--soft) text-(--muted)"
              }`}
            >
              ابعت الطلب على واتساب
            </a>
            {!ready ? (
              <p className="mt-2 text-center text-xs text-(--muted)">
                {mode === "delivery" ? "اكتب الاسم والموبايل والعنوان عشان نكمّل" : "اكتب الاسم والموبايل عشان نكمّل"}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** Floating cart button with the item count. */
export function CartButton({ className = "" }: { className?: string }) {
  const { count, total, setOpen } = useCart();
  return (
    <button
      onClick={() => setOpen(true)}
      aria-label={`السلة، ${count} صنف`}
      className={`inline-flex items-center gap-2 rounded-full bg-(--accent) px-4 py-2.5 font-bold text-(--accent-ink) ${className}`}
    >
      <ShoppingBag size={18} aria-hidden />
      <span className="tabular-nums">{count}</span>
      {count > 0 ? <span className="hidden text-sm font-semibold tabular-nums sm:inline">· {egp(total)}</span> : null}
    </button>
  );
}

/** Sticky bottom bar on phones once something is in the cart. */
export function MobileCartBar() {
  const { count, total, setOpen } = useCart();
  if (count === 0) return null;
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 md:hidden">
      <button
        onClick={() => setOpen(true)}
        className="flex w-full items-center justify-between rounded-2xl bg-(--accent) px-5 py-4 font-bold text-(--accent-ink) shadow-2xl"
      >
        <span>شوف طلبك ({count})</span>
        <span className="tabular-nums">{egp(total)}</span>
      </button>
    </div>
  );
}
