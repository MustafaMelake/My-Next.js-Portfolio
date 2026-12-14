"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { egp } from "./money";

/**
 * A small cart shared by the restaurant and sweet-shop demos. It lives in the
 * visitor's browser (localStorage), so no server or database is needed.
 */
export type CartItem = {
  id: string;
  name: string;
  /** Price of one unit, in EGP. */
  price: number;
  qty: number;
  /** e.g. "علبة نص كيلو" */
  unit?: string;
};

type CartState = {
  items: CartItem[];
  count: number;
  total: number;
  add: (item: Omit<CartItem, "qty">) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  /** Id of the last item added, for a short "added" confirmation. */
  lastAdded: string | null;
};

const CartContext = createContext<CartState | null>(null);

export function CartProvider({ storageKey, children }: { storageKey: string; children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      // Restoring a saved cart after hydration is the point of this effect.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setItems(JSON.parse(saved) as CartItem[]);
    } catch {
      /* a broken saved cart just starts empty */
    }
    setLoaded(true);
  }, [storageKey]);

  useEffect(() => {
    if (loaded) localStorage.setItem(storageKey, JSON.stringify(items));
  }, [items, loaded, storageKey]);

  useEffect(() => {
    if (!lastAdded) return;
    const t = setTimeout(() => setLastAdded(null), 1600);
    return () => clearTimeout(t);
  }, [lastAdded]);

  const add = useCallback((item: Omit<CartItem, "qty">) => {
    setItems((prev) => {
      const found = prev.find((p) => p.id === item.id);
      return found
        ? prev.map((p) => (p.id === item.id ? { ...p, qty: p.qty + 1 } : p))
        : [...prev, { ...item, qty: 1 }];
    });
    setLastAdded(item.id);
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setItems((prev) => (qty <= 0 ? prev.filter((p) => p.id !== id) : prev.map((p) => (p.id === id ? { ...p, qty } : p))));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartState>(
    () => ({
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      total: items.reduce((n, i) => n + i.qty * i.price, 0),
      add,
      setQty,
      clear,
      open,
      setOpen,
      lastAdded,
    }),
    [items, add, setQty, clear, open, lastAdded]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}

export type OrderDetails = {
  brand: string;
  branch: string;
  mode: "delivery" | "pickup";
  name: string;
  phone: string;
  address: string;
  notes: string;
  deliveryFee: number;
};

/** The WhatsApp message a branch receives: everything needed, nothing to ask back. */
export function orderMessage(items: CartItem[], d: OrderDetails): string {
  const lines = items.map((i) => `• ${i.qty} × ${i.name}${i.unit ? ` (${i.unit})` : ""} = ${egp(i.qty * i.price)}`);
  const subtotal = items.reduce((n, i) => n + i.qty * i.price, 0);
  const fee = d.mode === "delivery" ? d.deliveryFee : 0;
  return [
    `طلب جديد من موقع ${d.brand}`,
    `الفرع: ${d.branch}`,
    d.mode === "delivery" ? "النوع: توصيل" : "النوع: استلام من الفرع",
    "",
    ...lines,
    "",
    fee ? `التوصيل: ${egp(fee)}` : "",
    `الإجمالي: ${egp(subtotal + fee)}`,
    "",
    `الاسم: ${d.name || "—"}`,
    `الموبايل: ${d.phone || "—"}`,
    d.mode === "delivery" ? `العنوان: ${d.address || "—"}` : "",
    d.notes ? `ملاحظات: ${d.notes}` : "",
  ]
    .filter((l, i, arr) => !(l === "" && arr[i - 1] === ""))
    .join("\n")
    .trim();
}
