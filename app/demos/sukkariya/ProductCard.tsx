"use client";

import { useState } from "react";
import Image from "next/image";
import { AddButton } from "@/components/demos/AddButton";
import { egp } from "@/components/demos/money";
import type { Product } from "./data";

/** A product with its sizes (by kilo, by box, by number of people). */
export function ProductCard({ product }: { product: Product }) {
  const [i, setI] = useState(Math.min(1, product.sizes.length - 1));
  const size = product.sizes[i];

  return (
    <article className="flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-[#EFE4D2]">
        <Image src={product.image} alt={product.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" />
        {product.tag ? (
          <span className="absolute bottom-3 start-3 rounded-full bg-[#23392B] px-3 py-1 text-xs font-bold text-[#FBF5EA]">{product.tag}</span>
        ) : null}
      </div>
      <h4 className="mt-4 text-xl font-extrabold text-[#23392B]">{product.name}</h4>
      <p className="mt-1 text-[#6B6255]">{product.desc}</p>
      <div role="radiogroup" aria-label={`حجم ${product.name}`} className="mt-3 flex flex-wrap gap-1.5">
        {product.sizes.map((s, idx) => (
          <button
            key={s.label}
            role="radio"
            aria-checked={idx === i}
            onClick={() => setI(idx)}
            className={`rounded-full border px-3 py-1 text-sm font-bold transition-colors ${
              idx === i ? "border-[#23392B] bg-[#23392B] text-[#FBF5EA]" : "border-[#D9CBB5] text-[#4C4337] hover:border-[#23392B]"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <p className="text-xl font-extrabold tabular-nums text-[#23392B]">{egp(size.price)}</p>
        <AddButton
          item={{ id: `${product.id}-${i}`, name: product.name, unit: size.label, price: size.price }}
          className="bg-[#C98A2B] text-white hover:bg-[#23392B]"
        />
      </div>
    </article>
  );
}
