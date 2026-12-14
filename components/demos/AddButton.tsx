"use client";

import { Check, Plus } from "lucide-react";
import { useCart, type CartItem } from "./cart";

/** "Add to order" button; shows a short confirmation after a tap. */
export function AddButton({
  item,
  label = "أضف",
  className = "",
}: {
  item: Omit<CartItem, "qty">;
  label?: string;
  className?: string;
}) {
  const { add, lastAdded, items } = useCart();
  const just = lastAdded === item.id;
  const qty = items.find((i) => i.id === item.id)?.qty ?? 0;
  return (
    <button
      onClick={() => add(item)}
      aria-label={`${label} ${item.name}`}
      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold transition-transform active:scale-95 ${className}`}
    >
      {just ? <Check size={16} aria-hidden /> : <Plus size={16} aria-hidden />}
      {just ? "اتضاف" : label}
      {qty > 0 && !just ? <span className="tabular-nums opacity-80">({qty})</span> : null}
      <span className="sr-only" aria-live="polite">
        {just ? `${item.name} اتضاف للطلب` : ""}
      </span>
    </button>
  );
}
