"use client";

import { useState } from "react";

const FLAVOURS = ["شوكولاتة", "فانيليا", "رد فيلفت", "لوتس", "فستق"];
const SIZES = ["8 أفراد", "12 فرد", "20 فرد", "دورين (30 فرد)"];

/** Custom-cake request: everything the bakery needs, sent as one WhatsApp message. */
export function CakeOrder() {
  const [f, setF] = useState({ occasion: "عيد ميلاد", date: "", size: SIZES[0], flavour: FLAVOURS[0], text: "", name: "", phone: "" });
  const ready = f.date && f.name.trim() && f.phone.trim();
  const message = [
    "طلب تورتة مخصوصة من موقع سُكّرية",
    `المناسبة: ${f.occasion}`,
    `الميعاد: ${f.date}`,
    `الحجم: ${f.size}`,
    `الطعم: ${f.flavour}`,
    f.text ? `الكلام على التورتة: ${f.text}` : "",
    `الاسم: ${f.name}`,
    `الموبايل: ${f.phone}`,
  ]
    .filter(Boolean)
    .join("\n");

  const field =
    "mt-1.5 w-full rounded-2xl border border-[#D9CBB5] bg-[#FFFCF6] px-4 py-3 text-[#23392B] focus:border-[#C98A2B] focus:outline-none";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (ready) window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank", "noopener");
      }}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2"
    >
      <label className="text-sm font-bold text-[#23392B]">
        المناسبة
        <select className={field} value={f.occasion} onChange={(e) => setF({ ...f, occasion: e.target.value })}>
          {["عيد ميلاد", "خطوبة", "فرح", "نجاح", "مولود جديد", "مناسبة تانية"].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className="text-sm font-bold text-[#23392B]">
        الميعاد
        <input type="date" required className={field} value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} />
      </label>
      <label className="text-sm font-bold text-[#23392B]">
        الحجم
        <select className={field} value={f.size} onChange={(e) => setF({ ...f, size: e.target.value })}>
          {SIZES.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className="text-sm font-bold text-[#23392B]">
        الطعم
        <select className={field} value={f.flavour} onChange={(e) => setF({ ...f, flavour: e.target.value })}>
          {FLAVOURS.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className="text-sm font-bold text-[#23392B] sm:col-span-2">
        الكلام اللي يتكتب على التورتة <span className="font-normal text-[#857A6B]">(اختياري)</span>
        <input className={field} value={f.text} onChange={(e) => setF({ ...f, text: e.target.value })} placeholder="كل سنة وإنتي طيبة يا ماما" />
      </label>
      <label className="text-sm font-bold text-[#23392B]">
        الاسم
        <input required className={field} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" />
      </label>
      <label className="text-sm font-bold text-[#23392B]">
        الموبايل
        <input required className={field} value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} inputMode="tel" dir="ltr" autoComplete="tel" />
      </label>
      <button
        type="submit"
        className="mt-2 rounded-full bg-[#23392B] px-6 py-4 text-lg font-bold text-[#FBF5EA] transition-colors hover:bg-[#C98A2B] sm:col-span-2"
      >
        ابعت طلب التورتة على واتساب
      </button>
      <p className="text-center text-xs text-[#857A6B] sm:col-span-2">في الديمو الرسالة بتتبعت لأي رقم تختاره. في الموقع الحقيقي بتروح للمحل على طول.</p>
    </form>
  );
}
